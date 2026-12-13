const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const nodemailer = require("nodemailer");
const { Pool } = require("pg");
const path = require("path");
const fs = require("fs");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 10000;
const HOST = "0.0.0.0";

// Trust proxy when deployed behind Render/Vercel reverse proxies
app.set("trust proxy", 1);

// Basic security headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

// CORS configuration
const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow same-origin / server-to-server / curl without origin, or localhost in dev
      if (!origin) return callback(null, true);
      if (
        allowedOrigins.length === 0 ||
        allowedOrigins.includes(origin) ||
        /^https?:\/\/localhost(:\d+)?$/.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(new Error("CORS not allowed"));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json({ limit: "32kb" }));

// --- In-memory Rate Limiter for Contact Endpoint ---
const rateLimitStore = new Map();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const contactRateLimiter = (req, res, next) => {
  const ip = req.ip || req.socket?.remoteAddress || "unknown";
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return next();
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      message: "Too many requests. Please try again later.",
    });
  }

  record.count += 1;
  return next();
};

// Periodically clean up expired rate limit entries
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimitStore.entries()) {
    if (now > record.resetAt) {
      rateLimitStore.delete(ip);
    }
  }
}, RATE_LIMIT_WINDOW_MS).unref();

// --- Input Sanitization & Validation ---
const sanitizeText = (value, maxLength = 1000) => {
  if (typeof value !== "string") return "";
  return value
    .replace(/<[^>]*>?/gm, "") // Strip HTML tags
    .replace(/[\u0000-\u001F\u007F]/g, " ") // Remove control characters
    .trim()
    .slice(0, maxLength);
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// --- Optional PostgreSQL & Email Transporter ---
let pool = null;

const initDB = async () => {
  try {
    const connectionString = process.env.DATABASE_URL;
    if (connectionString) {
      pool = new Pool({
        connectionString,
        ssl: { rejectUnauthorized: false },
      });

      const client = await pool.connect();
      await client.query(`
        CREATE TABLE IF NOT EXISTS portfolio (
          id SERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL,
          socialMedia VARCHAR(255),
          message TEXT NOT NULL,
          createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      client.release();
      console.log("PostgreSQL database initialized");
    }
  } catch (error) {
    console.warn("Database unavailable, continuing without DB");
    pool = null;
  }
};

const createTransporter = () => {
  const host = process.env.EMAIL_HOST || process.env.SMTP_HOST;
  const port = Number(process.env.EMAIL_PORT || process.env.SMTP_PORT || 587);
  const user = process.env.EMAIL_USER || process.env.SMTP_USER;
  const pass = process.env.EMAIL_PASS || process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
};

// Health Check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    db: pool ? "connected" : "none",
    email: Boolean(process.env.EMAIL_USER || process.env.SMTP_USER)
      ? "configured"
      : "mock",
    mode: process.env.NODE_ENV || "development",
  });
});

const LOCAL_SUBMISSIONS_PATH = path.join(__dirname, "../data/submissions.json");

const readLocalSubmissions = () => {
  try {
    if (!fs.existsSync(LOCAL_SUBMISSIONS_PATH)) {
      return [];
    }
    const raw = fs.readFileSync(LOCAL_SUBMISSIONS_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const appendLocalSubmission = (entry) => {
  try {
    const dir = path.dirname(LOCAL_SUBMISSIONS_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const existing = readLocalSubmissions();
    existing.unshift(entry);
    fs.writeFileSync(
      LOCAL_SUBMISSIONS_PATH,
      JSON.stringify(existing.slice(0, 200), null, 2),
      "utf8"
    );
  } catch (err) {
    console.warn("Could not write local submission store:", err.message);
  }
};

// Contact API Handler
const handleContactSubmission = async (req, res) => {
  try {
    const body = req.body || {};

    // Honeypot spam protection
    if (body.website || body._gotcha) {
      return res.status(200).json({
        success: true,
        message: "Thanks! I'll get back to you soon.",
      });
    }

    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const projectType = sanitizeText(body.projectType || body.socialMedia || "General Inquiry", 80);
    const message = sanitizeText(body.message, 3000);
    const budget = sanitizeText(body.budget, 80);
    const timeline = sanitizeText(body.timeline, 80);
    const company = sanitizeText(body.company, 120);

    if (!name || name.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid name.",
      });
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    if (!message || message.length < 10) {
      return res.status(400).json({
        success: false,
        message: "Please include a brief message (at least 10 characters).",
      });
    }

    // Optional DB persistence (falls back to local JSON if DB is unavailable)
    let savedToDb = false;
    if (pool) {
      try {
        await pool.query(
          "INSERT INTO portfolio (name, email, socialMedia, message) VALUES ($1, $2, $3, $4)",
          [name, email, projectType, message]
        );
        savedToDb = true;
      } catch (dbErr) {
        console.warn("DB insert failed, saving locally:", dbErr.message);
      }
    }
    if (!savedToDb) {
      appendLocalSubmission({
        id: Date.now(),
        name,
        email,
        projectType,
        company: company || null,
        budget: budget || null,
        timeline: timeline || null,
        message,
        createdAt: new Date().toISOString(),
      });
    }

    // Email delivery
    const transporter = createTransporter();
    const recipient =
      process.env.CONTACT_TO_EMAIL ||
      process.env.EMAIL_USER ||
      "kaviyavenkatesh2003@gmail.com";

    if (transporter) {
      await transporter.sendMail({
        from: `"Portfolio Workspace" <${process.env.EMAIL_USER || process.env.SMTP_USER}>`,
        replyTo: email,
        to: recipient,
        subject: `[Portfolio Inquiry] ${projectType} — ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Project Type: ${projectType}`,
          company ? `Company: ${company}` : null,
          budget ? `Budget: ${budget}` : null,
          timeline ? `Timeline: ${timeline}` : null,
          "",
          "Message:",
          message,
        ]
          .filter(Boolean)
          .join("\n"),
      });
    } else {
      console.log("[Contact Mock Delivery]", {
        name,
        email,
        projectType,
        messageLength: message.length,
      });
    }

    return res.status(201).json({
      success: true,
      message: "Thanks! I'll get back to you soon.",
    });
  } catch (error) {
    console.error("Contact submission failed");
    return res.status(500).json({
      success: false,
      message: "Unable to send message right now. Please try again.",
    });
  }
};

app.post("/api/contact", contactRateLimiter, handleContactSubmission);
app.post("/api/form/submit", contactRateLimiter, handleContactSubmission);

// List Form Submissions
app.get("/api/form/submissions", async (req, res) => {
  try {
    if (pool) {
      try {
        const result = await pool.query(
          "SELECT * FROM portfolio ORDER BY id DESC LIMIT 100"
        );
        const submissions = result.rows.map((row) => ({
          id: row.id,
          name: row.name,
          email: row.email,
          projectType: row.socialmedia || row.socialMedia || row.projectType || "Inquiry",
          message: row.message,
          createdAt: row.createdat || row.createdAt || null,
        }));
        return res.status(200).json({
          success: true,
          source: "postgres",
          submissions,
        });
      } catch (dbErr) {
        console.warn("DB read failed, falling back to local store:", dbErr.message);
      }
    }

    const submissions = readLocalSubmissions();
    return res.status(200).json({
      success: true,
      source: "local",
      submissions,
    });
  } catch (error) {
    console.error("Failed to fetch submissions:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to load submissions.",
      submissions: [],
    });
  }
});

// Serve React App in production
const buildPath = path.join(__dirname, "../../client/build");
app.use(express.static(buildPath));
app.get("*", (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

app.listen(PORT, HOST, async () => {
  await initDB();
  console.log(`Server running on http://${HOST}:${PORT}`);
});
