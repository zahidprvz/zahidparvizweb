import resumePdf from '../assets/zahid-parviz-resume.pdf';

// All portfolio content lives here. Every claim on the site comes from this file,
// so keep it factual: no client names, no unverified numbers.
// To add a case study: add an object to caseStudies. To add a repo: add to codeSamples.

export const profile = {
  name: 'Zahid Parviz',
  title: 'Senior Software Engineer, Dynamics 365 CE & Power Platform',
  shortTitle: 'Senior Software Engineer · Dynamics 365 CE & Power Platform',
  tagline:
    'I design and build Dynamics 365 CE, Power Platform and Azure solutions for US and UK organisations, from requirements and data model through plugins, integrations and controlled release.',
  email: 'pervaizzahid55@gmail.com',
  phone: '+92 346 676 2841',
  location: 'Lahore, Pakistan',
  linkedin: 'https://www.linkedin.com/in/zahidprvz',
  github: 'https://github.com/zahidprvz',
  // Set to an imported PDF once the updated resume is ready (see Header, Home, Footer).
  resume: resumePdf,
};

// Active Microsoft certifications, newest first. Verify links on the Microsoft Learn transcript.
export const certifications = [
  {
    name: 'Microsoft Certified: Agentic AI Business Solutions Architect Expert',
    short: 'Agentic AI Business Solutions Architect Expert (AB-100)',
    earned: 'December 2026',
    url: 'https://learn.microsoft.com/api/credentials/share/en-gb/zahidprvz/14294B8599FE9CF2?sharingId=1322E6162E3C13C5',
  },
  {
    name: 'Microsoft Certified: Power Platform Developer Associate',
    short: 'Power Platform Developer Associate (AB-400)',
    earned: 'November 2026',
    url: 'https://learn.microsoft.com/api/credentials/share/en-gb/zahidprvz/BE3B623FB721CD9D?sharingId=1322E6162E3C13C5',
  },
  {
    name: 'Microsoft Certified: Power Platform Functional Consultant Associate',
    short: 'Power Platform Functional Consultant Associate (PL-200)',
    earned: 'May 2025',
    url: 'https://learn.microsoft.com/api/credentials/share/en-gb/zahidprvz/9CC4956248C09FC5?sharingId=1322E6162E3C13C5',
  },
];

export const metrics = [
  { value: '12+ yrs', label: 'of audit history migrated from Salesforce to Dynamics 365 for a UK client' },
  { value: '3', label: 'active Microsoft certifications, including an Expert-level architect credential' },
  { value: '2', label: 'production go-lives delivered as the primary technical consultant' },
  { value: '20,000', label: 'invoices a month parsed automatically across 7 vendor formats' },
];

// Tasteful gradient covers so nothing depends on an image host.
const gradients = {
  azure: 'from-sky-600 via-blue-700 to-slate-900',
  migrate: 'from-amber-500 via-orange-600 to-slate-900',
  integrate: 'from-emerald-600 via-teal-700 to-slate-900',
  sync: 'from-indigo-600 via-violet-700 to-slate-900',
  automate: 'from-rose-600 via-red-700 to-slate-900',
};

