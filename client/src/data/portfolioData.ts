import EventImg from "../assets/images/EventNexus.png";
import ConvertlyImg from "../assets/images/Convertly.png";
import ClientFlowImg from "../assets/images/ClientFlow.png";
import WaitlistImg from "../assets/images/WaitlistWebsites.png";
import VoidImg from "../assets/images/Void.png";
import ToForeverImg from "../assets/images/ToMyForever.png";
import AdaptoWebImg from "../assets/images/AdaptoWeb.png";
import EcommerceImg from "../assets/images/Ecommerce.png";
import QuizImg from "../assets/images/Quiz.png";
import QuizJavaImg from "../assets/images/QuizJava.png";
import PortfolioImg from "../assets/images/Portfolio.png";

export type WorkspaceSection =
  | "desk"
  | "laptop"
  | "monitor"
  | "phone"
  | "projects"
  | "about"
  | "skills"
  | "experience"
  | "resume"
  | "contact"
  | "learning";

export type PreviewDevice = "laptop" | "monitor" | "phone";

export interface ProjectCaseStudy {
  id: string;
  folderName: string;
  title: string;
  subtitle: string;
  previewDevice: PreviewDevice;
  problem: string;
  solution: string;
  features: string[];
  technology: string[];
  result: string;
  github: string;
  liveDemo?: string;
  image: string;
}

export const developerProfile = {
  name: "Kaviya Venkatesh",
  role: "Full Stack Developer / Web Developer",
  tagline:
    "I design and engineer full-stack web applications, clean APIs, and responsive interfaces that solve real business problems.",
  status: "AVAILABLE FOR NEW PROJECTS",
  email: "kaviyavenkatesh2003@gmail.com",
  github: "https://github.com/kaviya-dev2003",
  linkedin: "https://www.linkedin.com/in/kaviya2003/",
  resumeFileName: "KAVIYA_RESUME.pdf",
  aboutBio: [
    "I am a dedicated Full Stack Developer focused on building reliable, maintainable digital products from database schema to user interface.",
    "With hands-on experience in React, Node.js, Express, Laravel, Java, MySQL, and MongoDB, I bridge backend architecture with clean, intuitive frontend experiences.",
  ],
  currentlyLearning: [
    "System design & scalable API patterns",
    "TypeScript-first full-stack architectures",
    "Performance optimization & accessibility",
    "Cloud deployment & CI/CD workflows",
  ],
  philosophy: [
    "Build something useful, not just decorative.",
    "Start with the user problem before picking the stack.",
    "Write clean, readable code that teams can maintain.",
  ],
};

export const skillsData = {
  frontend: ["React", "TypeScript", "JavaScript", "HTML5 / CSS3", "Bootstrap 5"],
  backend: ["Node.js", "Express", "Laravel", "Java", "Spring Boot", "Hibernate"],
  database: ["MySQL", "MongoDB", "PostgreSQL"],
  tools: ["Git", "GitHub", "Postman", "VS Code", "WordPress", "SAP-ABAP"],
};

export const experienceData = [
  {
    role: "Backend Developer",
    company: "Macincode Technologies, Salem",
    period: "Feb 2026 - Present",
    summary:
      "Designing and maintaining scalable backend services, RESTful APIs, and database architectures.",
  },
  {
    role: "Backend Developer",
    company: "Nulinz Technology, Salem",
    period: "Experience",
    summary:
      "Built scalable backend systems covering export workflows, commerce platforms, logistics, and warehouse management.",
  },
  {
    role: "Full Stack Developer Intern",
    company: "ES EthicSecur SofTec, Salem",
    period: "Internship",
    summary:
      "Developed responsive websites and admin dashboards, improving brand presence and operational efficiency.",
  },
];

