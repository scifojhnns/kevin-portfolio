// EDIT THIS FILE to change the site content. Everything on the page comes from here.
// Leave a link's url as "" and it is hidden until you fill it in.

window.PROFILE = {
  name: "Kevin Scifo Johannes Sinaga",
  role: "Data Analyst",
  tagline: "Actuarial Science graduate from ITB, working at AIA Indonesia.",
  about: "I turn customer data into insights that sharpen targeting, improve retention and support better business decisions. I work with Power BI, Databricks, SQL and Python, and build dashboards and apps that business teams use every day.",
  location: "Jakarta, Indonesia",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/kevin-scifo/" },
    { label: "Email", url: "mailto:kevinscifo2021@outlook.com" },
    { label: "GitHub", url: "" }
  ],
  highlights: [
    { value: "1,000+", label: "potential customer complaints avoided" },
    { value: "IDR 50mn+", label: "campaign cost saved" },
    { value: "2", label: "business dashboards delivered" }
  ],
  skills: [
    { group: "Analytics", items: ["Power BI", "Databricks", "SQL", "Python", "Excel"] },
    { group: "Automation and apps", items: ["Power Apps", "Power Automate"] },
    { group: "Methods", items: ["Customer segmentation", "A/B testing", "KPI reporting", "Statistical process control"] },
    { group: "Languages", items: ["Indonesian (native)", "English (professional)"] }
  ]
};

window.EXPERIENCE = [
  {
    company: "AIA Indonesia",
    place: "South Jakarta",
    roles: [
      {
        title: "Customer Data Analyst, Finance",
        period: "April 2026 - Present",
        bullets: []
      },
      {
        title: "Customer Intelligence Intern, Finance",
        period: "January - April 2026",
        bullets: [
          "Analysed repurchase and retention performance across High Net Worth and Mass Affluent customers throughout 2025, identifying key trends and business opportunities.",
          "Ran customer segmentation and persona refinement using demographic and portfolio data to improve targeting.",
          "Provided a governed analytics platform for Protection Consultants, enabling customer-level analysis and product recommendations."
        ]
      },
      {
        title: "Customer Analytics Intern, Marketing",
        period: "August 2025 - January 2026",
        bullets: [
          "Evaluated repurchase campaign performance using pattern analysis and A/B testing, and delivered actionable recommendations.",
          "Found and fixed issues in the customer messaging system, avoiding **more than 1,000 potential customer complaints**.",
          "Designed and delivered 2 business dashboards that track premium reminder campaign results and customer lifecycle progress, cutting **more than IDR 50mn in campaign costs**."
        ]
      }
    ]
  },
  {
    company: "Bank Indonesia",
    place: "Bandung, West Java",
    roles: [
      {
        title: "Economic and Financial Data and Statistics Intern, Economic and Monetary",
        period: "July - August 2023",
        bullets: [
          "Conducted a survey on the condition of companies in West Java.",
          "Summarised economic activity data from 5 districts in West Java as a reference for setting interest rate and inflation targets.",
          "Built statistical process control charts for weekly inflation to monitor price volatility."
        ]
      }
    ]
  }
];

window.PROJECTS = [
  {
    title: "Customer First Program (CFP) Dashboard",
    category: "Dashboard",
    summary: "A 3-page interactive Power BI dashboard that monitors customer KPIs. Python and SQL jobs in Databricks run the data pipelines behind it.",
    tools: ["Power BI", "Databricks", "Python", "SQL"],
    links: [{ label: "Project link", url: "" }]
  },
  {
    title: "Protection Consultant (PC) Assistant App",
    category: "App",
    summary: "An interactive app for Protection Consultants to view customer portfolio information and plan personalised protection. Built on Power Apps, Power Automate and Databricks.",
    tools: ["Power Apps", "Power Automate", "Databricks"],
    links: [{ label: "Project link", url: "" }]
  }
  // ADD-NEW-PROJECTS-ABOVE
];

window.EDUCATION = [
  {
    school: "Institut Teknologi Bandung",
    place: "Bandung, West Java",
    degree: "Bachelor of Actuarial Science, Highly Satisfactory (151 credits)",
    period: "2020 - 2025"
  }
];
