module.exports = {
  name: 'Giulio Silvestri',
  title: 'Data Engineer',
  facts: {
    'Residence': 'Fisciano, Italy',
    'Email': '<a href="mailto:giulio.silve92@gmail.com"><i class="fa fa-envelope fact-icon"></i>giulio.silve92@gmail.com</a>',
    'LinkedIn': '<a href="https://www.linkedin.com/in/giulio-silvestri/"><i class="fab fa-linkedin fact-icon"></i>giulio-silvestri</a>',
    'GitHub': '<a href="https://github.com/GSilvestri92"><i class="fab fa-github fact-icon"></i>GSilvestri92</a>',
  },
  synopsis: `
Data engineer and tech lead who works across the whole life of data: refining requirements with the business, modelling, building pipelines and data products, and preparing features for machine learning models. Hands-on with Databricks, AWS and Google Cloud, with data analysis skills and a Master's degree in Artificial Intelligence and Data Engineering. I use LLMs and coding agents every day in my work.
`,
  positions: [
    {
      title: 'Big Data Engineer',
      company: 'Agile Lab',
      period: '07/2025 – Current',
      skills: ['Databricks', 'dbt', 'Trino', 'NiFi', 'Stackable', 'AWS', 'Kedro', 'Polars', 'Iceberg', 'Python', 'SQL'],
      contents: `
* **Data products on Databricks (current):** I lead a team of 7 as data tech lead, build consumer-aligned data products and feature tables for machine learning models, and work directly with business stakeholders on the data domain to refine requirements.
* **Dashboard data layer on Stackable:** built the data foundation for a dashboard with dbt and Trino, on data ingested through NiFi.
* **Forecasting and optimization on AWS:** industrialized and brought to production a Step Functions workflow that runs forecasting and optimization models with Kedro, Polars and Iceberg.
`
    },
    {
      title: 'Advanced Data Engineer',
      company: 'NTT DATA',
      period: '03/2024 – 07/2025',
      skills: ['GCP', 'BigQuery', 'Airflow', 'Python', 'SQL'],
      contents: `
Processing Tech Lead on a campaign automation project for a large telco and media client.

* Led up to 4 people, defining, assigning, estimating and tracking user stories in Jira.
* Designed and implemented scalable data processing pipelines and the data models behind them.
* Optimized query performance and refactored data models to make them easier to maintain.
* Helped choose new tools and modernize the data architecture.
`
    },
    {
      title: 'Data Engineer',
      company: 'NTT DATA',
      period: '09/2022 – 02/2024',
      skills: ['GCP', 'BigQuery', 'Python', 'SQL', 'Jenkins'],
      contents: `
Supported the Tech Lead on the same campaign automation project.

* From December 2023 and into my next role (about 1.5 years), helped move the campaign systems from a legacy data warehouse, whose field definitions were built on the old CRM, to BigQuery.
* Supported the migration and reconciliation of over 2,000 fields, developed their data model on BigQuery, and helped replace the old CRM's ingestion flows with those of the new CRM.
* Reworked the Python scripts behind Jenkins table deployments to read only the configuration each deploy needs, not whole monolithic files. This nearly eliminated conflicts and regressions and allowed parallel deploys from the same config file.
`
    }
  ],
  education: [
    {
      title: 'Master of Science in Artificial Intelligence and Data Engineering',
      school: 'Università di Pisa',
      period: '09/2019 – 07/2022',
      details: 'Grade: 110/110. Thesis: “A New Algorithm For Multi-Objective Reinforcement Learning”.'
    }
  ],
  certifications: [
    { name: 'DAG Authoring for Apache Airflow 2', issuer: 'Astronomer', date: '05/2025' },
    { name: 'Professional Data Engineer', issuer: 'Google Cloud', date: '03/2024' },
    { name: 'Neo4j Certified Professional', issuer: 'Neo4j', date: '09/2023' },
    { name: 'Associate Cloud Engineer', issuer: 'Google Cloud', date: '06/2023' },
    { name: 'Apache Airflow Fundamentals', issuer: 'Astronomer', date: '01/2023' },
  ],
  skills: {
    'Programming': 'Python, SQL, Java, C, C++',
    'Data platforms': 'Databricks, BigQuery, Trino, Iceberg, Spark, Stackable',
    'Pipelines': 'dbt, Airflow, Kedro, NiFi, Dataflow, Pub/Sub',
    'Cloud': 'AWS, Google Cloud',
    'Python and ML': 'Pandas, Polars, NumPy, TensorFlow, Keras, Poetry',
    'CI/CD': 'GitHub, Jenkins, Docker',
    'Collaboration': 'Jira, Confluence, Collibra',
  },
  languages: {
    'Italian': 'Native',
    'English': 'C1',
  },
};
