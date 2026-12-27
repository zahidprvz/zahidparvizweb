import React from 'react';
import { motion } from 'framer-motion';
import aboutImage from '../assets/aboutme.jpg';
import { SiDotnet, SiSharp, SiJavascript, SiGithubactions } from 'react-icons/si';
import {
  FaDatabase, FaPlug, FaCode, FaCloud, FaMicrosoft,
  FaNetworkWired, FaServer, FaBolt,
} from 'react-icons/fa';

// ---- Skill groups: icon + label + one real descriptor line, no fake percentages ----
const skillGroups = [
  {
    category: 'Dynamics 365 CE',
    icon: <FaMicrosoft className="text-2xl" />,
    items: [
      { icon: <FaPlug />, name: 'Plugins (C# / IPlugin)' },
      { icon: <FaCode />, name: 'PCF Controls' },
      { icon: <SiJavascript />, name: 'JavaScript Web Resources' },
      { icon: <FaDatabase />, name: 'FetchXML & SSRS/RDL' },
    ],
  },
  {
    category: 'Power Platform',
    icon: <FaBolt className="text-2xl" />,
    items: [
      { icon: <FaBolt />, name: 'Power Apps (Model-driven, Canvas)' },
      { icon: <FaNetworkWired />, name: 'Power Automate' },
      { icon: <FaCloud />, name: 'Power Pages' },
      { icon: <FaDatabase />, name: 'Dataverse & Solution ALM' },
    ],
  },
  {
    category: 'Azure & Integration',
    icon: <FaCloud className="text-2xl" />,
    items: [
      { icon: <FaCloud />, name: 'Azure Data Factory' },
      { icon: <FaServer />, name: 'Azure Functions & Logic Apps' },
      { icon: <FaDatabase />, name: 'Dual Write (D365 CE / F&O)' },
      { icon: <SiGithubactions />, name: 'CI/CD (Azure DevOps, GitHub Actions)' },
    ],
  },
  {
    category: 'Core Development',
    icon: <SiDotnet className="text-2xl" />,
    items: [
      { icon: <SiSharp />, name: 'C# / .NET' },
      { icon: <SiDotnet />, name: 'ASP.NET Web API' },
      { icon: <FaDatabase />, name: 'SQL / Azure SQL' },
      { icon: <FaCode />, name: 'REST APIs & Webhooks' },
    ],
  },
];

const principles = [
  {
    title: 'Design for the edges',
    body: 'The standard platform model usually fits the common case. I look for where it doesn\u2019t: the integration surface between CRM and ERP, the naive solution that works today and fails under load.',
  },
  {
    title: 'Invisible is the goal',
    body: 'Good enterprise CRM disappears into the background. If users notice the system, something upstream was designed wrong. I build for the day nobody thinks about it.',
  },
  {
    title: 'Ship, then harden',
    body: 'Solution lifecycle management, CI/CD and controlled migrations aren\u2019t extra steps after the work. They are the work. A delivery without them isn\u2019t finished.',
  },
];

const experiences = [
  {
    company: 'Devsinc (Microsoft Partner)',
    position: 'Senior Software Engineer',
    duration: 'Dec 2026 - Present',
    description: 'Dynamics 365 CE, Power Platform and Azure delivery for US and UK organisations through international consulting partner engagements. Upgrading a global nonprofit\u2019s C# workflow assemblies to .NET 4.8, moving a state agency unit to a new supervisor without breaking its case routing, and handling written client communication.',
  },
  {
    company: 'Devsinc (Microsoft Partner)',
    position: 'Software Engineer II',
    duration: 'Jun 2026 - Dec 2026',
    description: 'Built an Azure Function syncing Workday hires into Dynamics 365, rebuilt a US utility\u2019s nightly billing-to-CRM pipeline, ended a 47-day email-to-case outage for a state agency, and automated vendor invoice intake for a port logistics client.',
  },
  {
    company: 'Devsinc (Microsoft Partner)',
    position: 'Software Engineer I',
    duration: 'Jun 2025 - Jun 2026',
    description: 'Co-led the engineering delivery of a state legislative body\u2019s move from on-premises Dynamics CRM to the cloud, including ASP.NET Core integration modernisation, Logic Apps and SQL synchronisation, and a GitHub Actions and PAC CLI release pipeline. For a US healthcare organisation, delivered a Custom Page and Dual Write work between CRM and ERP.',
  },
  {
    company: 'Devsinc (Microsoft Partner)',
    position: 'Associate Software Engineer',
    duration: 'Jan 2025 - Jun 2025',
    description: 'First project: Azure Data Factory migration of 12+ years of audit history from Salesforce to Dynamics 365 for a UK organisation. JavaScript customisations, C# plugin enhancements and SSRS reports.',
  },
  {
    company: 'Biology Circle',
    position: 'Web Developer (Contract)',
    duration: 'Jul 2024 - Jan 2025',
    description: 'Built and launched a production academic journal platform on Open Journal Systems (PHP, MySQL), including custom theming, SMTP configuration, submission forms and hosting, delivered ahead of the contracted schedule.',
  },
];

