/* Core profile, focus pillars, current technologies, certifications & education */
window.PORTFOLIO_DATA = {
  email: "abhishek.itpro@gmail.com",
  name: "Abhishek Sharma",

  pillars: [
    {
      index: "01 · AI",
      isAi: true,
      title: "Agentic AI & Copilot Studio",
      text: "Building modern AI-assisted workflows and engineering productivity using Agentic AI patterns, Copilot Studio, GitHub Copilot, and ChatGPT."
    },
    {
      index: "02 · CLOUD",
      title: "Azure & Microsoft Fabric",
      text: "Architecting scalable, event-driven analytical solutions across Microsoft Fabric, Azure Synapse, Databricks, Azure Data Factory, Azure SQL, and ADLS."
    },
    {
      index: "03 · DATA",
      title: "Data Warehousing & Modeling",
      text: "Strong foundations in Cloud Data Warehousing, Kimball dimensional modeling, Delta Lake architecture, relational databases, and Business Intelligence."
    },
    {
      index: "04 · DELIVERY",
      title: "CI/CD, ETL & Stakeholder SPOC",
      text: "Delivering automated Azure CI/CD pipelines, data cleansing/loading ETL workflows, and liaising seamlessly across global business, dev, and QA teams."
    }
  ],

  spotlights: [
    {
      kicker: "Agentic AI & Copilots",
      variant: "is-ai",
      title: "Copilot Studio · GitHub Copilot · ChatGPT",
      text: "Accelerating data engineering, legacy consolidation, and intelligent enterprise workflows with modern AI tooling."
    },
    {
      kicker: "Unified Cloud Analytics",
      variant: "is-azure",
      title: "Microsoft Fabric & Azure Synapse",
      text: "Modern SaaS analytics and enterprise cloud warehousing unifying pipelines, engineering, and Power BI reporting."
    },
    {
      kicker: "Lakehouse & Big Data",
      variant: "is-azure",
      title: "Databricks · PySpark · Delta Lake · ADLS",
      text: "Scalable, reliable, event-driven data processing and lakehouse storage patterns on Microsoft Azure."
    },
    {
      kicker: "Automation & BI",
      variant: "",
      title: "Azure Data Factory · Git CI/CD · Power BI",
      text: "Repeatable Azure CI/CD pipelines consolidating legacy repositories into trusted analytical reporting."
    }
  ],

  skillCategories: [
    { id: "all", label: "All Technologies" },
    { id: "ai", label: "AI & Agentic Tools" },
    { id: "cloud", label: "Cloud & Lakehouse" },
    { id: "analytics", label: "Analytics & BI" },
    { id: "languages", label: "Languages" },
    { id: "databases", label: "Databases & Modeling" },
    { id: "engineering", label: "DevOps & ETL" }
  ],

  skills: [
    // AI & Agentic Tools
    {
      name: "Agentic AI",
      cat: "ai",
      catLabel: "AI & Agentic Tools",
      current: true,
      short: "AI-driven workflow design and intelligent automation integrated into modern cloud data platforms.",
      detail: "Applied experience in Agentic AI concepts and tooling to complement traditional data engineering—enabling smarter automation, faster analysis, and next-generation enterprise solutions.",
      focus: ["Agentic Workflows", "AI-Assisted Engineering", "Automation"],
      usedIn: ["Current core focus across Cloud Data & AI initiatives"]
    },
    {
      name: "Copilot Studio",
      cat: "ai",
      catLabel: "AI & Agentic Tools",
      current: true,
      short: "Microsoft's low-code platform for building custom AI copilots and conversational agents.",
      detail: "Used in current Accenture engagement alongside Microsoft Fabric and Azure services to explore and build guided AI assistant and agentic capabilities for enterprise teams.",
      focus: ["Custom Copilots", "Microsoft Ecosystem", "Low-Code AI"],
      usedIn: ["Module 01 · Accenture (Data Architecture Specialist)"]
    },
    {
      name: "GitHub Copilot",
      cat: "ai",
      catLabel: "AI & Agentic Tools",
      current: true,
      short: "AI pair programmer accelerating SQL, Python, PySpark, and pipeline development workflows.",
      detail: "Part of daily modern engineering workflow for rapid code generation, refactoring, debugging, and documentation across cloud data engineering projects.",
      focus: ["Code Acceleration", "SQL & PySpark Productivity", "Developer Workflow"],
      usedIn: ["Current daily engineering toolchain"]
    },
    {
      name: "ChatGPT",
      cat: "ai",
      catLabel: "AI & Agentic Tools",
      current: true,
      short: "Generative AI assistant for architecture exploration, query optimization, and technical design.",
      detail: "Leveraged for problem solving, prototyping analytical logic, drafting technical documentation, and speeding up stakeholder communication.",
      focus: ["Problem Solving", "Architecture Ideation", "Documentation"],
      usedIn: ["Current daily AI productivity toolchain"]
    },

    // Cloud & Lakehouse
    {
      name: "Microsoft Fabric",
      cat: "cloud",
      catLabel: "Cloud & Lakehouse",
      current: true,
      short: "Microsoft's unified, end-to-end cloud analytics and lakehouse platform.",
      detail: "Working with Microsoft Fabric in current Data Architecture Specialist role at Accenture to modernize analytical workloads, consolidate legacy systems, and integrate seamlessly with Power BI and Azure.",
      focus: ["Unified Analytics", "OneLake & Lakehouse", "Modern BI Integration"],
      usedIn: ["Module 01 · Accenture (Data Architecture Specialist)"]
    },
    {
      name: "Databricks",
      cat: "cloud",
      catLabel: "Cloud & Lakehouse",
      current: true,
      short: "Distributed Apache Spark and lakehouse engineering platform on Azure.",
      detail: "Used to build scalable PySpark ETL jobs, transformations, and lakehouse processing pipelines across European telecommunications and international P&C insurance clients.",
      focus: ["PySpark Processing", "Lakehouse Engineering", "ETL Transformations"],
      usedIn: [
        "Module 01 · Accenture (Data Architecture Specialist)",
        "Module 02 · DXC Technology (Professional II Business Analyst)"
      ]
    },
    {
      name: "Delta Lake",
      cat: "cloud",
      catLabel: "Cloud & Lakehouse",
      current: true,
      short: "Open storage layer bringing ACID reliability and scalable analytics to data lakes.",
      detail: "Strong knowledge and hands-on foundation in Delta Lake principles for reliable, event-driven cloud data warehousing and lakehouse analytical layers.",
      focus: ["ACID Reliability", "Lakehouse Layers", "Scalable Analytics"],
      usedIn: ["Core cloud architecture & modern Azure lakehouse solutions"]
    },
    {
      name: "Azure Synapse",
      cat: "cloud",
      catLabel: "Cloud & Lakehouse",
      current: true,
      short: "Enterprise analytics service uniting SQL data warehousing and big data processing.",
      detail: "Used as a core Microsoft Azure cloud warehousing and analytics platform supporting large-scale enterprise consolidation and reporting.",
      focus: ["Cloud Data Warehousing", "Analytical Queries", "Enterprise Integration"],
      usedIn: ["Module 01 · Accenture (Data Architecture Specialist)"]
    },
    {
      name: "Azure Data Factory",
      cat: "cloud",
      catLabel: "Cloud & Lakehouse",
      current: true,
      short: "Cloud-native ETL and data integration service for orchestrating enterprise pipelines.",
      detail: "Extensive production use building, orchestrating, and maintaining automated ingestion and ETL pipelines across Azure SQL, ADLS, Databricks, Synapse, and Power BI reporting workflows.",
      focus: ["Pipeline Orchestration", "Cloud ETL", "CI/CD Integration"],
      usedIn: [
        "Module 01 · Accenture",
        "Module 02 · DXC Technology",
        "Module 03 · Teleperformance"
      ]
    },
    {
      name: "ADLS",
      cat: "cloud",
      catLabel: "Cloud & Lakehouse",
      current: true,
      short: "Azure Data Lake Storage for scalable, hierarchical raw-to-curated cloud data zones.",
      detail: "Backbone cloud storage layer for staging, cleansing, and organizing multi-source enterprise data feeding Databricks, Synapse, and downstream reporting.",
      focus: ["Data Lake Storage", "Hierarchical Namespaces", "Cloud Staging"],
      usedIn: [
        "Module 01 · Accenture (Data Architecture Specialist)",
        "Module 02 · DXC Technology (Professional II Business Analyst)"
      ]
    },
    {
      name: "Azure SQL",
      cat: "cloud",
      catLabel: "Cloud & Lakehouse",
      current: true,
      short: "Managed cloud relational database service powering analytical repositories and MIS.",
      detail: "Deep hands-on experience designing, maintaining, and querying Azure SQL databases and cloud data warehouse schemas for frontend applications and business reporting.",
      focus: ["Managed Cloud DB", "DW Schemas", "T-SQL Optimization"],
      usedIn: [
        "Module 01 · Accenture",
        "Module 02 · DXC Technology",
        "Module 03 · Teleperformance"
      ]
    },

    // Analytics & BI
    {
      name: "Power BI",
      cat: "analytics",
      catLabel: "Analytics & BI",
      current: true,
      short: "Interactive business intelligence dashboards and strategic MIS reporting.",
      detail: "Built data backbones, T-SQL scripts, and MIS reporting pipelines powering Azure Power BI dashboards for multiple business lines and management decision making.",
      focus: ["MIS Dashboards", "Semantic Modeling", "M / Power Query"],
      usedIn: ["Module 03 · Teleperformance (Senior SQL Analyst)", "Ongoing BI reporting expertise"]
    },
    {
      name: "MS Excel",
      cat: "analytics",
      catLabel: "Analytics & BI",
      current: false,
      short: "Ad-hoc analysis, reconciliation, validation, and stakeholder MIS reporting.",
      detail: "Used extensively across analytics and MIS engagements for data checks, rule validation, reconciliation, and executive-ready reporting outputs.",
      focus: ["Data Reconciliation", "MIS Analysis", "Stakeholder Reporting"],
      usedIn: [
        "Module 03 · Teleperformance",
        "Module 04 · Incubit GBS (AMEX)"
      ]
    },
    {
      name: "SAS Enterprise Guide",
      cat: "analytics",
      catLabel: "Analytics & BI",
      current: false,
      short: "Relational analytics and rule-driven data filtering for financial services.",
      detail: "Used at Incubit GBS supporting multiple American Express projects involving relational analytics and defined business-rule processing.",
      focus: ["Business Rules", "Data Filtering", "Financial Analytics"],
      usedIn: ["Module 04 · Incubit GBS (Client: American Express)"]
    },

    // Languages
    {
      name: "SQL",
      cat: "languages",
      catLabel: "Languages",
      current: true,
      short: "Expert-level querying, T-SQL scripting, relational analytics, and DW transformations.",
      detail: "Core language across 14.5 years—covering complex analytical queries, data cleansing, loading, T-SQL procedures, business rule processing, and warehouse performance.",
      focus: ["T-SQL", "Complex Joins & CTEs", "Data Cleansing & ETL"],
      usedIn: ["Module 01 through Module 05 (All experience modules)"]
    },
    {
      name: "Python",
      cat: "languages",
      catLabel: "Languages",
      current: true,
      short: "Scripting, data transformation, automation, and modern cloud AI development.",
      detail: "Used alongside PySpark and Azure cloud services for flexible data engineering, automation, and analytical development workflows.",
      focus: ["Data Engineering", "Automation", "Analytical Scripts"],
      usedIn: ["Current cloud data & AI development stack"]
    },
    {
      name: "PySpark",
      cat: "languages",
      catLabel: "Languages",
      current: true,
      short: "Distributed Python API for big data processing on Databricks and cloud platforms.",
      detail: "Key skill for scalable lakehouse transformations, parallel data cleansing, and high-volume ETL pipelines on Azure Databricks.",
      focus: ["Distributed ETL", "DataFrame API", "Scalable Transforms"],
      usedIn: ["Cloud Data & Lakehouse development stack"]
    },
    {
      name: "M",
      cat: "languages",
      catLabel: "Languages",
      current: true,
      short: "Power Query formula language for shaping and preparing data in Power BI & Fabric.",
      detail: "Supports modern self-service and enterprise ETL transformations across Microsoft Power BI and Microsoft Fabric dataflows.",
      focus: ["Power Query", "Data Shaping", "Fabric / Power BI"],
      usedIn: ["Data Analytics & BI competency"]
    },
    {
      name: "XML",
      cat: "languages",
      catLabel: "Languages",
      current: false,
      short: "Structured data exchange and rule-based enterprise payload processing.",
      detail: "Applied in relational analytics and structured business-rule workflows, particularly during American Express engagements.",
      focus: ["Structured Payloads", "Data Exchange", "Parsing"],
      usedIn: ["Module 04 · Incubit GBS (Client: American Express)"]
    },

    // Databases & Modeling
    {
      name: "SQL Server",
      cat: "databases",
      catLabel: "Databases & Modeling",
      current: true,
      short: "Enterprise relational database engine for transactional and warehouse workloads.",
      detail: "Long-standing production mastery spanning legacy system consolidation, enterprise reporting, DW design, and relational analytics.",
      focus: ["Relational DB", "Stored Procedures", "Legacy Consolidation"],
      usedIn: [
        "Module 01 · Accenture",
        "Module 02 · DXC Technology",
        "Module 03 · Teleperformance",
        "Module 04 · Incubit GBS (AMEX)"
      ]
    },
    {
      name: "Kimball Modeling",
      cat: "databases",
      catLabel: "Databases & Modeling",
      current: true,
      short: "Dimensional data modeling (facts, dimensions, star schemas) for cloud warehouses.",
      detail: "Excellent knowledge and experience applying Kimball dimensional modeling principles to build intuitive, high-performing BI and analytical repositories.",
      focus: ["Star Schemas", "Facts & Dimensions", "Analytical Warehousing"],
      usedIn: ["Cloud Data Warehousing & BI architecture"]
    },
    {
      name: "Oracle",
      cat: "databases",
      catLabel: "Databases & Modeling",
      current: false,
      short: "Enterprise relational database foundations including Oracle 8i implementations.",
      detail: "Applied early in career at Mercer India Pvt. Ltd. supporting HR data import setups for Benefit Workstation (BW).",
      focus: ["Relational Foundations", "HR Data Imports", "Enterprise Systems"],
      usedIn: ["Module 05 · Mercer India Pvt. Ltd."]
    },

    // DevOps & Engineering
    {
      name: "Git & Azure CI/CD",
      cat: "engineering",
      catLabel: "DevOps & ETL",
      current: true,
      short: "Version control and automated CI/CD pipelines for reliable cloud data deployments.",
      detail: "Developing and maintaining Azure CI/CD pipelines and Git-managed repositories to promote data engineering pipelines cleanly across environments.",
      focus: ["Version Control", "CI Pipelines", "Automated Deployment"],
      usedIn: [
        "Module 01 · Accenture (Data Architecture Specialist)",
        "Module 02 · DXC Technology (Professional II Business Analyst)"
      ]
    },
    {
      name: "Event-Driven Architecture",
      cat: "engineering",
      catLabel: "DevOps & ETL",
      current: true,
      short: "Scalable, reliable cloud analytical architectures reacting cleanly to data events.",
      detail: "Core architectural experience designing dependable, event-driven data ingestion and analytical solutions across modern cloud platforms.",
      focus: ["Scalability", "Reliability", "Cloud Architecture"],
      usedIn: ["Cloud architecture & modern Azure delivery"]
    },
    {
      name: "ETL & Data Cleansing",
      cat: "engineering",
      catLabel: "DevOps & ETL",
      current: true,
      short: "End-to-end extraction, cleansing, transformation, and loading into unified repositories.",
      detail: "14.5-year foundation ensuring trusted, cleansed, rule-compliant datasets are delivered on schedule for frontend apps and strategic reporting.",
      focus: ["Data Quality", "Business Rules", "Unified Repositories"],
      usedIn: ["All 5 experience modules"]
    }
  ],

  certifications: [
    {
      issuer: "Microsoft Certified",
      title: "AZ-900: Azure Fundamentals",
      desc: "Validates foundational knowledge of Microsoft Azure cloud concepts, core Azure services, security, privacy, compliance, trust, and pricing/support.",
      status: "Active Credential · Fundamentals"
    }
  ],

  education: [
    {
      degree: "M.Sc (IT)",
      school: "Amplify Mindware Dept. of IT & Management, Bharti Vidyapeeth University (BVP – Pune)",
      year: "2010"
    },
    {
      degree: "B.Sc Hons. (Computer Science)",
      school: "Guru Gobind Singh College of Commerce, Delhi University",
      year: "2008"
    },
    {
      degree: "Higher Secondary",
      school: "New State Academy Sr. Sec. School, CBSE (Delhi)",
      year: "2004"
    }
  ]
};
