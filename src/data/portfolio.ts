export const portfolioData = {
  personal: {
    name: "Ullas Raj",
    title: "Senior Software Developer & Team Lead",
    subtitle: "Node.js • React • Next.js • DevOps",
    email: "ullasraj.mec@gmail.com",
    phone: "+91 8075410482",
    location: "India",
    summary: "Senior Software Developer & Team Lead with 4+ years of experience leading a team of 12 developers. Currently driving full-stack development, DevOps operations, and client engagement at Think Forge Global Pvt. Ltd.\n\nI specialize in Node.js, React, Next.js and DevOps. Expert in building real-time applications with Kafka and Socket.io integration. My expertise spans end-to-end project delivery — from requirement gathering and client interaction to production deployment on AWS.\n\nPassionate about leveraging AI/ML technologies including projects like automated number plate detection. Proficient with modern AI tools like Google Gemini, ChatGPT, Cursor, Lovable, and Gravity.\n\nCurrently working on Forex Trading Software with MT5 integration, delivering high-performance financial solutions.",
    social: {
      linkedin: "#", // Placeholder
      github: "#"
    },
    stats: [
      { label: "Years Experience", value: "4+" },
      { label: "Team Members", value: "12" },
      { label: "Technologies", value: "15+" },
      { label: "Major Projects", value: "6+" }
    ]
  },
  skills: {
    backend: ["Node.js", "TypeScript", "Nest.js", "Python", "PHP", "REST APIs", "GraphQL", "Kafka", "Socket.io"],
    frontend: ["React.js", "Next.js", "shadcn/ui", "Material-UI", "HTML/CSS", "Responsive Design"],
    database: ["PostgreSQL", "MySQL", "MongoDB", "Dgraph", "Redis"],
    cloud: ["AWS (EC2, S3, SNS, SES, Lambda)", "Docker", "CI/CD", "Production Deployment", "Git", "GitHub", "Bitbucket"],
    ai: ["Google Gemini", "ChatGPT", "Cursor", "Lovable", "Gravity", "Computer Vision", "ML Models"]
  },
  experience: [
    {
      company: "Think Forge Global Pvt. Ltd",
      role: "Senior Software Developer & Team Lead",
      period: "August 2025 - Present",
      description: "Leading a team of 12 developers while handling full-stack development, DevOps, and client relations.",
      achievements: [
        "Team Lead managing 12 developers across multiple projects",
        "Specialized in Node.js, React, Next.js development",
        "Full DevOps ownership including production deployments on AWS",
        "Real-time applications with Kafka and Socket.io integration",
        "Client interaction and requirement gathering",
        "Currently building Forex Trading Software with MT5 integration"
      ]
    },
    {
      company: "Expressare Technologies Pvt. Ltd",
      role: "Software Developer",
      period: "March 2023 - August 2025",
      description: "A software development company specializing in building scalable applications.",
      achievements: [
        "Built and maintained web and app backends using Node.js and TypeScript",
        "Designed and developed user interfaces with React.js, HTML5, CSS3, Material-UI",
        "Leveraged AWS services including SNS, SES, and S3",
        "Deployed applications on AWS using PuTTY and Postman for testing",
        "Utilized Git, GitHub, and Bitbucket for version control",
        "Developed Automated Number Plate Detection system" 
      ]
    },
    {
      company: "Accubits Technologies Pvt. Ltd",
      role: "Software Developer",
      period: "July 2022 - February 2023", // Corrected based on text "6 2022 to 3/2023" roughly matches resume July-Feb
      description: "A technology firm focused on developing innovative software solutions.",
      achievements: [
        "Backend development using Node.js, TypeScript, and Nest.js",
        "Database management with MySQL, MongoDB, and PostgreSQL",
        "Backend testing using Mocha and Chai",
        "Developed Swagger documentation for API operations"
      ]
    }
  ],
  projects: [
    {
      title: "Forex Trading Software",
      description: "High-performance forex trading platform with real-time market data integration and automated trading capabilities.",
      techStack: ["Python", "MT5 API", "Next.js", "AWS", "Real-time", "WebSocket"],
      features: [
        "MT5 (MetaTrader 5) integration for live trading operations",
        "Real-time market data streaming and analysis",
        "Automated trading algorithms and strategy implementation",
        "Full DevOps pipeline with AWS production deployment"
      ]
    },
    {
      title: "Automated Number Plate Detection",
      description: "ML-powered vehicle monitoring system with computer vision for automatic number plate recognition developed at Expressare Technologies.",
      techStack: ["Machine Learning", "Computer Vision", "Python", "OpenCV", "TensorFlow"],
      features: [
        "Custom ML model for number plate detection and OCR",
        "Real-time video stream processing",
        "Integration with resident database for access control",
        "Automated alerts and security notifications"
      ]
    },
    {
      title: "E-Commerce Platform",
      description: "Comprehensive e-commerce platform with tailored interfaces for sellers, administrators, and customers.",
      techStack: ["Node.js", "TypeScript", "React.js", "Material-UI", "PostgreSQL", "Dgraph", "AWS"],
      features: [
        "Architected robust backend services",
        "Built dynamic, responsive front-end applications",
        "Leveraged Dgraph for graph-based modeling"
      ]
    },
    {
      title: "CAMPUZ – Apartment Management",
      description: "Comprehensive residential management application enhancing communication, streamlining operations, and bolstering security.",
      techStack: ["Machine Learning", "Computer Vision", "Node.js", "React.js", "Real-time"],
      features: [
        "AI-Powered Vehicle Monitoring with ML model integration",
        "Automated Number Plate Recognition",
        "Block & Member Management",
        "Automated Meetings & Notifications system"
      ]
    },
    {
      title: "Wealth Management Platform",
      description: "Robust wealth management solution automating data extraction, PDF report generation, and RESTful APIs.",
      techStack: ["React.js", "Node.js", "TypeScript", "PostgreSQL", "AWS SNS", "AWS SES", "AWS S3"],
      features: [
        "Interactive and user-friendly interfaces",
        "Scalable APIs and business logic",
        "Automated data extraction and PDF reporting"
      ]
    },
    {
      title: "Hospital Management System",
      description: "Dynamic hospital management application that automates service workflows through form-based interactions.",
      techStack: ["React.js", "Node.js", "TypeScript", "Excel Integration"],
      features: [
        "Form configurations ingested from Excel files",
        "Dynamic and responsive interfaces",
        "Server-side logic and form rendering APIs"
      ]
    }
  ]
};
