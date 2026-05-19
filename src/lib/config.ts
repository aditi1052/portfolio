// ─── EDIT THIS FILE TO PERSONALISE YOUR PORTFOLIO ───────────────────────────

export const siteConfig = {
  name: "Aditi Dhumal",
  initials: "AD",
  role: "Data Engineer",
  tagline: "Turning raw data into decisions — one pipeline at a time",
  bio: "Data engineer with an analyst's eye — I build pipelines, uncover patterns, and turn data into decisions that matter.",
  location: "Pune, Maharashtra 🇮🇳",
  available: true,
  email: "aditidhumal1052@gmail.com",
  phone: "+91 8411986430",
  linkedin: "https://linkedin.com/in/aditi-dhumal1052",
  github: "https://github.com/aditi1052",
  resumeUrl: "/resume.pdf",
  profileImage: "/profile.jpeg", 
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "4+", label: "Projects" },
  { value: "4", label: "Databricks Certs" },
  { value: "∞", label: "Curiosity" },
];

export const highlights = [
  {
    icon: "🎯",
    title: "Goal-Oriented",
    desc: "I set clear targets and work backward — learning exactly what I need, when I need it.",
  },
  {
    icon: "🤝",
    title: "Team Player",
    desc: "I thrive in collaborative environments and enjoy cross-functional communication.",
  },
  {
    icon: "🚀",
    title: "Quick Learner",
    desc: "From new tools to unfamiliar domains, I adapt fast and pick things up on the fly.",
  },
];

export const experiences = [
  {
    role: "Trainee Data Engineer",
    company: "Dhristhi System Pvt. Ltd.",
    period: "Nov 2025 – Present",
    desc: "Developing production-ready Modern Data Platform (MDP) accelerators on Databricks, implementing Unity Catalog for data governance, Data Quality monitoring frameworks, and FinOps/MLOps modules with automated workflows and incremental processing using Delta Lake. Engineering Community Edition compatible source code and orchestration scripts for 4 core accelerator modules, creating modular runner scripts and configuring Databricks jobs with scheduling for automated execution and validation. Collaborating with senior engineers to deploy lakehouse architecture solutions, writing SQL queries for data processing, configuring YAML-based deployments, and conducting end-to-end testing to ensure client-ready accelerator functionality.",
    tags: ["Databricks", "SQL", "Python"],
  },
  {
    role: "Server Support Engineer",
    company: "HPE",
    period: "Aug 2024 – Nov 2024",
    desc: "Gained hands-on experience in enterprise server infrastructure and IT operations — managing and monitoring server environments, handling L1 compute-level troubleshooting, and following structured workflows for incident resolution. Developed proficiency in ticket management systems and end-to-end issue lifecycle handling, from triaging and logging to resolution and documentation.",
    tags: ["Server Infrastructure", "L1 Support", "Troubleshooting"],
  },
];

export const projects = [
  {
    title: "Vendor Performance & Inventory Analysis",
    desc: "End-to-end analytics pipeline tracking vendor profitability and inventory health — from raw SQL ingestion to interactive Power BI dashboards.",
    longDesc:
      "Built an automated data ingestion pipeline using Python and MS SQL, applying joins, stored procedures, and views to structure and transform raw vendor data. Implemented data validation, reconciliation, and mining techniques to ensure accuracy and surface purchasing behaviour trends. Delivered interactive Power BI dashboards that give stakeholders a real-time view of vendor profitability and inventory performance.",
    tech: ["Python", "MS SQL", "Power BI", "Advanced Excel"],
    emoji: "📦",
    gradient: "from-blue-500 to-indigo-600",
    live: "",
    github: "https://github.com/aditi1052/Vendor-Performance-Analysis-python-powerbi",
    featured: true,
  },
  {
    title: "Flipkart Review Scraper & Sentiment Analyzer",
    desc: "Python tool that scrapes Flipkart product reviews and applies NLP to classify sentiment — complete with WordCloud and distribution visualizations.",
    longDesc:
      "Built an end-to-end NLP pipeline that scrapes customer reviews, ratings, and dates from Flipkart using BeautifulSoup. Applied full text preprocessing — lowercasing, stopword removal, and lemmatization — before running sentiment analysis with TextBlob. Visualized results through WordClouds and sentiment distribution charts to surface actionable product insights. The modular notebook design allows any Flipkart product URL to be plugged in for instant analysis.",
    tech: ["Python", "BeautifulSoup", "NLTK", "TextBlob", "Pandas", "Matplotlib", "Scikit-learn"],
    emoji: "🛒",
    gradient: "from-yellow-400 to-orange-500",
    live: "",
    github: "https://github.com/aditi1052/-Flipkart-Review-Scraper-Sentiment-Analyzer",
    featured: true,
  },
  {
    title: "Bank Loan Prediction using Random Forest",
    desc: "ML classifier that predicts loan approval outcomes — with feature engineering, model evaluation, and business-ready insight reporting.",
    longDesc:
      "Cleaned and engineered features from structured loan application data to prepare a robust training dataset. Trained a Random Forest classifier and rigorously evaluated it using precision, recall, and related metrics to ensure reliable predictions. Visualized feature importance to surface the key variables driving approval decisions, and documented the full model methodology in a technical report — translating ML outputs into business recommendations accessible to non-technical stakeholders.",
    tech: ["Python", "Pandas", "Scikit-learn", "Random Forest", "Data Visualization"],
    emoji: "🏦",
    gradient: "from-emerald-400 to-teal-600",
    live: "",
    github: "https://github.com/aditi1052/bank-loan-approval-rf-gb",
    featured: true,
  },
];

export const skills = {
  "Programming & Query Languages": [
    "Python", "SQL", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"
  ],
  "Data Analysis & Visualization": [
    "Power BI", "Tableau", "Advanced Excel", "Data Storytelling"
  ],
  "Statistical Techniques": [
    "Hypothesis Testing", "Regression Analysis", "ANOVA", "Correlation Analysis"
  ],
  "Data Engineering & Pipelines": [
    "Databricks Certified", "Delta Lake", "Delta Live Tables", "Lakeflow", "ETL Processes", "Data Pipeline Development"
  ],
  "Database & Reporting": [
    "SQL Queries", "Data Cleaning", "Data Validation", "Report Writing"
  ],
  "Soft Skills": [
    "Attention to Detail", "Problem Solving", "Communication", "Quick Learner", "Time Management"
  ],
};

export const education = [
  {
    degree: "B.E. — Computer Science",
    institution: "PVPIT, Pune",
    period: "2020 – 2024",
    detail: "Core focus: DSA, DBMS, Operating Systems, Computer Networks",
    icon: "🎓",
  },
  {
    degree: "PG Program — Data Science & Analytics",
    institution: "Imarticus Learning",
    period: "2025",
    detail: "Specialisation in ML, Data Analysis, Statistical Analysis, Python, SQL, Power BI, Tableau",
    icon: "📊",
  },
  {
    degree: "Higher Secondary (Class XII)",
    institution: "MES Abasaheb Garware College · Maharashtra Board",
    period: "2020",
    detail: "Science stream (PCMB)",
    icon: "📚",
  },
  {
    degree: "Databricks Certifications",
    institution: "Databricks Academy",
    period: "2025 – 2026",
    detail: "Certified Data Engineer Associate · Certified Data Engineer Professional · Certified Data Analyst Associate · Generative AI Engineer Associate",
    icon: "🏆",
  },
];
