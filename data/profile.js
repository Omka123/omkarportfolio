export const profile = {
  name: "Omkar Prajapati",
  role: "Full-stack developer",
  location: "Mumbai, India",
  email: "omkarprajapati8268@gmail.com",
  phone: "+91 83691 36177",
  resume: "/Omkar_Prajapati_Resume.pdf",
  intro:
    "I build logistics, ERP and CRM software on .NET and the MERN stack, and I like making slow systems fast. Three years in, I'm also building modern products with Next.js.",
  stats: [
    { value: "500+", label: "active users supported" },
    { value: "40%", label: "fewer post-deployment issues" },
    { value: "30%", label: "faster data retrieval" },
    { value: "22%", label: "fewer processing errors" },
  ],
  experience: [
    {
      company: "Syscon Infotech Pvt Ltd",
      place: "Andheri, Mumbai",
      title: "Software Developer",
      period: "Feb 2023 – Present",
      points: [
        "Build and maintain backend modules for logistics software, cutting processing errors by 22%.",
        "Design RESTful APIs that improved interoperability and cut data retrieval time by 30%.",
        "Deliver CRUD modules behind real-time tracking and reporting for 500+ active users.",
        "Tune SQL Server queries and backend processes, improving overall user experience by 15%.",
        "Run code reviews and performance tuning, reducing post-deployment issues by 40%.",
      ],
    },
    {
      company: "UWII Infotech Pvt Ltd",
      place: "Kandivali, Mumbai",
      title: "Software Developer",
      period: "Aug 2022 – Jan 2023",
      points: [
        "Built wealth management, ERP and CRM web applications for client operations.",
        "Worked with cross-functional teams to improve functionality and performance.",
        "Set up testing procedures for quality, reliability and compliance.",
      ],
    },
    {
      company: "MOS World",
      place: "Malad, Mumbai",
      title: "Intern Web Developer",
      period: "May 2022 – Jul 2022",
      points: [
        "Created interactive frontend features that boosted user engagement.",
        "Coded backend CRUD operations across multiple modules.",
        "Joined code reviews and debugging sessions alongside senior developers.",
      ],
    },
  ],
  projects: [
    {
      name: "Wheel on Rent",
      image: "/projects/wheel-on-rent.png",
      imageAlt: "Wheel on Rent homepage with bike, scooter and self-drive car booking",
      kind: "Vehicle rental platform",
      stack: "Next.js, React, Tailwind CSS, Node.js",
      points: [
        "Bike discovery, pricing, packages, booking and pickup-drop workflows.",
        "SEO through dynamic metadata, sitemap pages and location-specific content.",
        "Responsive galleries, reviews and maps.",
      ],
    },
    {
      name: "Logistics Management System",
      image: "/projects/logistics-management-system.png",
      imageAlt: "Syscon logistics platform with shipping background, sign-in and industry updates",
      kind: "ASP.NET, rebuilt on MERN",
      stack: "ASP.NET, SQL Server, MongoDB, Express, React, Node.js",
      points: [
        "End-to-end platform with CRUD, complex forms and dynamic reporting.",
        "Real-time tracking and business insights from integrated backend services.",
        "Query tuning for speed, reliability and scalability.",
      ],
    },
    {
      name: "ERP system",
      kind: "Enterprise resource planning",
      stack: "ASP.NET Web Forms, C#, SQL Server, JavaScript",
      points: [
        "Modules for master data, invoicing, vouchers and reporting.",
        "Stored-procedure driven screens for retrieval and updates.",
        "Workflows for user management, transactions and validation.",
      ],
    },
    {
      name: "Wealth Management Software",
      image: "/projects/wealth-management-software.png",
      imageAlt: "UWII Infotech Wealth Management Software overview and financial portfolio features",
      kind: "Financial planning & investment management",
      stack: "ASP.NET Web Forms",
      points: [
        "A comprehensive platform for individuals and organizations to manage finances and investments efficiently.",
        "Portfolio tracking and financial planning tools provide insights for informed financial decisions and long-term goals.",
        "Secure data management and customizable workflows support financial well-being and peace of mind.",
      ],
    },
    {
      name: "Customer Relationship Management (CRM)",
      image: "/projects/crm.png",
      imageAlt: "UWII Infotech Customer Relationship Management overview and CRM features",
      kind: "Lead management & customer communication",
      stack: "ASP.NET Web Forms",
      points: [
        "A platform to manage leads, track customer interactions and improve communication.",
        "Customizable features and analytics help teams make informed decisions.",
        "Personalized workflows support customer engagement and stronger customer relationships.",
      ],
    },
  ],
  skills: [
    { group: "Languages", items: "C#, JavaScript, Java, SQL, HTML5, CSS3" },
    { group: "Backend", items: "ASP.NET Core, ASP.NET Web Forms, .NET Framework, Node.js, REST APIs" },
    { group: "Frontend", items: "React, Next.js, Tailwind CSS, jQuery, AJAX, responsive design" },
    { group: "Databases", items: "SQL Server, stored procedures, query optimization, MongoDB (basic)" },
    { group: "Tools", items: "Git, GitHub, Visual Studio, VS Code, WordPress" },
  ],
  education: [
    { title: "Master of Computer Applications", place: "Prahladrai Dalmia Lions College, Mumbai", period: "2025 – Present" },
    { title: "B.Sc. Information Technology", place: "KES' B K Shroff College, University of Mumbai", period: "2019 – 2022" },
  ],
};
