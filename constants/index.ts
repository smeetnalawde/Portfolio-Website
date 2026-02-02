import { FaYoutube, FaFacebook, FaCalendarAlt } from "react-icons/fa";
import {
  RxDiscordLogo,
  RxGithubLogo,
  RxInstagramLogo,
  RxTwitterLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

// Main skills data with no duplicates, ordered 13–9–5 (PySpark asset not found, pending)
export const SKILL_DATA = [
  // Row 1 (13 icons – core DS/ML + data)
  { skill_name: "Python", image: "python.png", width: 80, height: 80 },
  { skill_name: "Pandas", image: "pandas.png", width: 80, height: 80 },
  { skill_name: "Scikit-learn", image: "scikit.png", width: 80, height: 80 },
  { skill_name: "PyTorch", image: "pytorch-logo.png", width: 80, height: 80 },
  { skill_name: "MySQL", image: "mysql.png", width: 80, height: 80 },
  { skill_name: "PostgreSQL", image: "postgresql.png", width: 70, height: 70 },
  { skill_name: "Airflow", image: "airflow.svg", width: 70, height: 70 },
  { skill_name: "R", image: "R.jpg", width: 70, height: 70 },
  { skill_name: "AWS", image: "aws.png", width: 70, height: 70 },
  { skill_name: "Azure", image: "azure.png", width: 70, height: 70 },
  { skill_name: "Docker", image: "docker.png", width: 70, height: 70 },
  { skill_name: "MongoDB", image: "mongodb.png", width: 50, height: 50 },

  // Row 2 (9 icons – web app & APIs)
  { skill_name: "JavaScript", image: "js.png", width: 65, height: 65 },
  { skill_name: "TypeScript", image: "https://img.icons8.com/color/96/typescript.png", width: 70, height: 70 },
  { skill_name: "React", image: "react.png", width: 70, height: 70 },
  { skill_name: "Next.js", image: "next.png", width: 70, height: 70 },
  { skill_name: "Node.js", image: "node.png", width: 70, height: 70 },
  { skill_name: "Databricks", image: "Databricks-Emblem.png", width: 105, height: 105 },
  { skill_name: "GraphQL", image: "graphql.png", width: 70, height: 70 },
  { skill_name: "HTML", image: "html.png", width: 70, height: 70 },
  { skill_name: "CSS", image: "css.png", width: 80, height: 80 },

  // Row 3 (5 icons – visualization, tooling, platform)
  { skill_name: "Power BI", image: "power_bi.png", width: 70, height: 70 },
  { skill_name: "Tableau", image: "tableau.webp", width: 70, height: 70 },
  { skill_name: "VS Code", image: "vscode.png", width: 65, height: 65 },
  { skill_name: "Prisma", image: "prisma.png", width: 65, height: 65 },
  { skill_name: "OpenAI", image: "openai.png", width: 105, height: 105 },

  // Row 4 (1 icon – big data engine)
  // PySpark asset not found in /public/skills; add e.g. 'pyspark.png' to include it here
  { skill_name: "Apache Spark", image: "Apache_Spark_logo.svg.png", width: 110, height: 110 },
] as const;

export const SOCIALS = [
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/smeetnalawade/",
  },
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/smeetnalawde",
  },
] as const;

export const FRONTEND_SKILL = [
  {
    skill_name: "HTML",
    image: "html.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "CSS",
    image: "css.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "JavaScript",
    image: "js.png",
    width: 65,
    height: 65,
  },
  {
    skill_name: "Tailwind CSS",
    image: "tailwind.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Material UI",
    image: "mui.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React",
    image: "react.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Redux",
    image: "redux.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "React Query",
    image: "reactquery.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "TypeScript",
    image: "https://img.icons8.com/color/96/typescript.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Next.js 14",
    image: "next.png",
    width: 80,
    height: 80,
  },
] as const;

export const BACKEND_SKILL = [
  {
    skill_name: "Node.js",
    image: "node.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "Express.js",
    image: "express.png",
    width: 80,
    height: 80,
  },
  {
    skill_name: "MongoDB",
    image: "mongodb.png",
    width: 40,
    height: 40,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    width: 55,
    height: 55,
  },
  {
    skill_name: "PostgreSQL",
    image: "postgresql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "MySQL",
    image: "mysql.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Prisma",
    image: "prisma.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Graphql",
    image: "graphql.png",
    width: 80,
    height: 80,
  },
] as const;

export const FULLSTACK_SKILL = [
  {
    skill_name: "React Native",
    image: "reactnative.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Tauri",
    image: "tauri.png",
    width: 70,
    height: 70,
  },
  {
    skill_name: "Docker",
    image: "docker.png",
    width: 70,
    height: 70,
  },

  {
    skill_name: "Figma",
    image: "figma.png",
    width: 50,
    height: 50,
  },
] as const;

export const OTHER_SKILL = [
  {
    skill_name: "Go",
    image: "go.png",
    width: 60,
    height: 60,
  },
] as const;

