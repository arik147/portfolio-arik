export const heroStats = [
  { label: "End-to-end data case studies", value: 7 },
  { label: "Google-backed certifications", value: 3 },
  { label: "Cloud & AI deployments", value: 4 }
];

export const topProjects = [
  {
    id: "diagnese",
    tag: "Healthcare AI",
    title: "Diagnese API",
    summary:
      "Machine learning powered symptom triage delivered through a Flask microservice on Google Cloud Run.",
    bullets: [
      "Implemented logistic and tree-based models with structured evaluation and model comparison tracking.",
      "Containerized infrastructure with Docker, automated CI/CD through Cloud Build, and exposed REST endpoints.",
      "Reduced manual triage time by providing probabilistic diagnoses and next-step guidance."
    ],
    links: [
      { label: "Demo", href: "https://www.youtube.com/watch?v=vmTqlE4pvWY" },
      { label: "Repository", href: "https://github.com/arik147/diagnese-app" }
    ]
  },
  {
    id: "waste-bank",
    tag: "Sustainability Analytics",
    title: "Digital Waste Bank Intelligence",
    summary:
      "Modernized waste bank operations with an integrated data management and insight platform.",
    bullets: [
      "Unified Google Sheets, Apps Script automations, and Looker Studio dashboards into a live decision cockpit.",
      "Created forecasting views for waste inflow, savings, and redemption patterns to guide community programs.",
      "Cut manual reconciliation effort and unlocked monthly sustainability reporting for stakeholders."
    ],
    links: [
      { label: "Live App", href: "https://bit.ly/BankSampahBerkahApp" },
      {
        label: "Dashboard",
        href: "https://lookerstudio.google.com/u/0/reporting/f104b007-8130-4741-978d-7ab351bb1102/page/tdadD"
      }
    ]
  },
  {
    id: "revou",
    tag: "Sales Intelligence",
    title: "RevoU Global Sales Insights",
    summary:
      "Data storytelling for leadership on the levers shaping multi-region revenue performance.",
    bullets: [
      "Modelled 500k transactions to surface high-signal cohorts, product affinities, and seasonal demand shifts.",
      "Produced notebooks, exploratory visuals, and a leadership brief aligning recommendations to KPI levers.",
      "Delivered a roadmap prioritizing inventory optimization and targeted campaigns based on opportunity sizing."
    ],
    links: [{ label: "Repository", href: "https://github.com/arik147/sales-case-study" }]
  }
];

export const supportingProjects = [
  {
    title: "Cyclistic Bike-Share Demand Analytics",
    description:
      "Customer behaviour segmentation across millions of rides to guide pricing experiments and retention tactics.",
    link: { label: "Project notes", href: "https://github.com/arik147/cyclistic-bike-share-analysis" }
  },
  {
    title: "Twitter Sentiment Radar",
    description:
      "Natural language processing pipeline monitoring sentiment drivers for product and policy conversations.",
    link: { label: "Repository", href: "https://github.com/arik147/twitter-sentiment-analysis" }
  },
  {
    title: "Customer Segmentation Engine",
    description:
      "RFM-based clustering with PCA visualisation supporting lifecycle marketing playbooks and retention pilots.",
    link: { label: "Repository", href: "https://github.com/arik147/customer-segmentation-retail" }
  },
  {
    title: "SD Ciwaregu Data Platform",
    description:
      "Express.js backend with Cloud Run deployment enabling digital admissions, reporting, and media workflows.",
    link: { label: "Repository", href: "https://github.com/Amzar123/be-sd-ciwaregu" }
  }
];

export const focusAreas = [
  {
    title: "Decision design",
    description: "Framing problem statements, defining success metrics, and aligning stakeholders."
  },
  {
    title: "Model operations",
    description: "Feature engineering, experiment tracking, and cloud-native deployment."
  },
  {
    title: "Insight storytelling",
    description: "Dashboards, data narratives, and executive-ready documentation."
  }
];

export const experienceTimeline = [
  {
    period: "2024",
    role: "Data Entry Operator",
    organisation: "Ministry of Energy and Mineral Resources (ESDM)",
    description:
      "Orchestrated nationwide beneficiary validation for the Electric Cooking Appliance initiative (AML), integrating datasets from PT Pos Indonesia and PT PLN with rigorous data quality controls.",
    achievements: [
      "Designed verification scripts that reduced duplicate records during reconciliation.",
      "Partnered with policy teams to surface actionable anomalies and support distribution planning."
    ]
  },
  {
    period: "2023",
    role: "Cloud Computing Cohort",
    organisation: "Bangkit Academy",
    description:
      "Completed the Google-led specialisation covering backend development, DevOps, and GCP services with a capstone in applied machine learning.",
    achievements: [
      "Delivered the Diagnese capstone, validating ML pipelines, experimentation, and production delivery.",
      "Trained in Site Reliability Engineering concepts, CI/CD, and cloud architecture fundamentals."
    ]
  },
  {
    period: "2022 – Present",
    role: "Independent Data Analytics Practitioner",
    organisation: "Freelance",
    description:
      "Consulting with communities and startups to operationalise data assets, drive experimentation, and scale impact reporting.",
    achievements: [
      "Designed analytics accelerators for sustainability-focused collectives and school networks.",
      "Facilitated workshops that upskill non-technical partners in data literacy and metric stewardship."
    ]
  }
];

export const skillGroups = [
  {
    title: "Analytics Engineering",
    items: [
      "SQL (BigQuery, PostgreSQL)",
      "Data modelling, dbt-style modular pipelines",
      "Airflow, Cloud Functions, Apps Script automation"
    ]
  },
  {
    title: "Machine Learning",
    items: [
      "Python (pandas, scikit-learn, TensorFlow basics)",
      "Experiment tracking, feature engineering, evaluation",
      "Model deployment with Docker and Cloud Run"
    ]
  },
  {
    title: "Business Intelligence",
    items: [
      "Looker Studio, Power BI, Google Sheets automation",
      "Metric layer documentation and storytelling decks",
      "Dashboard UX and stakeholder onboarding"
    ]
  },
  {
    title: "Collaboration",
    items: [
      "Agile delivery rituals and cross-functional facilitation",
      "Technical documentation, runbooks, data contracts",
      "Mentoring peers on cloud and analytics foundations"
    ]
  }
];

export const certifications = [
  {
    title: "Google Data Analytics Professional Certificate",
    description:
      "Comprehensive coverage of data preparation, visualisation, R programming, and stakeholder communication.",
    href: "https://www.coursera.org/account/accomplishments/certificate/DXKKM1DEKA0T"
  },
  {
    title: "Google Associate Cloud Engineer",
    description:
      "Validated skills in deploying, managing, and securing workloads on Google Cloud Platform.",
    href: "https://google.accredible.com/4ae6ffc6-958a-4f0d-8a01-4533543b2de8"
  },
  {
    title: "Google IT Support Professional Certificate",
    description:
      "Foundational training in infrastructure, networking, and automation that informs resilient data operations.",
    href: "https://www.coursera.org/account/accomplishments/specialization/certificate/ZKT3EPBHUC6L"
  }
];