export const caseStudies = [
  {
    slug: 'workday-to-dynamics-365-workforce-sync',
    title: 'Workday to Dynamics 365 Workforce Sync',
    sector: 'Global Nonprofit',
    headline: 'An Azure Function that brings new Workday hires into Dynamics 365',
    gradient: gradients.sync,
    tags: ['Azure Functions', 'C#', 'Dataverse', 'Workday'],
    summary:
      'Built from scratch an Azure Function that picks up people hired in Workday and creates or updates their records in the organisation\u2019s Dynamics 365 system.',
    sections: {
      context:
        'A global nonprofit manages its staff and field personnel in Workday, while the operational work around those people runs in Dynamics 365 CE.',
      problem:
        'New hires had to exist in Dynamics 365 before teams could work with them, and the two systems had no automated link between them.',
      approach:
        'I designed and built a C# Azure Function that reads newly hired people from Workday, maps them to the Dynamics 365 data model, and creates or updates the matching Dataverse records. When a person has no matching contact and cannot be created under the agreed criteria, the function emails the relevant business stakeholder with the details so the gap is visible instead of silently skipped.',
      result:
        'Hiring in Workday now flows into Dynamics 365 without a manual hand-off, and the exceptions reach a named owner.',
      technical: [
              "Written in C# as an Azure Function, so the integration runs on its own schedule outside Dynamics 365 and does not add load to user transactions.",
              "Each Workday person is matched against existing Dataverse records first, then created or updated, rather than inserted blindly.",
              "Workday fields are mapped to the Dynamics 365 data model in one place, so a change on either side is a change to the mapping, not to the whole function.",
              "Records that fail the agreed creation criteria are not dropped: the function emails the responsible business stakeholder with the details."
      ],
      stack: ['Azure Functions', 'C# / .NET', 'Dataverse Web API', 'Workday', 'Dynamics 365 CE'],
    },
  },
  {
    slug: 'vendor-invoice-automation',
    title: 'Vendor Invoice Automation Without Per-Page AI Costs',
    sector: 'US Logistics',
    headline: 'Around 20,000 invoices a month from 7 vendors, parsed in production',
    gradient: gradients.automate,
    tags: ['Power Automate', 'Office Scripts', 'Dataverse'],
    summary:
      'Designed an email-triggered invoice intake that parses each vendor\u2019s format with its own Office Script, chosen over AI document processing to avoid per-page costs.',
    sections: {
      context:
        'A US logistics organisation receives around 20,000 invoices a month by email from seven vendors, each with its own layout, and needed them captured in its business application.',
      problem:
        'Manual entry was slow, and AI document processing priced per page would have added a running cost on every invoice.',
      approach:
        'I built an email-triggered Power Automate flow that routes each invoice to a vendor-specific Office Script, which extracts the fields into a consistent structure for the system of record. I delivered the go-live as the primary technical consultant.',
      result:
        'Around 20,000 invoices a month from 7 vendors are parsed automatically in production, with no per-page AI charge.',
      technical: [
              "One email-triggered Power Automate flow receives every invoice and routes it by vendor.",
              "Each of the 7 vendor layouts has its own Office Script, so a vendor changing its format means editing one script, not the flow.",
              "Every script returns the same field structure, so everything after parsing is shared and the data lands in Dataverse in one consistent shape.",
              "Office Scripts run on the existing Microsoft 365 licensing, which is why this approach was chosen over AI document processing billed per page."
      ],
      stack: ['Power Automate', 'Office Scripts', 'Excel Online', 'Dataverse'],
    },
  },
  {
    slug: 'salesforce-to-dynamics-365-audit-migration',
    title: 'Salesforce to Dynamics 365 Audit Migration',
    sector: 'UK Financial Services',
    headline: '12+ years of audit history moved from Salesforce to Dynamics 365',
    gradient: gradients.migrate,
    tags: ['Azure Data Factory', 'Dynamics 365 CE', 'Dataverse'],
    summary:
      'Worked on the Azure Data Factory pipelines that migrated more than twelve years of audit records from Salesforce into Dynamics 365 CE for a UK organisation.',
    sections: {
      context:
        'A UK financial services organisation was consolidating onto the Microsoft platform and needed more than twelve years of audit records moved from Salesforce into Dynamics 365 CE.',
      problem:
        'The volume of historical records made throughput the main constraint, and every load had to respect Dataverse service-protection limits.',
      approach:
        'I worked on the Azure Data Factory pipelines that extracted the Salesforce audit records, transformed them for the Dynamics 365 data model and loaded them into Dataverse within platform limits.',
      result:
        'More than twelve years of audit history was migrated into Dynamics 365 CE. This was my first project at Devsinc.',
      technical: [
              "Azure Data Factory pipelines split the work into extract from Salesforce, transform to the Dynamics 365 data model, and load into Dataverse.",
              "Because of the volume, loads were shaped around Dataverse service-protection limits rather than pushed as fast as possible.",
              "Twelve-plus years of history was treated as a data migration with its own mapping, not a copy, because Salesforce and Dataverse audit structures differ."
      ],
      stack: ['Azure Data Factory', 'Dynamics 365 CE', 'Dataverse', 'SQL'],
    },
  },
  {
    slug: 'on-premises-to-azure-crm-migration',
    title: 'On-Premises to Cloud CRM Migration',
    sector: 'US Public Sector',
    headline: 'Legacy on-premises Dynamics CRM moved to the Microsoft cloud',
    gradient: gradients.azure,
    tags: ['Dynamics 365 CE', 'ASP.NET Core', 'Logic Apps', 'GitHub Actions'],
    summary:
      'Co-led the engineering delivery of a state legislative body\u2019s move from on-premises Dynamics CRM to the Microsoft cloud.',
    sections: {
      context:
        'A US state legislative body ran a legacy on-premises Dynamics CRM with ASP.NET portal integrations and a SQL store that other systems depended on.',
      problem:
        'The portal integrations relied on legacy server dependencies that do not exist in the cloud, and the SQL workloads had to stay in sync after cutover.',
      approach:
        'With a colleague I co-led the engineering work: modernised the ASP.NET Core integrations onto authenticated cloud service interfaces, set up real-time sync between Dynamics 365, Logic Apps and SQL with retries and reconciliation, and built a GitHub Actions and PAC CLI pipeline for governed promotion across environments.',
      result:
        'The platform moved to the cloud with its legislative workflows and access boundaries intact, and releases now go through an automated pipeline.',
      technical: [
              "Portal integrations that depended on on-premises servers were rewritten in ASP.NET Core against authenticated cloud service interfaces.",
              "Logic Apps keep Dynamics 365 and the SQL store in sync in near real time, with retries for transient failures and reconciliation to catch drift.",
              "A GitHub Actions pipeline using the PAC CLI promotes solutions between environments, replacing manual imports."
      ],
      stack: ['Dynamics 365 CE', 'ASP.NET Core', 'Azure Logic Apps', 'SQL Server', 'GitHub Actions', 'PAC CLI'],
    },
  },
  {
    slug: 'custom-page-third-party-integration',
    title: 'Third-Party Data and Dual Write in Dynamics 365',
    sector: 'US Healthcare',
    headline: 'A Custom Page for external data, and CRM kept in sync with Finance and Operations',
    gradient: gradients.integrate,
    tags: ['Custom Pages', 'Dual Write', 'Power Automate', 'GitHub Actions'],
    summary:
      'Built a Custom Page that renders third-party data inside Dynamics 365 CE, worked on Dual Write between CE and Finance and Operations, and set up CI/CD across managed environments.',
    sections: {
      context:
        'A US healthcare organisation needed external third-party data shown inside Dynamics 365 CE, where the standard forms could not present it.',
      problem:
        'The out-of-the-box model could not render the external data the business needed, and deployments across environments were manual.',
      approach:
        'I built a Custom Page that calls Power Automate flows and external webhooks to fetch and render the data inside the app, worked on Dual Write between Dynamics 365 CE and Finance and Operations so shared records stay consistent across CRM and ERP, and set up GitHub Actions CI/CD for the managed environments.',
      result:
        'Users see the third-party data inside Dynamics 365 CE, CRM and ERP records stay in sync, and solution releases go through a pipeline instead of manual steps.',
      technical: [
              "A Custom Page inside the model-driven app calls Power Automate flows and external webhooks to fetch the third-party data at view time.",
              "Dual Write keeps shared records consistent between Dynamics 365 CE and Finance and Operations, so CRM and ERP users see the same data.",
              "GitHub Actions CI/CD deploys managed solutions across environments instead of manual steps."
      ],
      stack: ['Custom Pages', 'Dual Write', 'Finance and Operations', 'Power Automate', 'Webhooks', 'GitHub Actions', 'Dynamics 365 CE'],
    },
  },
];

