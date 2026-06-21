export const portfolioData = {
  personalInfo: {
    name: "Chennakesavulu Gangula",
    title: "Frontend Developer",
    subtitle: "React.js Developer",
    email: "chennagangula.work@gmail.com", // Editable email placeholder
    phone: "+91 9390297059",               // Editable phone placeholder
    location: "Andhra Pradesh, India",     // Editable location placeholder
    github: "https://github.com/chennagangula",
    linkedin: "https://www.linkedin.com/in/chennagangula",
    resumeUrl: "/resume.pdf", // Path to the resume PDF
    bioSummary: "Dynamic and detail-oriented Frontend Developer with 6 months of hands-on internship experience in building responsive web applications. Specialized in React.js, modern JavaScript (ES6+), and clean user interfaces. Enthusiastic about creating high-performance, accessible, and SEO-optimized digital solutions.",
    careerObjective: "Passionate Computer Science (AI & ML) graduate aiming to leverage my frontend skills in React.js, responsive web design, and REST API integration to build highly interactive and premium user experiences. Committed to continuous learning, collaborative development, and clean coding standards."
  },
  
  aboutHighlights: [
    {
      title: "Responsive Design",
      description: "Dedicated to a mobile-first philosophy, ensuring beautiful rendering on devices of all screen dimensions.",
      icon: "Smartphone"
    },
    {
      title: "React.js Development",
      description: "Proficient in building modern single-page applications with hooks, custom states, and routing.",
      icon: "Code"
    },
    {
      title: "Performance & SEO",
      description: "Experienced in speed optimization, responsive image sizing, and semantic markup for SEO ranking.",
      icon: "Zap"
    },
    {
      title: "Clean Code & Tools",
      description: "Practicing version control with Git/GitHub, writing neat components, and collaborating in team environments.",
      icon: "GitBranch"
    }
  ],

  experience: [
    {
      role: "Web Developer Intern",
      company: "Smart Secures",
      location: "Hyderabad, India (Remote/Hybrid)",
      period: "March 2025 – August 2025",
      description: "Contributed to building premium client-facing websites and optimizing web assets for speed and SEO rankings.",
      responsibilities: [
        {
          text: "Built fully responsive and interactive web interfaces using HTML, CSS, Bootstrap, and JavaScript.",
          icon: "Layout"
        },
        {
          text: "Collaborated in performance tuning, achieving lower page load times and raising Lighthouse scores.",
          icon: "TrendingUp"
        },
        {
          text: "Enforced mobile-first development paradigms to support seamless viewing on smartphones and tablets.",
          icon: "Smartphone"
        },
        {
          text: "Utilized Git & GitHub for feature branching, code reviews, and maintaining a solid deployment workflow.",
          icon: "Github"
        }
      ]
    }
  ],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      specialization: "Artificial Intelligence & Machine Learning",
      institution: "Jawaharlal Nehru Technological University (JNTU)",
      period: "2022 – 2026",
      details: "Studied core software engineering foundations, data structures, algorithms, neural networks, machine learning algorithms, and modern application development."
    }
  ],

  skills: {
    frontend: [
      { name: "HTML5 / CSS3", level: 95 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "React.js", level: 88 },
      { name: "React Router", level: 85 },
      { name: "Bootstrap", level: 92 },
      { name: "React Slick", level: 80 },
      { name: "Responsive Web Design", level: 95 }
    ],
    backendAndIntegration: [
      { name: "REST API Integration", level: 88 },
      { name: "JWT Authentication", level: 82 },
      { name: "Local Storage State Management", level: 85 },
      { name: "Python", level: 75 },
      { name: "SQLite", level: 70 }
    ],
    tools: [
      { name: "Git & GitHub", level: 88 },
      { name: "VS Code", level: 95 },
      { name: "Figma (UI/UX Translation)", level: 80 }
    ]
  },

  projects: [
    {
      id: "tasty-kitchens",
      title: "Tasty Kitchens",
      subtitle: "Swiggy / Zomato Clone",
      description: "A premium, feature-rich food ordering platform where users can explore popular restaurants, filter items by rating and cost, browse specific menus, and manage their shopping cart.",
      technologies: ["React.js", "React Router", "REST APIs", "React Slick", "Local Storage", "Responsive Design"],
      features: [
        "Interactive homepage showcasing restaurant listings, rating filters, search, and smooth promotional carousels using React Slick.",
        "Secure User Login Authenticator displaying personalized greetings and maintaining sessions using LocalStorage.",
        "Comprehensive cart management system enabling additions, quantity adjustments, item removals, and total cost calculation with persistent state."
      ],
      demoLink: "https://tastykitchens.example.com", // Mock demo link
      codeLink: "https://github.com/chennagangula/tasty-kitchens"
    },
    {
      id: "nxt-trendz",
      title: "Nxt Trendz",
      subtitle: "Amazon / Flipkart Clone",
      description: "An interactive, authenticated e-commerce application equipped with modern product discovery mechanisms including search, filters, categorization, and sorting controls.",
      technologies: ["React.js", "React Router", "JWT Authentication", "REST APIs", "Protected Routes", "Responsive Design"],
      features: [
        "Secure credential logins leveraging JSON Web Tokens (JWT) for authentication with cookies or local storage tracking.",
        "Advanced e-commerce filters allowing searches, item sorting (by Price High-Low/Low-High), and product categorization tabs.",
        "Secured/Protected routing to restrict unauthenticated access to the shopping catalog, cart, and profile pages."
      ],
      demoLink: "https://nxttrendz.example.com", // Mock demo link
      codeLink: "https://github.com/chennagangula/nxt-trendz"
    }
  ],

  techStack: [
    { name: "HTML5", category: "frontend" },
    { name: "CSS3", category: "frontend" },
    { name: "Bootstrap", category: "frontend" },
    { name: "JavaScript", category: "frontend" },
    { name: "React.js", category: "frontend" },
    { name: "Python", category: "backend" },
    { name: "SQLite", category: "backend" },
    { name: "Git", category: "tools" },
    { name: "GitHub", category: "tools" },
    { name: "VS Code", category: "tools" },
    { name: "Figma", category: "design" }
  ],

  certifications: [
    {
      title: "Build Responsive Real-World Websites with HTML and CSS",
      issuer: "Udemy",
      date: "2024",
      credentialUrl: "#"
    },
    {
      title: "React - The Complete Guide (React Router, Redux)",
      issuer: "Udemy",
      date: "2025",
      credentialUrl: "#"
    },
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "2024",
      credentialUrl: "#"
    }
  ]
};
