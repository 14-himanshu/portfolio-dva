export const projects = [
  {
    title: "Amazon Prime Dashboard",
    description:
      "A Tableau case study that explores content mix, title types, genre concentration, ratings, and release trends to show how streaming catalogs are shaped.",
    problemStatement:
      "Amazon Prime needed a clear view of catalog composition so decision-makers could understand what content dominates the platform and where programming is concentrated.",
    toolsUsed: ["Tableau", "Excel", "Data Cleaning", "Dashboarding", "EDA"],
    keyFeatures: [
      "Cleaned and structured the catalog dataset for analysis-ready fields.",
      "Built interactive views for country, genre, title type, rating, and release-year patterns.",
      "Designed a dashboard that lets users scan content distribution at a glance.",
    ],
    keyInsights: [
      "Drama-led categories dominate the catalog, with a strong concentration in drama, comedy-drama, and suspense content.",
      "TV Shows and Movies follow distinct release patterns, making format split an important lens for content strategy.",
      "The dashboard makes catalog imbalances easy to spot without manual filtering through rows of raw data.",
    ],
    businessImpact:
      "Helps teams identify content gaps, compare catalog balance across dimensions, and support programming decisions with a clearer evidence base.",
    projectLinks: {
      tableau:
        "https://public.tableau.com/app/profile/himanshu.pandey7351/viz/AmazonPrimeDashboard_17774819483490/Dashboard1?publish=yes",
      github: "https://github.com/14-himanshu/AmazonPrime-dashboard",
    },
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2340&auto=format&fit=crop",
    tags: ["Tableau", "Data Visualization", "Storytelling"],
  },
  {
    title: "Credit Card Complaints Dashboard",
    description:
      "A complaint-monitoring dashboard that tracks issue volume, response trends, submission channels, and state-level patterns to highlight service pressure points.",
    problemStatement:
      "The challenge was to turn complaint records into a simple operational view that shows where issues are rising, how they are being handled, and which areas need attention first.",
    toolsUsed: [
      "Tableau",
      "Excel",
      "Data Cleaning",
      "Reporting",
      "KPI Tracking",
    ],
    keyFeatures: [
      "Standardized complaint data for year, company, state, issue type, and response analysis.",
      "Created interactive filters for year, company, state, and submission channel.",
      "Built KPI-style views for complaints, response status, and weekly trend monitoring.",
    ],
    keyInsights: [
      "The dashboard quickly surfaces complaint spikes by time period, company, and geography.",
      "Top issue categories and response patterns reveal where customer friction is most concentrated.",
      "State and channel filters make it easier to compare operational pressure across regions and submission methods.",
    ],
    businessImpact:
      "Supports faster issue triage, better customer-service prioritization, and clearer reporting for operational teams managing complaint volume.",
    projectLinks: {
      tableau:
        "https://public.tableau.com/app/profile/himanshu.pandey7351/viz/CreditCardComplaintsAnalysis_17774825002720/MainDashboard?publish=yes",
      github: "https://github.com/14-himanshu/cc_complaint-dashboard",
    },
    image:
      "https://images.unsplash.com/photo-1611974714024-4607a55d4058?q=80&w=2340&auto=format&fit=crop",
    tags: ["Tableau", "KPI Tracking", "Insights"],
  },
];

export const experience = [
  {
    company: "Data Visualization Projects",
    role: "Dashboard Builder",
    duration: "2024 - Present",
    description:
      "Built portfolio dashboards in Tableau with a focus on data cleaning, KPI design, interactive filtering, and clear business storytelling.",
  },
  {
    company: "Independent Analysis",
    role: "Data Analyst",
    duration: "2023 - Present",
    description:
      "Translated raw datasets into concise visual narratives, identifying patterns that support reporting, comparison, and decision-making.",
  },
];

export const skills = [
  "Excel",
  "Tableau",
  "Power BI",
  "Python",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "SQL",
  "EDA",
  "Data Cleaning",
  "KPI Reporting",
  "Data Storytelling",
];