const SkillGroupCard = ({ category, icon, items, index }) => (
  <motion.div
    className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-amber-400/40 transition-colors duration-300"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
  >
    <div className="flex items-center gap-3 mb-5">
      <div className="w-10 h-10 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center">
        {icon}
      </div>
      <h4 className="text-lg font-bold text-white">{category}</h4>
    </div>
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-3 text-slate-300">
          <span className="text-amber-400/80 text-base shrink-0">{item.icon}</span>
          <span className="text-sm">{item.name}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

const PrincipleCard = ({ title, body, index }) => (
  <motion.div
    className="bg-gradient-to-b from-slate-900 to-slate-900/40 border border-slate-800 rounded-2xl p-6"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
    <div className="text-amber-400 text-3xl font-bold mb-3">0{index + 1}</div>
    <h4 className="text-xl font-bold text-white mb-3">{title}</h4>
    <p className="text-slate-400 leading-relaxed text-sm">{body}</p>
  </motion.div>
);

const ExperienceCard = ({ company, position, duration, description }) => (
  <motion.div
    className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 mb-4 hover:border-amber-400/40 transition-colors duration-300"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
      <h4 className="text-xl font-bold text-amber-400">{position}</h4>
      <span className="text-sm text-slate-500">{duration}</span>
    </div>
    <p className="text-slate-300 mb-3 font-medium">{company}</p>
    <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const About = () => {
  return (
    <div className="container mx-auto px-6 py-16 text-slate-200 max-w-6xl">

      {/* ---------- Hook + portrait ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-center mb-20">
        <motion.div
          className="md:col-span-3"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-amber-400 text-sm font-semibold tracking-wide uppercase mb-4">
            About
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
            Enterprise CRM looks like configuration from the outside.
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed mb-4">
            Underneath, it is system design, data architecture, and integration engineering that
            hundreds of people depend on every day. When it breaks, operations stop. When it is
            built well, it disappears into the background. I build and integrate in that layer.
          </p>
          <p className="text-slate-400 leading-relaxed">
            I am a Senior Software Engineer at Devsinc, a certified Microsoft Partner, delivering
            Dynamics 365 CE, Power Platform and Azure solutions for US and UK organisations across
            nonprofit, public sector, logistics, healthcare and financial services. I hold three
            active Microsoft certifications, including Agentic AI Business Solutions Architect Expert.
          </p>
        </motion.div>

        <motion.div
          className="md:col-span-2 relative"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute -inset-3 bg-amber-400/10 rounded-3xl blur-2xl" />
          <img
            src={aboutImage}
            alt="Zahid Parviz"
            className="relative w-full max-w-sm mx-auto rounded-2xl border border-slate-800 object-cover"
          />
        </motion.div>
      </div>

      {/* ---------- Skill matrix ---------- */}
      <div className="mb-20">
        <motion.h3
          className="text-2xl md:text-3xl font-bold text-white mb-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What I work with
        </motion.h3>
        <p className="text-slate-500 mb-8">The full delivery surface, end to end.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillGroups.map((group, i) => (
            <SkillGroupCard key={group.category} {...group} index={i} />
          ))}
        </div>
      </div>

      {/* ---------- Principles ---------- */}
      <div className="mb-20">
        <motion.h3
          className="text-2xl md:text-3xl font-bold text-white mb-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          How I approach problems
        </motion.h3>
        <p className="text-slate-500 mb-8">Three things I keep coming back to.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {principles.map((p, i) => (
            <PrincipleCard key={p.title} {...p} index={i} />
          ))}
        </div>
      </div>

      {/* ---------- Experience ---------- */}
      <div className="mb-20">
        <motion.h3
          className="text-2xl md:text-3xl font-bold text-white mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experience
        </motion.h3>
        <div className="max-w-4xl">
          {experiences.map((exp) => (
            <ExperienceCard key={exp.position} {...exp} />
          ))}
        </div>
      </div>

      {/* ---------- Highlights ---------- */}
      <div>
        <motion.h3
          className="text-2xl md:text-3xl font-bold text-white mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Highlights
        </motion.h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
            <h4 className="text-amber-400 font-bold text-lg mb-2">Microsoft Certified</h4>
            <p className="text-slate-400 text-sm">
              Agentic AI Business Solutions Architect Expert, Power Platform Developer Associate and
              Power Platform Functional Consultant Associate.
            </p>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
            <h4 className="text-amber-400 font-bold text-lg mb-2">Shining Star Award</h4>
            <p className="text-slate-400 text-sm">
              Recognised at Devsinc in Q2 2026.
            </p>
          </div>
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
            <h4 className="text-amber-400 font-bold text-lg mb-2">National Winner</h4>
            <p className="text-slate-400 text-sm">
              1st place, National Business Idea Competition, FAST-NUCES, 2024.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
