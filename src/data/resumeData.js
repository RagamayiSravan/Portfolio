/**
 * Centralized Resume & Portfolio Data
 * -----------------------------------
 * Primary Source of Truth: PilliRagamayi__ResumeD.pdf
 *
 * Updating any field in this file automatically updates the corresponding
 * sections across the portfolio website and regenerates the formatted
 * portfolio resume PDF on build (`npm run generate:pdf` / `npm run build`).
 *
 * To add your profile photo:
 * 1. Place your image file (e.g. `profile.jpg` or `profile.png`) in `src/assets/profile/`.
 * 2. Import it at the top of this file, e.g.:
 *      import profilePhoto from "../assets/profile/profile.jpg";
 * 3. Set `personal.profileImage = profilePhoto;` below.
 */

export const resumeData = {
  seo: {
    siteTitle: "Ragamayi Pilli – Personal Portfolio",
    browserTitle: "Pilli Ragamayi | Full-Stack Developer",
    description:
      "Full-Stack Developer with hands-on experience in developing scalable and user-friendly applications using React.js, .NET, .NET Core, ASP.NET Core, and SQL Server.",
    keywords: [
      "Pilli Ragamayi",
      "Ragamayi Pilli",
      "Full-Stack Developer",
      "React.js",
      ".NET Core",
      "ASP.NET Core",
      "SQL Server",
      "Hyderabad",
    ],
  },

  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ],

  personal: {
    greeting: "Hello, I'm",
    name: "Pilli Ragamayi",
    displayName: "Ragamayi Pilli",
    initials: "PR",
    title: "Full-Stack Developer",
    heroSubtitle:
      "Building scalable, user-friendly, and high-performance web applications.",
    locationShort: "Hyderabad, Telangana, India",
    locationFull: "Hyderabad, Telangana, India – 500079",
    phone: "9390334540",
    phoneHref: "tel:+919390334540",
    email: "ragamayi2001@gmail.com",
    emailHref: "mailto:ragamayi2001@gmail.com",
    linkedin: "https://www.linkedin.com/in/ragamayi2001/",
    github: "https://github.com/RagamayiSravan",
    portfolioUrl: "https://ragamayi-portfolio.vercel.app",
    /**
     * Replaceable via `src/assets/profile/`.
     * Leave as "" when no photo is added to show the clean geometric monogram.
     */
    profileImage: "",
    originalResumePath: "/resume.pdf",
    originalResumeFileName: "PilliRagamayi__ResumeD.pdf",
    generatedResumePath: "/ragamayi-pilli-portfolio-resume.pdf",
    generatedResumeFileName: "Pilli_Ragamayi_Portfolio_Resume.pdf",
  },

  about: {
    summary:
      "Full-Stack Developer with hands-on experience in developing scalable and user-friendly applications. Proficient in React.js, .NET, .NET Core, and SQL Server. Skilled in building reusable UI components, optimizing application performance, and integrating frontend applications with secure APIs. Passionate about developing modern web applications with high performance and seamless user experiences.",
    highlights: [
      {
        id: "fullstack",
        title: "Full-Stack Web Development",
        description:
          "Delivering end-to-end web applications from responsive user interfaces to backend workflows and relational databases.",
        icon: "Layers",
      },
      {
        id: "reactjs",
        title: "React.js Development",
        description:
          "Building modular, reusable UI components and dynamic single-page experiences with React.js and modern JavaScript.",
        icon: "Code2",
      },
      {
        id: "aspnet",
        title: "ASP.NET Core Development",
        description:
          "Developing structured enterprise web modules and services using .NET, .NET Core, ASP.NET Core, ADO.NET, and Repository Pattern.",
        icon: "Server",
      },
      {
        id: "backend-api",
        title: "Backend API Development",
        description:
          "Designing and integrating REST APIs to enable reliable data exchange, real-time updates, and workflow automation.",
        icon: "Plug",
      },
      {
        id: "database",
        title: "Database Management",
        description:
          "Managing application data operations, queries, and schema interactions with SQL Server and SQL-backed services.",
        icon: "Database",
      },
      {
        id: "jwt",
        title: "JWT Authentication",
        description:
          "Implementing JSON Web Token authentication flows and secure session handling to protect user access and data.",
        icon: "KeyRound",
      },
      {
        id: "rbac",
        title: "Role-Based Access Control",
        description:
          "Enforcing RBAC authorization rules with dynamic menu rendering tailored to user roles and permissions.",
        icon: "ShieldCheck",
      },
      {
        id: "performance",
        title: "Application Performance Optimization",
        description:
          "Optimizing frontend components and API calls—achieving a 70% performance improvement and reduced load times.",
        icon: "Gauge",
      },
      {
        id: "enterprise",
        title: "Enterprise Application Development",
        description:
          "Building Zoho-style workflow management, gym management with DataTables, and rich Syncfusion grids, filters, and forms.",
        icon: "Building2",
      },
      {
        id: "sap",
        title: "SAP Integration",
        description:
          "Designing and implementing barcode printing solutions integrated with SAP for seamless product labeling and printing workflows.",
        icon: "Workflow",
      },
    ],
  },

  skillCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      subtitle: "Core languages across frontend, backend, and scripting",
      icon: "Code2",
      skills: [
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "SQL" },
        { name: "C" },
        { name: "HTML" },
        { name: "CSS" },
        { name: "Python" },
        { name: "C#" },
      ],
    },
    {
      id: "backend",
      title: "Back-End Development",
      subtitle: "Server-side frameworks, APIs, and relational databases",
      icon: "Server",
      skills: [
        { name: "Node.js" },
        { name: ".NET Core" },
        { name: "ASP.NET Core" },
        { name: "REST APIs" },
        { name: "SQL Server" },
      ],
    },
    {
      id: "tools",
      title: "Version Control & Tools",
      subtitle: "Source control and daily engineering environments",
      icon: "Wrench",
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "VS Code" },
        { name: "Visual Studio" },
      ],
    },
    {
      id: "cloud",
      title: "Cloud & Hosting",
      subtitle: "Managed databases, authentication, and hosting platforms",
      icon: "Cloud",
      skills: [
        { name: "Supabase" },
        { name: "Firebase" },
        { name: "Render" },
        {
          name: "Monster",
          note: "Preserved from resume PDF (pending confirmation if MonsterASP.NET)",
        },
      ],
    },
    {
      id: "stack-integrations",
      title: "Frameworks, Patterns & Integrations",
      subtitle: "Explicitly applied across professional roles and projects",
      icon: "Puzzle",
      skills: [
        { name: "React.js" },
        { name: "Syncfusion" },
        { name: "ADO.NET" },
        { name: "Repository Pattern" },
        { name: "Interfaces" },
        { name: "DataTables" },
        { name: "JWT Authentication" },
        { name: "SAP Integration" },
      ],
    },
  ],

  experience: [
    {
      id: "tenx-software-foundations",
      company: "TENX Software Foundations LLC",
      role: "Junior Software Engineer",
      duration: "Nov 2026 – Present",
      location: "Hyderabad, Telangana",
      focusArea: "Enterprise Web Applications & SAP Integration",
      isCurrent: true,
      companyApplications: [
        {
          name: "TenXDesk",
          tagline: "Enterprise Project, Workflow & Support Management Platform",
          description:
            "Contributed to Zoho-style enterprise modules covering project and task management, milestones, timesheets, workload tracking, support ticket management, SLA tracking, automated email notifications, and interactive Syncfusion UI components.",
        },
        {
          name: "10XHCT",
          tagline: "Enterprise Costing, Quotations & SAP Business One System",
          description:
            "Worked on costing sheets, sales quotations, SAP Business One integration, SAP HANA, multi-level approval workflows, financial reports, barcode printing, Crystal Reports, and automated PDF generation.",
        },
      ],
      responsibilities: [
        "Built and enhanced full-stack application modules using ASP.NET Core, ASP.NET, ADO.NET, REST APIs, and SQL Server following Repository Pattern and Interfaces.",
        "Implemented Role-Based Access Control (RBAC) with dynamic menu rendering based on user roles and authorization.",
        "Built interactive UI modules using Syncfusion components (grids, filters, dynamic forms) and contributed to a gym management system using DataTables.",
        "Collaborated on backend logic, API development, database operations, and SAP-integrated barcode printing workflows for production-ready delivery.",
      ],
      technologies: [
        "ASP.NET Core",
        "ASP.NET",
        "ADO.NET",
        "REST APIs",
        "SQL Server",
        "Repository Pattern",
        "Interfaces",
        "RBAC",
        "Syncfusion",
        "SAP Business One",
        "SAP HANA",
        "Crystal Reports",
        "PDF Generation",
        "DataTables",
      ],
    },
    {
      id: "mak-arena-solutions",
      company: "Mak Arena Solutions Private Limited",
      role: "Junior Developer",
      duration: "Sep 2023 – Mar 2025",
      location: "Hyderabad, Telangana",
      focusArea: "Full-Stack Web & E-Commerce Development",
      isCurrent: false,
      responsibilities: [
        "Developed responsive and dynamic web applications using React.js, HTML, CSS, and JavaScript.",
        "Built reusable UI components and improved application performance by 70% through optimization techniques.",
        "Integrated frontend with ASP.NET Core APIs for seamless data exchange and real-time updates.",
        "Implemented JWT-based authentication and authorization, ensuring secure user access and data protection.",
        "Developed a feature-rich E-commerce application with product filtering, sorting, and cart management, improving user experience and engagement.",
      ],
      technologies: [
        "React.js",
        "HTML",
        "CSS",
        "JavaScript",
        "ASP.NET Core",
        "JWT Authentication",
        "REST APIs",
      ],
    },
  ],

  projects: [
    {
      id: "ecommerce-website",
      title: "E-commerce Website",
      category: "Frontend & Storefront",
      illustrationType: "ecommerce",
      shortDescription:
        "Feature-rich e-commerce storefront built with React.js, Fake Store APIs, and SQL, supporting dynamic product filtering, sorting, cart management, and optimized API loading.",
      extendedExplanation:
        "Designed to replicate a complete online shopping workflow: product listings are fetched via Fake Store APIs, filtered and sorted smoothly on the client, and managed through a responsive shopping cart backed by structured SQL data modeling and reduced-latency API calls.",
      technologies: ["React.js", "Fake Store APIs", "SQL"],
      highlights: [
        "Developed a feature-rich e-commerce platform with product filtering, sorting, and cart management functionalities.",
        "Integrated Fake Store APIs to simulate real-world product data, enabling realistic testing and user interactions.",
        "Optimized API calls and reduced load times, improving application performance and user experience.",
      ],
      githubUrl: "",
      liveUrl: "",
      linkNote: "Repository and live demo links will be added once published.",
    },
    {
      id: "web-app-backend",
      title: "Web Application Backend Development",
      category: "Backend & Security",
      illustrationType: "backend",
      shortDescription:
        "Scalable ASP.NET Core and SQL Server backend architecture engineered for secure JWT authentication, role-based access control (RBAC), and inventory management.",
      extendedExplanation:
        "Structured around clean RESTful endpoints in ASP.NET Core connected to SQL Server, enforcing stateless JWT token verification and role-based permissions so inventory operations and protected resources remain secure and maintainable.",
      technologies: ["ASP.NET Core", "SQL Server"],
      pdfTechNote: "Listed in PDF as 'API.Net Core, SQL Server'",
      highlights: [
        "Designed and developed a scalable backend system for handling user authentication, role-based access control, and inventory management.",
        "Implemented secure authentication using JWT tokens, ensuring data protection and user privacy.",
      ],
      githubUrl: "",
      liveUrl: "",
      linkNote: "Repository and live demo links will be added once published.",
    },
    {
      id: "ai-chatbot",
      title: "AI Chatbot Application",
      category: "Full-Stack & AI",
      illustrationType: "chatbot",
      shortDescription:
        "Full-stack AI-powered chatbot built with React.js and Node.js, integrating the Hugging Face API for intelligent responses and Supabase for secure JWT session storage.",
      extendedExplanation:
        "Connects an interactive React.js chat interface to a Node.js API layer that forwards prompts to the Hugging Face API, persists JWT authentication tokens securely in Supabase for session continuity, and optimizes request handling for faster responses.",
      technologies: ["React.js", "Node.js", "Supabase", "Hugging Face API"],
      highlights: [
        "Developed an AI-powered chatbot application using React.js for the frontend and Node.js for the backend.",
        "Implemented user authentication with JWT, securely storing tokens in Supabase for session management.",
        "Optimized API requests to minimize response time and improve interaction flow.",
      ],
      githubUrl: "",
      liveUrl: "",
      linkNote: "Repository and live demo links will be added once published.",
    },
  ],

  education: [
    {
      id: "btech-ece",
      degree: "B.Tech in Electronics and Communications Engineering",
      institution: "Guru Nanak Institute of Technical Campus",
      passedOut: "2023",
      cgpa: "7.5",
    },
  ],

  certifications: [
    {
      id: "aws-internship-teachnook",
      title: "Amazon Web Services Internship",
      issuer: "Teachnook",
      displayText: "Amazon Web Services Internship – Teachnook",
    },
  ],
};
