/**
 * Centralized portfolio data for Dev — Software Engineer.
 * Employer name is intentionally anonymized for confidentiality.
 */

export const portfolioData = {
  profile: {
    name: "Dev",
    monogram: "D",
    title: "Software Engineer",
    headline: "Designing scalable web, desktop & backend systems.",
    location: "Rajkot, Gujarat, India",
    locationShort: "Rajkot, IN",
    timezone: "IST (UTC+5:30)",
    phone: "+91-9510539837",
    phoneHref: "tel:+919510539837",
    email: "devvv7256@gmail.com",
    emailHref: "mailto:devvv7256@gmail.com",
    heroSummary:
      "Hands-on Software Engineer specializing in JavaScript, React.js, Node.js, Express.js, PostgreSQL and Electron.js — focused on clean, maintainable code, RESTful API design, system architecture, and end-to-end delivery of ERP, HRMS and business platforms.",
    summary:
      "Software Engineer with hands-on experience designing, developing and delivering scalable web and cross-platform desktop applications. Proficient in JavaScript, React.js, Node.js, Express.js, PostgreSQL and Electron.js, with a focus on clean, maintainable code, RESTful API design and system architecture. Delivered ERP, HRMS and business platforms, and lead project planning and delivery."
  },

  navLinks: [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" }
  ],

  pillars: [
    {
      label: "Architecture",
      text: "Relational schemas in PostgreSQL, clean Express.js services, and predictable React.js state management."
    },
    {
      label: "Execution",
      text: "Agile collaboration from requirements to release, coordinating tasks and delivery across web and desktop products."
    }
  ],

  highlights: [
    {
      metric: "4",
      label: "Delivered Platforms",
      detail: "ERP, HRMS & business web/admin systems shipped end-to-end."
    },
    {
      metric: "Full-Stack",
      label: "Web & Desktop Scope",
      detail: "React.js web interfaces, Electron.js desktop apps & Node.js APIs."
    },
    {
      metric: "Relational",
      label: "API & Schema Design",
      detail: "PostgreSQL schemas, Prisma ORM & maintainable RESTful services."
    },
    {
      metric: "Eng + PM",
      label: "Hands-On Leadership",
      detail: "Agile collaboration, task allocation, planning & delivery coordination."
    }
  ],

  skillGroups: [
    {
      id: "languages",
      label: "Languages",
      description: "Core scripting, relational querying & semantic web foundations.",
      icon: "code",
      items: ["JavaScript (ES6+)", "SQL", "HTML5", "CSS3"]
    },
    {
      id: "frameworks",
      label: "Frameworks & Libraries",
      description: "Frontend interfaces, backend APIs, cross-platform desktop & ORM.",
      icon: "layers",
      items: [
        "React.js",
        "Node.js",
        "Express.js",
        "Electron.js",
        "Bootstrap",
        "Prisma ORM"
      ]
    },
    {
      id: "databases",
      label: "Databases",
      description: "Relational schema modeling, document storage & DB administration.",
      icon: "database",
      items: ["PostgreSQL", "MongoDB", "pgAdmin"]
    },
    {
      id: "tools",
      label: "Tools",
      description: "Version control, API verification, editor workflow & package management.",
      icon: "wrench",
      items: ["Git", "VS Code", "Postman", "npm"]
    },
    {
      id: "concepts",
      label: "Concepts",
      description: "Architecture discipline, engineering workflow & delivery leadership.",
      icon: "compass",
      items: [
        "System Architecture",
        "RESTful APIs",
        "Authentication",
        "State Management",
        "CRUD Operations",
        "Debugging",
        "Agile Collaboration",
        "Project Management"
      ]
    }
  ],

  experience: [
    {
      role: "Software Developer Engineer & Project Manager",
      period: "March 2026 – Present",
      company: "Shivvilon Solutions",
      location: "Rajkot",
      // confidentialNote: "Company name withheld",
      type: "Full-Time",
      isCurrent: true,
      bullets: [
        "Design, develop and maintain scalable web applications and cross-platform desktop software.",
        "Architect backend API services and relational database schemas using Node.js, Express.js and PostgreSQL.",
        "Write clean, maintainable, reusable code and debug and optimize applications for performance.",
        "Collaborate with the team in an Agile workflow, from requirements through development and delivery.",
        "Manage project planning, task allocation and delivery coordination as project manager."
      ],
      stack: ["React.js", "Electron.js", "Node.js", "Express.js", "PostgreSQL", "Agile", "PM"]
    },
    {
      role: "Software Engineering Intern",
      period: "December 2025 – February 2026",
      company: "Shivvilon Solutions",
      location: "Rajkot",
      // confidentialNote: "Company name withheld",
      type: "Internship · 3 Months",
      isCurrent: false,
      bullets: [
        "Built responsive web applications and cross-platform desktop software; set up PostgreSQL tables and Node.js and Express.js API services.",
        "Completed the 3-month internship and moved into a full-time Software Developer Engineer role."
      ],
      stack: ["JavaScript (ES6+)", "React.js", "Electron.js", "Node.js", "Express.js", "PostgreSQL"]
    }
  ],

  projectCategories: [
    { id: "all", label: "All" },
    { id: "desktop", label: "Desktop" },
    { id: "backend", label: "Backend & API" },
    { id: "fullstack", label: "Full-Stack & Web" }
  ],

  projects: [
    {
      id: "gst-desktop-erp",
      title: "GST Desktop ERP",
      resumeSuffix: "",
      subtitle: "Cross-Platform Desktop ERP with GST Support",
      category: "desktop",
      categoryLabel: "Desktop",
      summary:
        "Developed a cross-platform desktop ERP with Electron.js, JavaScript, Prisma ORM and PostgreSQL, with GST support.",
      highlights: [
        "Developed a cross-platform desktop ERP with Electron.js, JavaScript, Prisma ORM and PostgreSQL, with GST support.",
        "Implemented complete CRUD operations and robust data management on a relational schema."
      ],
      stack: ["Electron.js", "JavaScript", "Prisma ORM", "PostgreSQL"],
      architecture: [
        { label: "Desktop Shell", value: "Electron.js cross-platform runtime" },
        { label: "Data Layer", value: "Prisma ORM over relational PostgreSQL schema" },
        { label: "Core Operations", value: "GST support & full CRUD data management" }
      ],
      visualType: "gst-erp"
    },
    {
      id: "hardware-erp-system",
      title: "Hardware ERP System",
      resumeSuffix: "",
      subtitle: "Backend APIs & Relational Database Architecture",
      category: "backend",
      categoryLabel: "Backend & API",
      summary:
        "Architected backend API services and database schemas with Node.js, Express.js and PostgreSQL for ERP operations.",
      highlights: [
        "Architected backend API services and database schemas with Node.js, Express.js and PostgreSQL for ERP operations."
      ],
      stack: ["Node.js", "Express.js", "PostgreSQL"],
      architecture: [
        { label: "API Layer", value: "RESTful backend services in Node.js & Express.js" },
        { label: "Persistence", value: "Normalized PostgreSQL relational schemas" },
        { label: "Domain Scope", value: "Core ERP operational workflows & reliability" }
      ],
      visualType: "hardware-erp"
    },
    {
      id: "atalkarya-hrms",
      title: "Atalkarya HRMS",
      resumeSuffix: " (Admin Panel, Employee Portal, Attendance App)",
      subtitle: "Admin Panel, Employee Portal & Attendance App",
      category: "fullstack",
      categoryLabel: "Full-Stack & Web",
      summary:
        "Built admin dashboards, an employee portal and an attendance application with geolocation, face recognition, nested routing and backend services.",
      highlights: [
        "Built admin dashboards, an employee portal and an attendance application with geolocation, face recognition, nested routing and backend services."
      ],
      stack: ["React.js", "Node.js"],
      architecture: [
        { label: "Modules", value: "Admin Panel, Employee Portal & Attendance App" },
        { label: "Attendance Features", value: "Geolocation verification & face recognition" },
        { label: "Routing & Services", value: "Nested React routing backed by Node.js services" }
      ],
      visualType: "hrms"
    },
    {
      id: "pixsyglobal",
      title: "PixsyGlobal Website & Admin Panel",
      resumeSuffix: "",
      subtitle: "Web Platform & Nested Admin Dashboard",
      category: "fullstack",
      categoryLabel: "Full-Stack & Web",
      summary:
        "Developed a React.js website and admin dashboard with nested routing and Python backend API integration.",
      highlights: [
        "Developed a React.js website and admin dashboard with nested routing and Python backend API integration."
      ],
      stack: ["React.js", "Python API"],
      architecture: [
        { label: "Frontend", value: "React.js public website & admin dashboard" },
        { label: "Navigation", value: "Structured nested routing across views" },
        { label: "Integration", value: "Python backend API integration" }
      ],
      visualType: "pixsy"
    }
  ],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Bhakta Kavi Narsinh Mehta University, Junagadh",
      period: "Graduated: March 2025"
    }
  ],

  heroStackRows: [
    { label: "Frontend", values: ["React.js", "HTML5", "CSS3", "Bootstrap"] },
    { label: "Desktop", values: ["Electron.js", "JavaScript (ES6+)"] },
    { label: "Backend", values: ["Node.js", "Express.js", "REST APIs"] },
    { label: "Data", values: ["PostgreSQL", "Prisma ORM", "MongoDB"] },
    { label: "Delivery", values: ["Git", "Postman", "Agile", "PM"] }
  ]
};
