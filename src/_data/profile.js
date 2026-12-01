// Single source of truth for every fact about Navin used across the site.
// Edit here once — every page (hero, about, JSON-LD, FAQ, footer, llms.txt) reads from this file.

const CAREER_START = "2016-08-01";

function yearsOfExperience(fromISO, asOf = new Date()) {
  const start = new Date(fromISO);
  const years = (asOf - start) / (1000 * 60 * 60 * 24 * 365.25);
  return Math.floor(years);
}

const years = yearsOfExperience(CAREER_START);

module.exports = {
  name: "Navin Kumar",
  givenName: "Navin",
  familyName: "Kumar",
  jobTitle: "Lead Application Engineer",
  tagline: "Ruby on Rails, Distributed Systems & AI/LLM Engineering",
  careerStart: CAREER_START,
  yearsOfExperience: years,
  yearsLabel: `${years}+`,

  email: "navinkumar2508@gmail.com",
  phone: "+91 97386 77711",
  phoneHref: "+919738677711",

  location: {
    locality: "Pune",
    region: "Maharashtra",
    country: "IN",
    geoRegion: "IN-MH",
    display: "Pune, Maharashtra, India",
  },
  openToRelocate: true,
  availability: "Full-Time · Remote / Hybrid / Onsite (India)",

  social: {
    linkedin: "https://linkedin.com/in/dynamicnavin",
    linkedinHandle: "linkedin.com/in/dynamicnavin",
    github: "https://github.com/Navin-Baliyase",
    githubHandle: "github.com/Navin-Baliyase",
    twitter: "@dynamicnavin",
  },

  siblingSite: {
    url: "https://rubyonrails.tech/",
    label: "Side Projects",
  },

  stats: {
    usersServed: "10K+",
    uptime: "99.9%",
    efficiencyGain: "~40%",
  },

  education: {
    degree: "Bachelor of Engineering in Computer Science",
    school: "Visvesvaraya Technological University",
    period: "2012 — 2016",
    location: "Bangalore, India",
  },

  currentEmployer: {
    name: "CloudBolt Software",
    url: "https://www.cloudbolt.io",
  },

  experience: [
    {
      company: "CloudBolt Software",
      companyUrl: "https://www.cloudbolt.io",
      title: "Lead Ruby on Rails Engineer",
      start: "2022-06",
      end: null,
      current: true,
      badge: "Current",
      bullets: [
        "Led a team of 5+ engineers on a Ruby on Rails SaaS platform serving 10K+ enterprise users",
        "Spearheaded monolith-to-microservices migration with Rails APIs, cutting technical debt significantly",
        "Integrated LLM, RAG, and AI-agent workflows with application data, APIs, and deterministic backend services",
        "Improved deployment frequency from bi-weekly to weekly releases via CI/CD automation",
        "Reduced response times by ~30% through caching, DB query optimisation, and Redis integration",
        "Maintained 99.9%+ system uptime through resilient AWS architecture and monitoring",
        "Aligned engineering roadmap with product and leadership to drive business objectives",
      ],
      caseStudy: "/work/cloudbolt-multi-cloud-billing-platform.html",
    },
    {
      company: "CloudBolt Software",
      companyUrl: "https://www.cloudbolt.io",
      title: "Senior Ruby on Rails Developer",
      start: "2020-10",
      end: "2022-06",
      badge: "1.5 yrs",
      bullets: [
        "Designed scalable Ruby on Rails REST APIs handling high-volume enterprise workloads",
        "Automated AWS infrastructure provisioning using CloudFormation",
        "Mentored junior Rails engineers, reducing onboarding time by ~30%",
      ],
    },
    {
      company: "MyUpchar.com",
      title: "Senior Ruby on Rails Engineer",
      start: "2019-09",
      end: "2020-10",
      badge: "1 yr",
      bullets: [
        "Architected Ruby on Rails backend systems for e-commerce operations and warehouse automation",
        "Improved operational efficiency by ~40% through backend workflow automation in Rails",
        "Reduced API latency and improved service reliability across distributed Rails services",
      ],
      caseStudy: "/work/myupchar-warehouse-management-system.html",
    },
    {
      company: "Pyramid IT Consulting Pvt Ltd",
      title: "Software Engineer, Ruby on Rails",
      start: "2019-03",
      end: "2019-08",
      badge: "6 mos",
      bullets: [
        "Upgraded a legacy Ruby on Rails application for an insurance and healthcare client from an older major version to a current, supported release",
        "Modernised background job processing with Sidekiq as part of the migration",
        "Worked directly with client stakeholders to scope and de-risk the upgrade in a compliance-sensitive domain",
      ],
      caseStudy: "/work/pyramid-rails-upgrade-insurance-healthcare.html",
    },
    {
      company: "Kreatio Software Pvt Ltd",
      title: "Ruby on Rails Developer",
      start: "2016-08",
      end: "2019-03",
      badge: "2.5 yrs",
      bullets: [
        "Built scalable Ruby on Rails applications and RESTful API services from scratch",
        "Improved test coverage and reduced production defects across Rails codebases",
        "Supported AWS and Azure deployments and performance optimisation initiatives",
      ],
      caseStudy: "/work/kreatio-cms-for-media-houses.html",
    },
  ],

  skills: [
    {
      name: "Ruby on Rails & Backend",
      tags: ["Ruby", "Ruby on Rails", "Rails API", "REST APIs", "Microservices", "Sidekiq"],
    },
    {
      name: "Cloud & DevOps",
      tags: ["AWS", "Azure", "CloudFormation", "CI/CD", "Docker", "Linux"],
    },
    {
      name: "Databases & Data",
      tags: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "ETL / ELT", "AWS Glue", "Data Warehousing"],
    },
    {
      name: "Leadership & Process",
      tags: ["Engineering Leadership", "Team Mentorship", "Agile / Scrum", "System Design", "Code Review", "Git"],
    },
    {
      name: "AI & LLM Engineering",
      tags: ["LLMs", "RAG", "AI Agents", "Prompt Engineering", "LLM APIs"],
    },
  ],

  testimonials: [
    {
      quote:
        "Navin is a very knowledgeable and intelligent person and it is a joy working with him. Not only is he sharp with his programming skills, but is also very sensible to brainstorm business ideas and come up with a market-ready solution. I absolutely loved working with him and will definitely work again.",
      name: "Rohit Lalit Kapur",
      role: "Client",
    },
    {
      quote:
        "Navin is a great guy to have in your team. His command over different technology domains makes him stand out. He single-handedly managed some very critical projects during the time I got an opportunity to work with him.",
      name: "Himanshu Goyal",
      role: "Tech @ Yabx · Direct Manager",
    },
    {
      quote:
        "Navin is a fantastic person to work with — a diligent and intelligent professional. As a product manager you can count on him to get the job done. He thoroughly understands the product requirements and consistently delivers high-quality work.",
      name: "Pankaj Parihar",
      role: "Director, CX at Jar",
    },
    {
      quote:
        "Navin is a professional well versed in ROR. He promptly replies to any queries and provides suggestions during the course of a project to make the process smoother.",
      name: "Mandeep Sandhu",
      role: "Developer, E-commerce",
    },
  ],

  faq: [
    {
      q: "Is Navin Kumar open to full-time Ruby on Rails roles?",
      a: "Yes — Navin is actively open to full-time Ruby on Rails engineering roles, remote, hybrid, or onsite, anywhere in India. That covers Rails API development, SaaS platform builds, microservices migration, and AWS-backed backend engineering, as an individual contributor or an engineering lead. Reach out via email or LinkedIn to discuss a role.",
    },
    {
      q: "How many years of Ruby on Rails experience does Navin have?",
      a: `Navin Kumar has ${years}+ years of professional Ruby on Rails experience — from building Rails APIs and full SaaS applications to leading multi-engineer Rails teams at enterprise software companies like CloudBolt Software, where he serves 10,000+ users.`,
    },
    {
      q: "What kind of full-time roles is Navin looking for?",
      a: "Navin is open to senior and lead Ruby on Rails engineering roles, backend engineering roles, and engineering management / tech lead positions. His core strengths: Ruby on Rails API development, SaaS platform engineering, monolith-to-microservices migration, AWS infrastructure setup (CloudFormation, ECS, RDS), PostgreSQL / Redis / Elasticsearch optimisation, CI/CD pipeline implementation, and technical team leadership.",
    },
    {
      q: "Is Navin Kumar open to remote, hybrid, or onsite roles?",
      a: "Yes. Navin is based in Pune, Maharashtra, India, and is open to remote roles, hybrid arrangements, or relocating for an onsite role anywhere in India. He has collaborated with distributed product and engineering teams throughout his career and is comfortable with async and timezone-flexible workflows.",
    },
    {
      q: "Does Navin Kumar have experience with LLMs, RAG, or AI agents?",
      a: "Yes. Alongside Ruby on Rails backend engineering, Navin has hands-on experience integrating LLMs, retrieval-augmented generation (RAG), and AI-agent workflows into production application data, APIs, and deterministic backend services — including at CloudBolt Software and in his own RAG-based projects.",
    },
    {
      q: "Is Navin Kumar a Ruby developer or specifically a Ruby on Rails developer?",
      a: "Both. Ruby on Rails is a framework built on the Ruby language, so day-to-day work as a Rails developer is also Ruby developer work — ActiveRecord, background jobs, and gem-level code all sit on top of core Ruby. Navin writes plain Ruby (scripts, gems, backend services) as comfortably as Rails-specific code, and takes on either kind of engagement.",
    },
    {
      q: 'Do you also go by "RoR developer"?',
      a: "Yes — RoR is just the common abbreviation for Ruby on Rails, so a RoR developer is the same as a Ruby on Rails developer. Navin uses whichever term is more familiar; the work is identical.",
    },
    {
      q: "Would Navin join a SaaS startup, or only large enterprises?",
      a: "Both. Navin is open to full-time roles at early-stage SaaS startups building their first Rails product, scale-ups migrating off a monolith, and larger enterprises needing a senior Rails engineer or engineering manager.",
    },
    {
      q: "Is Navin Kumar also available for freelance or contract Ruby on Rails work?",
      a: "Yes, on a secondary basis. A full-time role is the primary goal, but Navin is also open to select freelance or contract Ruby on Rails engagements — API builds, performance audits, migrations, or fractional tech-lead work — on a part-time or project basis.",
    },
    {
      q: "How can I reach Navin Kumar about a full-time role?",
      a: "You can reach Navin by emailing navinkumar2508@gmail.com, calling +91 97386 77711, or messaging him on LinkedIn at linkedin.com/in/dynamicnavin. He is open to full-time Ruby on Rails engineering roles — remote, hybrid, or onsite — anywhere in India.",
    },
  ],
};