export const projectsData: ProjectCaseStudy[] = [
  {
    id: "event-nexus",
    folderName: "PROJECT_01",
    title: "Event Nexus",
    subtitle: "Full-Stack Event Management & Booking Platform",
    previewDevice: "laptop",
    problem:
      "Most event platforms do not reflect real-world workflows involving multi-role approvals, bookings, and payment states.",
    solution:
      "Built a full-stack event management platform with role-based access control, structured MySQL persistence, and booking approval pipelines.",
    features: [
      "Role-based access control (Admin / Organizer / User)",
      "Event creation, booking, and organizer approval workflow",
      "Mock payment integration & booking confirmation",
      "Responsive UI from mobile to desktop",
    ],
    technology: ["React.js", "Bootstrap", "Node.js", "Express.js", "MySQL"],
    result:
      "Delivered an end-to-end multi-role booking workflow with clean API separation and relational data integrity.",
    github: "https://github.com/kaviya-dev2003/event-nexus",
    image: EventImg,
  },
  {
    id: "clientflow",
    folderName: "PROJECT_02",
    title: "CLIENTFLOW",
    subtitle: "SaaS Client, Project & Finance Dashboard",
    previewDevice: "monitor",
    problem:
      "Small businesses often juggle spreadsheets for clients, projects, and finances without structured role permissions.",
    solution:
      "Engineered a modular Laravel SaaS dashboard with Eloquent relationships, Spatie permissions, and dedicated finance tracking.",
    features: [
      "Role-based access control via Spatie Permissions",
      "Core modules: Dashboard, Projects, Clients, Finance",
      "Relational MySQL schema with Eloquent ORM",
      "Clean Blade templating and reusable layout system",
    ],
    technology: ["Laravel", "MySQL", "Blade", "Bootstrap 5", "Spatie"],
    result:
      "Unified client operations, project tracking, and financial overview into a single structured web dashboard.",
    github: "https://github.com/kaviya-dev2003/CLIENTFLOW",
    image: ClientFlowImg,
  },
  {
    id: "convertly",
    folderName: "PROJECT_03",
    title: "Convertly",
    subtitle: "Full-Stack Lead Management Platform",
    previewDevice: "laptop",
    problem:
      "Lead collection tools often lack mobile-first responsiveness and secure frontend-to-backend validation.",
    solution:
      "Created Convertly with a React + Vite frontend, Express + MySQL2 backend, JWT authentication, and Helmet security middleware.",
    features: [
      "Secure lead submission with Axios & Express validation",
      "JWT authentication & Bcrypt password hashing",
      "Helmet & CORS hardening on backend endpoints",
      "Mobile-first responsive layout",
    ],
    technology: ["React.js", "Node.js", "Express.js", "MySQL", "JWT", "Helmet"],
    result:
      "Provided a reliable, security-hardened lead capture and management workflow ready for production.",
    github: "https://github.com/kaviya-dev2003/CONVERTLY",
    image: ConvertlyImg,
  },
  {
    id: "to-my-forever",
    folderName: "PROJECT_04",
    title: "To My Forever",
    subtitle: "Mobile-First Interactive Storytelling App",
    previewDevice: "phone",
    problem:
      "Many storytelling web experiences break down on mobile viewports and lack sequential navigation cues.",
    solution:
      "Designed a mobile-first sequential narrative interface with thumb-friendly navigation and responsive chapter layouts.",
    features: [
      "Sequential chapter navigation (Story -> Gallery -> Forever)",
      "Touch-optimized pill actions and interactive visual cues",
      "Mobile-first spacing and fluid responsive grids",
    ],
    technology: ["HTML5", "CSS3", "Responsive Design"],
    result:
      "Demonstrates crisp mobile UI polish and intuitive sequential flow on small screens.",
    github: "https://github.com/kaviya-dev2003/ToMyForever",
    image: ToForeverImg,
  },
  {
    id: "waitlist-website",
    folderName: "PROJECT_05",
    title: "Waitlist Website",
    subtitle: "Product Launch Waitlist Interface",
    previewDevice: "phone",
    problem:
      "Early-stage launches often suffer from cluttered signup flows that hurt mobile conversion.",
    solution:
      "Built a fast, minimal React + Vite waitlist experience with clear hierarchy and responsive form states.",
    features: [
      "Minimal, conversion-focused layout",
      "Responsive across mobile, tablet, and desktop",
      "Fast Vite build and clean component structure",
    ],
    technology: ["React.js", "Vite", "Bootstrap 5", "CSS"],
    result:
      "Delivered a lightweight launch page optimized for quick visitor signups.",
    github: "https://github.com/kaviya-dev2003/WAITLIST-WEBSITE",
    image: WaitlistImg,
  },
  {
    id: "void-studio",
    folderName: "PROJECT_06",
    title: "VOID Studio",
    subtitle: "4-Page Creative Agency Website",
    previewDevice: "laptop",
    problem:
      "Agency sites frequently sacrifice layout clarity or responsiveness when aiming for a dark minimal aesthetic.",
    solution:
      "Crafted a 4-page agency site (Home, About, Works, Contact) using CSS Grid, Flexbox, and subtle hover reveals.",
    features: [
      "Dark minimal palette with refined typography",
      "Structured 4-page navigation architecture",
      "Micro-animations and responsive grid layouts",
    ],
    technology: ["HTML5", "CSS3", "CSS Grid", "Flexbox"],
    result:
      "Showcases strong visual hierarchy and pure CSS layout craftsmanship.",
    github: "https://github.com/kaviya-dev2003/VOID-Studio",
    image: VoidImg,
  },
  {
    id: "sweetcravings",
    folderName: "PROJECT_07",
    title: "SweetCravings",
    subtitle: "Frontend E-Commerce Storefront",
    previewDevice: "laptop",
    problem:
      "Small storefront sites often lack intuitive cart and wishlist interactions.",
    solution:
      "Implemented product listings, add-to-cart, and wishlist state management in vanilla JavaScript.",
    features: [
      "Interactive cart and wishlist management",
      "Clean product catalog grid",
      "Smooth client-side UI updates",
    ],
    technology: ["HTML", "CSS", "JavaScript"],
    result:
      "Built a smooth, dependency-free e-commerce browsing and cart experience.",
    github: "https://github.com/kaviya-dev2003/sweetcravings-cake-ecommerce",
    image: EcommerceImg,
  },
  {
    id: "solestyle",
    folderName: "PROJECT_08",
    title: "SoleStyle",
    subtitle: "Responsive Product Landing Page",
    previewDevice: "laptop",
    problem:
      "Static product pages often look dated and lack clear visual hierarchy.",
    solution:
      "Designed a modern, responsive storefront layout using pure HTML and CSS.",
    features: [
      "Pure HTML & CSS architecture",
      "Responsive product showcase sections",
      "Clean visual hierarchy",
    ],
    technology: ["HTML", "CSS"],
    result:
      "Demonstrates foundational layout precision without framework overhead.",
    github: "https://github.com/kaviya-dev2003/solestyle-shoe-website",
    image: AdaptoWebImg,
  },
  {
    id: "timebound-quiz",
    folderName: "PROJECT_09",
    title: "TimeBound Quiz System",
    subtitle: "JSP & Servlet Timed Assessment App",
    previewDevice: "monitor",
    problem:
      "Traditional quiz apps lack per-question time constraints and session-backed feedback.",
    solution:
      "Built a Java web application using JSP, Servlets, and Apache Tomcat with 60-second question timers.",
    features: [
      "60-second timer per question",
      "Session-based user state management",
      "Instant answer feedback and scoring",
    ],
    technology: ["Core Java", "JSP", "Servlets", "Apache Tomcat"],
    result:
      "Delivered real-time timed quiz flow using core Java EE web primitives.",
    github: "https://github.com/kaviya-dev2003/timebound-quiz-jsp-servlet",
    image: QuizJavaImg,
  },
  {
    id: "quizmaster",
    folderName: "PROJECT_10",
    title: "QuizMaster",
    subtitle: "Core Java OOP Console Application",
    previewDevice: "monitor",
    problem:
      "Console apps often mix logic without clean object-oriented structure.",
    solution:
      "Structured a Core Java quiz engine around clean OOP principles and control flow.",
    features: [
      "Multiple-choice question engine",
      "Automated score calculation",
      "Zero external libraries",
    ],
    technology: ["Core Java", "OOP"],
    result:
      "Cleanly demonstrates Java OOP fundamentals and state management.",
    github: "https://github.com/kaviya-dev2003/quizmaster-java-application",
    image: QuizImg,
  },
  {
    id: "workspace-portfolio",
    folderName: "PROJECT_11",
    title: "Developer Workspace",
    subtitle: "Interactive 2.5D Portfolio Experience",
    previewDevice: "laptop",
    problem:
      "Conventional portfolios feel static and fail to show how a developer actually thinks and builds.",
    solution:
      "Transformed the portfolio into an interactive developer workspace with camera transitions, terminal contact flow, and live object mapping.",
    features: [
      "2.5D interactive workspace with camera focus transitions",
      "Terminal initialization & contact delivery animation",
      "Keyboard shortcuts (ENTER, ESC, CTRL+K) + fallback menu",
    ],
    technology: ["React", "TypeScript", "Framer Motion", "Express", "Nodemailer"],
    result:
      "Creates a memorable, functional workspace that demonstrates full-stack engineering.",
    github: "https://github.com/kaviya-dev2003/Portfolio",
    image: PortfolioImg,
  },
];

export const stickyNotesData = [
  {
    id: "note-01",
    label: "Note 01",
    title: "Things I'm currently learning...",
    target: "learning" as WorkspaceSection,
    color: "#F4C98A",
  },
  {
    id: "note-02",
    label: "Note 02",
    title: "Build something useful.",
    target: "about" as WorkspaceSection,
    color: "#65F6C1",
  },
  {
    id: "note-03",
    label: "Note 03",
    title: "Things I've built ↓",
    target: "projects" as WorkspaceSection,
    color: "#6EA8FE",
  },
  {
    id: "note-04",
    label: "Note 04",
    title: "Available for new projects.",
    target: "contact" as WorkspaceSection,
    color: "#FDE68A",
  },
];
