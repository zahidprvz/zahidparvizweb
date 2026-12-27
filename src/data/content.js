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
  { value: '553,101', label: 'real records used to prove a rebuilt utility pipeline offline before release' },
  { value: '30 of 30', label: 'nightly runs without a failure, 15 November to 14 December 2026' },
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
    slug: 'nightly-billing-pipeline-recovery',
    title: 'Recovering a Nightly Billing-to-CRM Pipeline',
    sector: 'US Water Utility',
    headline: 'A pipeline that reported success while records failed',
    gradient: gradients.azure,
    tags: ['C#', 'Dataverse Plugins', 'Incident Analysis'],
    summary:
      'Rebuilt the C# importer and Dataverse plugin behind eight nightly billing feeds, then found and fixed the side effect my own release introduced.',
    sections: {
      context:
        'A large US municipal water utility loads eight billing files into Dynamics 365 every night. Customer communications depend on that data being current.',
      problem:
        'The nightly job reported success while records failed. The cause was not one bug but several, and some of them came from my own earlier changes: a shared parser that suited one feed had quietly stopped others.',
      approach:
        'I rebuilt the console importer and the plugin with a separate parsing contract for each feed, whole-file validation and exit codes that tell the truth, and tested both offline against 553,101 real records with no connection to production. After release, the stricter validation stalled the shared nightly job that processes and clears staged rows. I changed the plugin to trace and skip a bad row instead of rolling back the batch.',
      result:
        'A backlog of about 17 million staging rows was cleared with 30 failures. From 15 November to 14 December 2026, 30 nightly runs processed 11.2 million staging rows with none. I wrote the blameless incident report, including which defects were mine.',
      technical: [
        'Each of the eight feeds has its own parsing contract, so a rule for one file cannot change how another is read.',
        'A file is validated as a whole before any row is staged, and quote-aware reading handles line breaks inside vendor CSV cells.',
        'The offline test ran with the Dataverse connection string empty, so a mistake could not reach production.',
        'Trade-off: skipping a bad row keeps the pipeline moving but leaves only a trace. Automated failure alerts are the first recommendation in the incident report.',
      ],
      stack: ['C# / .NET', 'Dataverse Plugins', 'Dataverse Web API', 'Plug-in Trace Log', 'Customer Insights - Journeys'],
    },
  },
  {
    slug: 'email-to-case-outage',
    title: 'Ending a 47-Day Email-to-Case Outage',
    sector: 'US Public Sector',
    headline: 'Five stacked causes behind one missing case',
    gradient: gradients.automate,
    tags: ['Power Automate', 'Dataverse Security', 'Queues'],
    summary:
      'Restored automatic case creation for a state agency after a departed developer\u2019s account was disabled, without widening anyone\u2019s access.',
    sections: {
      context:
        'A US state agency turns incoming correspondence into Dynamics 365 cases. One unit\u2019s emails had stopped becoming cases, and staff were denied access to older ones.',
      problem:
        'The mailbox was healthy and the emails showed as tracked, so nothing looked broken. The access errors looked like missing permissions.',
      approach:
        'I traced five causes in sequence: a flow owned by a disabled account, a hardcoded case owner in another business unit, missing queue members, a rule running as the same disabled user, and a queue of the wrong type. The access error named an owner, not a missing privilege, so I corrected ownership and left the security roles alone.',
      result:
        'New emails create cases again. 635 older cases were moved after client approval, starting with a three-record trial checked as the affected users. A 13-point ownership checklist, written with a senior colleague, now covers six more client environments.',
      technical: [
        'My first design, a queue as case owner, failed twice because the connector rejects it. The working design assigns a person and adds a queue item so the whole team sees the case.',
        'Every bulk change followed the same routine: read-only discovery, written approval, a three-record trial, then a recount.',
        'Automation now runs under a licensed service account instead of one person\u2019s login.',
      ],
      stack: ['Power Automate', 'Dataverse Web API', 'Security Roles', 'Queues', 'Automatic Record Creation'],
    },
  },
  {
    slug: 'power-pages-web-api-retirement',
    title: 'One Retired Setting, Two Client Portals',
    sector: 'US Public Sector and Nonprofit',
    headline: 'A required-field error that had nothing to do with the field',
    gradient: gradients.integrate,
    tags: ['Power Pages', 'Portal Web API', 'JavaScript'],
    summary:
      'Fixed blocked grant reporting on a state agency portal by tracing it to a retired Power Pages Web API setting, days after closing the same gap for another client.',
    sections: {
      context:
        'Local providers report prevention work to a US state agency through a Power Pages portal. A US youth travel nonprofit runs trip registration on another.',
      problem:
        'Providers could save reports but not submit them. The page asked for a staff member or volunteer they had already entered.',
      approach:
        'The required field was hidden and filled by a background Web API call. That call was returning a 403 with no error handler, because Microsoft had stopped supporting wildcard column lists. I ruled out permissions first, then replaced the wildcard with explicit columns. A week earlier I had found the same setting on the travel portal\u2019s private-trip path and closed it.',
      result:
        'Submission was restored in production three days after the first report, and the client confirmed it.',
      technical: [
        'All four affected users held a role with active read access, which ruled out permissions as the cause.',
        'On the travel portal a scan for direct calls found nothing. The dependency was inside an $expand, so indirect use has to be searched for too.',
        'I followed up with a code review of 70 forms and 122 pages, which produced 15 findings, including a 10-second polling loop on 12 forms.',
      ],
      stack: ['Power Pages', 'Portal Web API', 'Dataverse', 'JavaScript', 'PAC CLI'],
    },
  },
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
    headline: 'One script per vendor instead of an AI charge on every page',
    gradient: gradients.automate,
    tags: ['Power Automate', 'Office Scripts', 'Dataverse'],
    summary:
      'Designed an email-triggered invoice intake that parses each vendor\u2019s format with its own Office Script, chosen over AI document processing to avoid per-page costs.',
    sections: {
      context:
        'A US logistics organisation receives vendor invoices by email, each vendor with its own Excel or PDF layout, and needed them captured in its business application.',
      problem:
        'Manual entry was slow, and AI document processing priced per page would have added a running cost on every invoice.',
      approach:
        'I built an email-triggered Power Automate flow that routes each invoice to a vendor-specific Office Script, which extracts the fields into a consistent structure for the system of record. The client wanted something sturdy and cost-efficient, and we agreed this design over AI extraction together.',
      result:
        'Vendor invoices are parsed automatically in production, with no per-page AI charge.',
      technical: [
              "One email-triggered Power Automate flow receives every invoice and routes it by vendor.",
              "Each vendor layout has its own Office Script, so a vendor changing its format means editing one script, not the flow.",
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
