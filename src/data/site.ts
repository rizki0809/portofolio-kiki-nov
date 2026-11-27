import type { IconName } from "@/components/icons";

/* -------------------------------------------------------------------------- */
/*  Personal details & links                                                   */
/*  TODO: replace the placeholder values below with your real details.        */
/* -------------------------------------------------------------------------- */

export const site = {
  name: "Kiki",
  role: "Full-Stack Developer",
  email: "mhdrizki060@example.com", 
  github: "https://github.com/rizki0809", 
  linkedin: "https://www.linkedin.com/in/muhammad-rizki-hardita/", 
  copyrightYear: 2026,
  headline: "Full-Stack Developer",
  summary:
    "Mathematics graduate with strong analytical thinking and problem-solving skills, passionate about building modern, scalable, and user-friendly web applications.",
} as const;

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

/* -------------------------------------------------------------------------- */
/*  Skills                                                                     */
/* -------------------------------------------------------------------------- */

export type Skill = { name: string; color: string };
export type SkillGroup = {
  title: string;
  description: string;
  icon: IconName;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Responsive, accessible, component-driven interfaces.",
    icon: "code",
    skills: [
      { name: "HTML", color: "#e34f26" },
      { name: "CSS", color: "#2965f1" },
      { name: "JavaScript", color: "#eab308" },
      { name: "TypeScript", color: "#3178c6" },
      { name: "React", color: "#38bdf8" },
      { name: "Next.js", color: "#0f172a" },
      { name: "Tailwind CSS", color: "#06b6d4" },
    ],
  },
  {
    title: "Backend",
    description: "Server-side logic and well-structured APIs.",
    icon: "server",
    skills: [
      { name: "Node.js", color: "#5fa04e" },
      { name: "NestJS", color: "#e0234e" },
      { name: "REST API", color: "#64748b" },
    ],
  },
  {
    title: "Database",
    description: "Relational data modeling and type-safe access.",
    icon: "database",
    skills: [
      { name: "PostgreSQL", color: "#4169e1" },
      { name: "Prisma ORM", color: "#2d3748" },
    ],
  },
  {
    title: "Tools",
    description: "Version control, API testing, and daily workflow.",
    icon: "wrench",
    skills: [
      { name: "Git", color: "#f05032" },
      { name: "GitHub", color: "#181717" },
      { name: "Postman", color: "#ff6c37" },
      { name: "VS Code", color: "#007acc" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Projects                                                                   */
/* -------------------------------------------------------------------------- */

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  tech: string[];
  keyFeatures: string[];
  preview: "booking" | "api";
  links: {
    github: string;
    /** Leave empty until deployed — the button renders as "coming soon". */
    demo: string;
  };
  details: {
    overview: string[];
    featureGroups: { title: string; items: string[] }[];
    highlights: { title: string; description: string; icon: IconName }[];
    flow: { title: string; steps: string[] };
  };
};

export const projects: Project[] = [
  {
    slug: "hadishcake",
    name: "HadishCake",
    category: "Full-Stack Web App",
    description:
      "A full-stack bakery booking management website that simplifies cake reservations for customers and helps bakery owners manage bookings efficiently.",
    tech: ["TypeScript", "React", "Next.js", "NestJS", "PostgreSQL", "Prisma"],
    keyFeatures: [
      "Cake reservation request system",
      "Customers choose their preferred pickup date",
      "Admin booking management dashboard",
      "Admins review, approve, or decline reservations",
    ],
    preview: "booking",
    links: {
      github: "https://github.com/Revou-FSSE-Feb26/crack-fe-rizki0809",
      demo: "https://crack-fe-rizki0809.vercel.app/", 
    },
    details: {
      overview: [
        "HadishCake is a full-stack bakery booking management website built with TypeScript, Next.js, NestJS, and PostgreSQL.",
        "The project aims to simplify the cake reservation process for customers and help bakery owners manage customer bookings more efficiently — bringing requests and approvals into one clear workflow.",
      ],
      featureGroups: [
        {
          title: "For customers",
          items: [
            "Cake reservation request system",
            "Submit reservation requests through a simple form",
            "Select a preferred pickup date",
          ],
        },
        {
          title: "For bakery admins",
          items: [
            "Admin booking management dashboard",
            "Review incoming reservation requests",
            "Approve or decline reservations",
          ],
        },
      ],
      highlights: [
        {
          title: "End-to-end TypeScript",
          description:
            "TypeScript across the Next.js frontend and NestJS backend for safer, more predictable code.",
          icon: "braces",
        },
        {
          title: "Separated layers",
          description:
            "Frontend, API, and database concerns are kept apart, making the codebase easier to maintain and extend.",
          icon: "layers",
        },
        {
          title: "Structured data",
          description:
            "PostgreSQL stores reservations and their status in a reliable relational model.",
          icon: "database",
        },
      ],
      flow: {
        title: "Reservation lifecycle",
        steps: [
          "Customer submits request",
          "Pending review",
          "Approved or declined",
          "Ready for pickup",
        ],
      },
    },
  },
  {
    slug: "financial-transaction-api",
    name: "Financial Transaction REST API",
    category: "Backend REST API",
    description:
      "A secure RESTful API for managing financial transactions, accounts, and categories — built with a strong focus on security, data ownership, validation, and maintainable architecture.",
    tech: ["NestJS", "Prisma", "PostgreSQL", "JWT", "Postman"],
    keyFeatures: [
      "JWT authentication with role-based access control",
      "User-scoped data access — users only see their own data",
      "Custom decorators and guards",
      "Helmet security headers and strict CORS policies",
    ],
    preview: "api",
    links: {
      github: "https://github.com/Revou-FSSE-Feb26/milestone-4-rizki0809", 
      demo: "https://milestone-4-rizki0809-production.up.railway.app/", 
    },
    details: {
      overview: [
        "A backend RESTful API built with NestJS, Prisma, and PostgreSQL for managing financial transactions, accounts, and categories.",
        "Every request is authenticated, authorized, and scoped to the user who owns the data — with security and maintainability treated as first-class requirements rather than afterthoughts.",
      ],
      featureGroups: [
        {
          title: "Core resources",
          items: [
            "Financial transaction management",
            "Account management",
            "Category management",
          ],
        },
        {
          title: "Security & access control",
          items: [
            "JWT authentication",
            "User-scoped data access",
            "Role-Based Access Control (RBAC)",
            "Custom decorators and guards",
            "Helmet security headers",
            "Strict CORS policies",
          ],
        },
        {
          title: "Quality",
          items: ["Input validation at the API boundary", "API testing using Postman"],
        },
      ],
      highlights: [
        {
          title: "Security",
          description:
            "JWT authentication, Helmet security headers, and strict CORS policies protect every endpoint.",
          icon: "shieldCheck",
        },
        {
          title: "Data ownership",
          description:
            "User-scoped queries and RBAC ensure users can only access the data they own.",
          icon: "lock",
        },
        {
          title: "Validation",
          description:
            "Incoming requests are validated before they reach business logic, keeping data clean and predictable.",
          icon: "listChecks",
        },
        {
          title: "Maintainable architecture",
          description:
            "Modular NestJS structure with reusable custom decorators and guards keeps concerns separated.",
          icon: "layers",
        },
      ],
      flow: {
        title: "Request lifecycle",
        steps: [
          "Client request",
          "Helmet & CORS",
          "JWT guard",
          "Roles guard",
          "Validation",
          "Controller → Service",
          "Prisma → PostgreSQL",
        ],
      },
    },
  },
];

/* -------------------------------------------------------------------------- */
/*  Learning journey                                                           */
/* -------------------------------------------------------------------------- */

export type JourneyStep = {
  phase: string;
  title: string;
  description: string;
  tags: string[];
  icon: IconName;
  current?: boolean;
};

export const journey: JourneyStep[] = [
  {
    phase: "College",
    title: "Mathematics — Universitas Gadjah Mada",
    description:
      "Studied Mathematics at UGM, building a strong foundation in logic, abstraction, and structured problem solving.",
    tags: ["Analytical thinking", "Logic", "Problem solving"],
    icon: "graduationCap",
  },
  {
    phase: "Transition",
    title: "Software Engineering Learning Journey",
    description:
      "Started learning programming fundamentals, web technologies, and engineering practices — applying a mathematical mindset to code.",
    tags: ["Programming fundamentals", "JavaScript", "Git"],
    icon: "bookOpen",
  },
  {
    phase: "Training",
    title: "Full-Stack Software Engineer Bootcamp at RevoU",
    description:
      "Completed a Full-Stack Software Engineer Bootcamp at RevoU, where I learned and practiced full-stack web development, covering frontend development, backend development, and database management. Built web applications using modern technologies and applied these skills through hands-on projects.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "NestJS", "Node.js", "REST API", "JWT", "PostgreSQL", "Prisma ORM", "Project-based learning"],
    icon: "layers",
    // current: true,
  },
  // {
  //   phase: "Frontend",
  //   title: "Building Frontend Applications",
  //   description:
  //     "Building responsive, component-driven interfaces with React and Next.js, using TypeScript and Tailwind CSS.",
  //   tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  //   icon: "layout",
  // },
  // {
  //   phase: "Backend",
  //   title: "Developing Backend Applications & REST APIs",
  //   description:
  //     "Designing REST APIs with NestJS, including JWT authentication, custom guards, and role-based access control.",
  //   tags: ["NestJS", "Node.js", "REST API", "JWT"],
  //   icon: "server",
  // },
  // {
  //   phase: "Data",
  //   title: "Working with PostgreSQL & Prisma",
  //   description:
  //     "Modeling relational data and writing type-safe database access with Prisma ORM on PostgreSQL.",
  //   tags: ["PostgreSQL", "Prisma ORM", "Data modeling"],
  //   icon: "database",
  //   current: true,
  // },
];

/* -------------------------------------------------------------------------- */
/*  Development approach                                                       */
/* -------------------------------------------------------------------------- */

export const principles: { title: string; description: string; icon: IconName }[] = [
  {
    title: "Problem Solving",
    description:
      "Break complex problems into clear, logical steps — a habit shaped by mathematics.",
    icon: "lightbulb",
  },
  {
    title: "Clean, Maintainable Code",
    description:
      "Readable, well-structured code with clear naming and separation of concerns.",
    icon: "braces",
  },
  {
    title: "Responsive Design",
    description:
      "Layouts that adapt smoothly from large desktop screens down to small phones.",
    icon: "devices",
  },
  {
    title: "User-Friendly Interfaces",
    description:
      "Intuitive, accessible UI that keeps the user's goal front and center.",
    icon: "smile",
  },
  {
    title: "Secure Backend Architecture",
    description:
      "Authentication, authorization, and safe defaults like Helmet and strict CORS.",
    icon: "shieldCheck",
  },
  {
    title: "API Design",
    description:
      "Consistent, resource-oriented REST endpoints that are predictable to consume.",
    icon: "network",
  },
  {
    title: "Data Validation",
    description:
      "Validate input at the boundary so only clean, expected data reaches the core.",
    icon: "listChecks",
  },
  {
    title: "Debugging & Testing",
    description:
      "Reproduce, isolate, verify — and test endpoints thoroughly with Postman.",
    icon: "bug",
  },
  {
    title: "Continuous Learning",
    description:
      "Steadily deepening frontend and backend skills and keeping up with the ecosystem.",
    icon: "trendingUp",
  },
];