export const codeSamples = [
  {
    title: 'Dynamics 365 CE Plugin Library',
    desc: 'C# plugins extending Dynamics 365 CE behaviour across Sales and Customer Service.',
    tags: ['C#', 'Plugins', 'Dataverse'],
    github: 'https://github.com/zahidprvz/CRMPluginsProject',
  },
  {
    title: 'Power Platform ALM Solution',
    desc: 'Solution lifecycle and managed-environment deployment patterns with CI/CD for Dynamics 365 and Power Platform.',
    tags: ['Power Platform', 'ALM', 'CI/CD'],
    github: 'https://github.com/zahidprvz/PowerPlatformALM-Solution',
  },
  {
    title: 'PCF Controls',
    desc: 'PowerApps Component Framework controls that extend model-driven app UI beyond the standard component set.',
    tags: ['PCF', 'TypeScript', 'Power Apps'],
    github: 'https://github.com/zahidprvz/PCF-Projects',
  },
  {
    title: 'Dataverse Audit Export',
    desc: 'Azure Functions that fetch and export Dynamics 365 audit data on demand for compliance reporting.',
    tags: ['Azure Functions', 'Dataverse', 'C#'],
    github: 'https://github.com/zahidprvz/OnDemand_Audit_Export_FetchAndExportAuditData',
  },
];

export const techStack = [
  'Dynamics 365 CE', 'Dataverse', 'Power Apps', 'Power Automate', 'Power Pages',
  'C# / .NET', 'TypeScript', 'JavaScript', 'PCF', 'Azure Functions', 'Logic Apps',
  'Azure Data Factory', 'Dual Write', 'ASP.NET Core', 'SQL', 'Azure DevOps Pipelines', 'Power Platform Pipelines', 'GitHub Actions', 'PAC CLI',
];
