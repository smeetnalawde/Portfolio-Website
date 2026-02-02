export const resumeData = {
  title: "Resume",
  subtitle: "Machine Learning Engineer · Full Stack Data Scientist",
  summary: "Machine Learning Engineer with 2+ years of experience building scalable AI and data systems across distributed IoT pipelines, predictive healthcare analytics, and deep learning–powered automation. Skilled in designing high-throughput ML workflows using Databricks, Spark, Snowflake, Kafka, and multi-cloud deployments (AWS, Azure, GCP). Hands-on expertise with Deep Learning (PyTorch, TensorFlow), LLMs, Computer Vision, Reinforcement Learning, and real-time model serving using Docker/Kubernetes. Proven ability to operationalize end-to-end ML systems, optimize inference latency, and deliver data-driven solutions that improve accuracy, reduce manual workload, and drive measurable business impact.",
  education: [
    {
      degree: "M.S. in Data Science (Mathematics)",
      school: "Stevens Institute of Technology",
      location: "Hoboken, NJ",
      date: "Expected May 2026", // Corrected per source 
      highlights: [
        "Specialization in mathematical foundations for ML and complex data structures.",
      ],
    },
    {
      degree: "B.Tech in Artificial Intelligence and Machine Learning", // Corrected per source [cite: 53]
      school: "D.Y. Patil College of Technology", // Corrected per source [cite: 51]
      location: "Kolhapur, India",
      date: "June 2024", // Corrected per source [cite: 54]
      highlights: [
        "Core focus on AI-driven automation, Computer Vision, and Reinforcement Learning.",
      ],
    },
  ],
  skills: {
    languages: "Python (Pandas, NumPy, SQL Alchemy), SQL (PostgreSQL, MySQL), R, Rust, JavaScript, C++ ",
    tools: "Databricks, Snowflake, Spark, Kafka, Docker, Kubernetes, AWS, Azure, GCP ",
    frameworks: "TensorFlow, PyTorch, scikit-learn, OpenCV, MLflow, Flask, Keras ",
    focusAreas: "LLMs, Computer Vision, Reinforcement Learning, Time Series, Distributed Training ",
  },
  experience: [
    {
      role: "Data & Machine Learning Analyst", // Corrected per source [cite: 18]
      company: "Veloce Tech-Insight",
      location: "Remote/Hybrid",
      date: "August 2023 – July 2024", // Corrected per source [cite: 19]
      bullets: [
        "Engineered high-volume distributed ML pipelines ingesting 1M+ IoT records daily using Databricks and Spark across AWS, Azure, and GCP.",
        "Optimized Computer Vision and RL frameworks (PyTorch, OpenCV), increasing detection accuracy by 30% and stabilizing real-time throughput.",
        "Enhanced auto-retraining workflows using Kafka and MLflow, containerizing inference in Docker/Kubernetes for 100K+ labeled samples.",
      ],
    },
    {
      role: "Data Scientist Intern – Healthcare IT", // Corrected per source [cite: 25]
      company: "Manorama Infosolutions",
      location: "India",
      date: "January 2023 – June 2023",
      bullets: [
        "Analyzed 100K+ hospital and insurance records using SQL and Power BI to uncover billing errors and treatment cost efficiencies.",
        "Integrated ML predictive models (regression, random forest) for appointment scheduling and fraud detection with 82% accuracy.",
        "Deployed ML APIs into a Django backend, reducing data inconsistencies by 25% for clinical teams.",
      ],
    },
  ],
  projects: [
    {
      name: "Advanced Portfolio Intelligence System",
      stack: "Python · MongoDB · LLM · RAG · Financial NLP",
      bullets: [
        "Developed a semantic search engine using LLM-powered Map-Reduce summarization and hybrid vector retrieval to build thematic investment baskets.",
        "Engineered a self-healing ETL pipeline in MongoDB that outperformed market baselines in 12-month backtesting.",
      ],
    },
    
    {
      name: "Quantitative Stock Forecasting System",
      stack: "Python · LSTM · XGBoost · RL · APIs",
      bullets: [
       "Architected an end-to-end ML pipeline integrating 5+ APIs with LSTM and XGBoost models to process millions of financial and sentiment records.",
        "Enhanced forecasting with RL agents and LLM simulations, boosting model adaptability by 20% across 500+ market scenarios.",
        "Developed financial forecasting MVPs achieving 15–18% improvements in forecast accuracy.",
      ],
    },
    {
      name: "Brain Tumor Segmentation (BraTS2020)",
      stack: "PyTorch · 3D U-Net · Medical Imaging · Preprocessing",
      bullets: [
        "Built a 3D U-Net pipeline on 1TB+ MRI data with specialized preprocessing and augmentation for multi-modal tumor segmentation.",
      ],
    },
    {
      name: "Emergency Response Optimization",
      stack: "SQL · Python · Predictive Analytics · Risk Management",
      bullets: [
        "Queried 5M+ records with SQL to model risk-management and incident response resource reallocation.",
        "Optimized deployment strategies to improve emergency response times by 15%.",
      ],
    },
    {
      name: "Computer Vision for Smart Agriculture", 
      stack: "TensorFlow · OpenCV · AWS EC2 · Docker",
      bullets: [
        "Implemented a CNN image classification pipeline to grade 320k+ labeled images with 95.2% accuracy.",
        "Deployed a Flask REST API on AWS EC2 to automate real-time fruit grading, reducing interference latency by 40%.",
      ],
    },
  ],
};