type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Advance Portfolio Management System",
    description: "Developed an end-to-end semantic search engine that transforms unstructured financial data into investment-grade intelligence for the Russell 1000. Architected a self-healing ETL pipeline using MongoDB and LLM-powered Map-Reduce summarization to identify thematic investment baskets with a Mean Reciprocal Rank (MRR@10) of 0.4347.",
    tags: ["Python", "LLMs", "Vector Databases", "MongoDB", "Semantic Search", "ETL Pipelines", "Quantitative Finance", "Financial NLP"],
    image: "/projects/Advance-Portfolio-Int.png",
    link: "https://github.com/smeetnalawde/Advance-Portfolio-Intelligence-System"
  },
  {
    title: "Quantitative Stock Forecasting System",
    description: "Architected a multi-modal predictive system to forecast 5-day returns and generate trade signals for high-cap tickers (AAPL, TSLA, NVDA). Built a sophisticated ETL pipeline in PostgreSQL integrating technical indicators, GNews sentiment analysis, and FRED macro-economic data, utilizing XGBoost and LSTM models to optimize risk-adjusted alpha[cite: 34, 36].",
    tags: ["Python", "PostgreSQL", "XGBoost", "Time Series", "Tableau"],
    image: "/projects/jakub-zerdzicki-lnuOh9vs8v0-unsplash.jpg",
    link: "https://github.com/smeetnalawde/Quantitative-Stock-Forecasting-System"
},
  {
    title: "ETF Recommender System",
    description: "Developed a data-driven recommender system that identifies structurally similar ETFs using weight-adjusted Cosine and Jaccard similarity metrics. Engineered a robust MongoDB-backed pipeline to ingest and clean nested portfolio holdings data, enabling investors to discover alternative funds with high exposure overlap and validated allocation patterns.",
    tags: ["Python", "MongoDB", "Data Engineering", "Scipy", "Pandas"],
    image: "/projects/luke-chesser-JKUTrJ4vK00-unsplash.jpg",
    link: "https://github.com/smeetnalawade/ETF-Recommender-System"
},
 {
    title: "Financial Stress & Default Risk Predictor",
    description: "Built an innovative risk modeling pipeline combining satellite imagery (Sentinel-2) and ESG sentiment analysis to predict corporate default probabilities. Engineered a multi-modal system using XGBoost and Computer Vision to correlate industrial activity patterns and labor disputes with financial liquidity, delivering real-time risk scores via a Power BI dashboard.",
    tags: ["Computer Vision", "XGBoost", "Alternative Data", "NLP", "Power BI"],
    image: "/projects/lonely-blue-n37BD6BFbRQ-unsplash.jpg",
    link: "https://github.com/smeetnalawade/Financial-Stress-Default-Risk-Predictor-Using-Satellite-and-ESG-Images"
},
 {
    title: "Predictive Analytics for Emergency Response Optimization",
    description: "Developed a predictive framework using the 911 NYPD dataset to optimize emergency resource allocation by forecasting high-resolution demand patterns. Leveraged SQL to query 5M+ records and built statistical models to detect spatiotemporal anomalies, successfully improving potential response times by 15% through data-driven patrol strategies.",
    tags: ["Python", "SQL", "Predictive Modeling", "Time Series", "Geospatial Analysis"],
    image: "/projects/campbell-jensen-b6hJHLGpPiI-unsplash.jpg",
    link: "https://github.com/smeetnalawade/Resource-Allocation-Optimization-and-Predictive-Analytics-for-Crime-and-Accidents-based-on-911-NYPD-"
}
] as const;

export const FOOTER_DATA = [
  {
    title: "Connect",
    data: [
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/smeetnalawade/",
      },
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/smeetnalawde",
      },
      {
        name: "Schedule Meeting",
        icon: FaCalendarAlt,
        link: "https://calendly.com/smeetdn14",
      }
    ],
  },
  {
    title: "Navigation",
    data: [
      {
        name: "About Me",
        icon: null,
        link: "/#about-me",
      },
      {
        name: "Skills",
        icon: null,
        link: "/#skills",
      },
      {
        name: "Projects",
        icon: null,
        link: "/#projects",
      },
    ],
  },
  {
    title: "Contact",
    data: [
      {
        name: "Email Me",
        icon: null,
        link: "mailto:smeetdn14@gmail.com",
      },
      {
        name: "Phone",
        icon: null,
        link: "tel:201-640-7196",
      },
      {
        name: "View Resume",
        icon: null,
        link: "/resume",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About me",
    link: "/#about-me",
  },
  {
    title: "Skills",
    link: "/#skills",
  },
  {
    title: "AI Assistant",
    link: "/#ai-assistant",
  },
  {
    title: "Projects",
    link: "/#projects",
  },
  {
    title: "Resume",
    link: "/resume",
  },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/smeetnalawde",
};
