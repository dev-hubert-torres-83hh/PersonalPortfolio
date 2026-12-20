import React, { useState } from 'react';

// Shared building blocks -------------------------------------------------

function SectionHeading({ number, label, title }) {
  return (
    <div className="mb-10">
      <p className="eyebrow mb-3">
        <span className="text-petrol">{number}</span> / {label}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">
        {title}
      </h2>
    </div>
  );
}

function Bullets({ items, className = '' }) {
  return (
    <ul className={`space-y-3 text-[15px] leading-relaxed text-ink/80 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-petrol" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-paper text-ink font-sans">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-petrol focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" className="mx-auto max-w-5xl px-5 sm:px-8">
        <Header />
        <FeaturedProject />
        <ResguixProject />
        <Skills />
        <Experience />
        <EducationCertifications />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

// Top navigation
function Nav() {
  const links = [
    ['Projects', '#projects'],
    ['Skills', '#skills'],
    ['Experience', '#experience'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ];
  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="font-display text-base font-semibold tracking-tight">
          Hubert Torres Pozo
        </a>
        <ul className="hidden items-center gap-6 sm:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="text-sm font-medium text-muted transition-colors hover:text-petrol"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

// Header Component
function Header() {
  const stats = [
    ['15', 'years in software development'],
    ['~7', 'years as Looker Tech Lead at inswitch'],
  ];
  return (
    <header id="top" className="py-14 sm:py-20">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-14">
        <div>
          <p className="eyebrow mb-5">Austin, TX · Open to remote or hybrid</p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Hubert Torres Pozo
          </h1>
          <p className="mt-4 font-display text-xl font-medium text-petrol sm:text-2xl">
            Senior Data Engineer | Applied AI | Python &amp; PySpark | Looker Tech Lead
          </p>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink/75">
            Data Engineer with 15 years in software development, focused on Python/PySpark pipelines,
            Looker BI at scale, and applied AI (RAG and multi-agent systems). The last several years
            have been in Azure's Data Lakehouse stack — Databricks, Azure Data Factory, Delta Lake —
            building pipelines that hold up under production loads. On the BI side, I led Looker's full
            implementation at inswitch for nearly 7 years, from LookML data modeling to Git-based
            governance workflows across multiple business units. I founded and lead Eleguix and
            Resguix, two multi-tenant platforms that use AI.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-md bg-petrol px-6 text-sm font-semibold text-white transition-colors hover:bg-petrol-dark"
            >
              View LinkedIn
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[#8A8880] bg-white px-6 text-sm font-semibold text-ink transition-colors hover:border-petrol hover:text-petrol"
            >
              Contact Me
            </a>
          </div>
        </div>
        <div className="relative mx-auto md:mx-0">
          <div aria-hidden="true" className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl border-2 border-crimson" />
          <img
            src="screenshot_1.jpg"
            alt="Hubert Torres Pozo"
            className="relative h-56 w-56 rounded-3xl object-cover sm:h-64 sm:w-64"
          />
        </div>
      </div>

      <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {stats.map(([value, label]) => (
          <div key={label} className="bg-white px-6 py-5">
            <dt className="font-display text-4xl font-semibold tracking-tight text-petrol">{value}</dt>
            <dd className="mt-1 text-sm text-muted">{label}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

// Featured Project Component
function FeaturedProject() {
  const problem = [
    'Linen kept disappearing, and every lost item was a replacement cost nobody had budgeted for.',
    'Nobody had a real-time view of stock, so the team was stuck guessing between shortages and excess.',
    'Staff lost hours every week to manual counts, exactly the kind of task sensors handle better.',
  ];
  const results = [
    <>Linen inventory losses dropped by about <strong className="font-semibold text-ink">20%</strong>.</>,
    <>ETL/ELT pipelines on Databricks and Azure Data Factory cut data processing time by <strong className="font-semibold text-ink">75%</strong>.</>,
    'For the first time, operations teams could see inventory levels change in real time instead of waiting on a manual count.',
  ];
  const architecture = [
    {
      title: 'IoT and Hardware',
      accent: 'border-t-bronze',
      items: [
        'Raspberry Pi units handle automatic control at each station.',
        'Weight sensors track inventory changes as they happen, no manual counts needed.',
      ],
    },
    {
      title: 'Backend and Cloud',
      accent: 'border-t-petrol',
      items: [
        'A .NET API runs the core backend microservice.',
        'Azure Kubernetes hosts and scales that cluster.',
        'SQL Server, running serverless, covers both the OLTP and warehouse workloads.',
      ],
    },
    {
      title: 'Frontend and BI',
      accent: 'border-t-crimson',
      items: [
        'Angular powers the web frontend.',
        'Power BI dashboards are embedded directly in the app, not bolted on as a separate tool.',
        'Each hotel location runs its own multi-tenant configuration.',
      ],
    },
  ];
  const whatWorked = [
    'Weight sensors beat manual counts on accuracy, and nobody has to stand there counting.',
    'Going all-in on Azure (Databricks plus Data Factory) meant no custom infrastructure to handle the data volume.',
    'Embedding Power BI directly in the app kept operations managers from opening a separate BI tool.',
    'Building multi-tenant from day one let each hotel location run independently, without extra engineering later.',
    'Agents reach the backend only through a custom MCP server, so every action is checked against the signed user token.',
  ];

  return (
    <section id="projects" className="py-12 sm:py-16">
      <SectionHeading number="01" label="Featured project" title="Laundry Metric: IoT Linen Management System" />

      <div className="card p-6 sm:p-10">
        <p className="max-w-3xl text-lg leading-relaxed text-ink/80">
          I built <strong className="font-semibold text-ink">"Laundry Metric"</strong> — an IoT and
          cloud-based system that automates linen tracking in hotels and hospitality businesses.
          The stack ran on Raspberry Pi weight sensors feeding real-time data into an Azure
          Data Lakehouse, with a .NET API backend, Angular frontend, and Power BI dashboards
          for operations teams.
        </p>

        <div className="mt-8 rounded-xl bg-ink p-6 text-white sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-bronze">2026 · Evolution</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-white/85">
            In 2026 the product evolved into Eleguix, a multi-tenant IoT and AI operations platform
            that now also serves property management. It adds a multi-agent layer built in n8n with
            Google Gemini, a custom MCP server, and vector RAG over documents. GraphRAG is in
            implementation.
          </p>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-semibold">The Problem</h3>
            <Bullets items={problem} className="mt-4" />
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold">Results</h3>
            <Bullets items={results} className="mt-4" />
          </div>
        </div>

        <h3 className="mt-12 font-display text-xl font-semibold">Architecture and Key Technologies</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {architecture.map((block) => (
            <div key={block.title} className={`rounded-xl border border-line border-t-4 bg-paper p-5 ${block.accent}`}>
              <h4 className="font-display text-base font-semibold">{block.title}</h4>
              <Bullets items={block.items} className="mt-3 !text-sm" />
            </div>
          ))}
        </div>

        <h3 className="mt-12 font-display text-xl font-semibold">What Made It Work</h3>
        <Bullets items={whatWorked} className="mt-4" />
      </div>
    </section>
  );
}

// Resguix Component
function ResguixProject() {
  const items = [
    'I lead a multi-agent AI engineering team covering back end, front end, DevOps, security review, and red team.',
    'Security is part of the design: mandatory 2FA, role-based access, per-document encryption, antivirus scanning on uploads, audit logging, and encrypted backups with scheduled restore tests.',
  ];
  return (
    <section className="pb-12 sm:pb-16">
      <div className="card border-l-4 border-l-petrol p-6 sm:p-10">
        <p className="eyebrow mb-3">Also building</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight">Resguix</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/80">
          Resguix is a multi-tenant SaaS for U.S. accounting and law firms: a secure client portal
          with AI-assisted document management. It is in production and pre-launch, built on
          FastAPI, PostgreSQL with pgvector, Next.js, and Docker.
        </p>
        <Bullets items={items} className="mt-6" />
      </div>
    </section>
  );
}

// Skills Component
function Skills() {
  const skillsData = [
    {
      category: 'Data Engineering & BI',
      ai: false,
      skills: [
        'Python', 'PySpark', 'Looker / LookML', 'Azure Databricks', 'Azure Data Factory',
        'Azure Synapse Analytics', 'Azure Data Lake', 'Azure SQL Database', 'Azure Cosmos DB',
        'Power BI', 'Tableau', 'SQL', 'PostgreSQL', 'Oracle',
        'ETL/ELT', 'Dimensional Modeling', 'Data Warehousing', 'Statistics', 'AI-Assisted Analytics (NL-to-Query)',
      ],
    },
    {
      category: 'Applied AI / GenAI Engineering',
      ai: true,
      skills: [
        'LLMs (GPT-4, Claude, Gemini)', 'Prompt Engineering', 'RAG Architecture (Vector RAG)',
        'Vector Embeddings & Semantic Search', 'AI Agents & Tool-Calling',
        'Multi-Agent Orchestration', 'MCP Servers (FastMCP)',
        'No-Code Orchestration (n8n, Make, Zapier)', 'Multimodal AI (OCR, Whisper)',
        'AI Governance (EU AI Act, GDPR)',
      ],
    },
    {
      category: 'Full-Stack Development & Cloud',
      ai: false,
      skills: [
        '.NET', 'C#', 'Angular', 'FastAPI', 'Next.js', 'React', 'TypeScript', 'JavaScript', 'APIs',
        'Kubernetes', 'Docker', 'Docker Compose', 'Linux Server Hardening', 'Microservices',
        'Azure Cloud', 'IoT (Raspberry Pi, Weight Sensors)',
      ],
    },
    {
      category: 'Other Languages & Tools',
      ai: false,
      skills: ['Java', 'C++', 'Git', 'MySQL', 'HDInsight'],
    },
  ];

  return (
    <section id="skills" className="py-12 sm:py-16">
      <SectionHeading number="02" label="Skills" title="Technical Skills" />
      <div className="grid gap-5 md:grid-cols-2">
        {skillsData.map(({ category, ai, skills }) => (
          <div
            key={category}
            className={`rounded-2xl border p-6 ${ai ? 'border-bronze/40 bg-bronze-tint' : 'border-line bg-white'}`}
          >
            <h3 className="font-display text-lg font-semibold">{category}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                    ai
                      ? 'border-bronze/40 bg-white text-bronze-text'
                      : 'border-petrol/15 bg-petrol-tint text-petrol'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Experience Component
function Experience() {
  const experienceData = [
    {
      title: "Founder & Technical Lead",
      company: "Eleguix (formerly Laundry Metric) and Resguix, Independent",
      location: "",
      dates: "Oct 2026 – Present",
      current: true,
      description: [
        "Led the evolution of Laundry Metric into Eleguix, a multi-tenant IoT and AI platform for operations in hospitality and property management.",
        "Designed the multi-agent layer in n8n with Google Gemini. A planner agent verifies the user's token and routes requests to specialized agents (stock, property management, lost and found, photo analysis), and a prompt-injection classifier screens every request. Directed the AI agent teams that implemented it.",
        "Defined a Python MCP server (FastMCP) as the agents' only path to the backend, with allowlisted operations and tenant isolation enforced from the signed user token.",
        "Architected vector RAG for the platform's documents. GraphRAG for business relationships and analytics is in implementation.",
      ],
    },
    {
      title: "Data Engineer & Full-Stack Developer",
      company: "SCALATER (Contract)",
      location: "Austin, TX",
      dates: "Feb 2024 – Present",
      current: true,
      description: [
        "Built ETL/ELT pipelines in Databricks (Python/PySpark + Azure Data Factory) to process high-frequency IoT time-series data — cut processing time by 75%.",
        "Wrote Python ingestion and transformation logic for real-time streams from Raspberry Pi and weight sensors, feeding a centralized Azure Data Lakehouse.",
        "Tuned PySpark code and Spark cluster configs in Databricks to keep the pipeline reliable from raw ingestion through to the consumption layer.",
        "Led full-stack development of \"Laundry Metric\" — an Azure IoT system (.NET API, Angular frontend) that automated linen tracking and cut inventory losses by ~20%.",
      ],
    },
    {
      title: "Senior Business Intelligence Developer",
      company: "inswitch",
      location: "Montevideo, Uruguay",
      dates: "Aug 2017 – Feb 2024",
      description: [
        "Looker Tech Lead: Designed and rolled out Looker as the company's primary BI platform, owning the data model architecture and dashboard delivery end-to-end.",
        "LookML: Built complex models with PDTs, advanced joins, and Liquid parameters to speed up queries and give analysts more flexibility in exploration.",
        "Data Governance: Set up Git-based version control and development workflows for Looker, keeping data definitions consistent across multiple business units.",
        "BI Stack: Built Data Warehouse reporting across Looker, Power BI, and Tableau for different internal teams.",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "Arkano Software",
      location: "Montevideo, Uruguay",
      dates: "Oct 2016 – Aug 2017",
      description: [
        "Built enterprise .NET applications across the full project lifecycle, from requirements through delivery.",
        "Worked directly with clients to understand their needs and translate them into application designs.",
      ],
    },
    {
      title: "University Lecturer & System Developer",
      company: "Methodist University of Angola",
      location: "Angola",
      dates: "Feb 2013 – Jun 2016",
      description: [
        "Taught courses and developed applications in Artificial Intelligence, Computer Decision Support Systems, and Distributed Systems.",
      ],
    },
    {
      title: "Developer",
      company: "CEDESA",
      location: "Santiago de Cuba, Cuba",
      dates: "Sep 2010 – Jan 2013",
      description: [
        "Developed SCADA applications in C++ and enterprise applications in Java (Hibernate + Spring).",
      ],
    },
  ];

  return (
    <section id="experience" className="py-12 sm:py-16">
      <SectionHeading number="03" label="Experience" title="Work Experience" />
      <ol className="relative space-y-6 border-l border-line pl-6 sm:pl-8">
        {experienceData.map((job, index) => (
          <li key={index} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-paper sm:-left-[39px] ${
                job.current ? 'bg-petrol' : 'bg-[#8A8880]'
              }`}
            />
            <div className="card p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-semibold">{job.title}</h3>
                <p className="font-mono text-xs text-muted">{job.dates}</p>
              </div>
              <p className="mt-1 text-[15px] font-medium text-petrol">
                {job.company}{job.location ? ` · ${job.location}` : ''}
              </p>
              <Bullets items={job.description} className="mt-4" />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

// Education and Certifications Component
function EducationCertifications() {
  const educationData = [
    {
      degree: "Master's Degree in Applied AI and Optimization of Production Processes, Artificial Intelligence",
      university: "Visual Business School",
      location: "",
      dates: "April 2026 – October 2026",
    },
    {
      degree: "Computer Science Engineer",
      university: "Universidad de Oriente",
      location: "Santiago de Cuba, Cuba",
      dates: "September 2005 – July 2010",
    },
  ];

  const certificationsData = [
    "The Business Intelligence Analyst Course — Apr 2025",
    "Inferential Statistics for Machine Learning with R and Python — Mar 2025",
    "Azure Data Engineer Technologies for Beginners [Bundle] — Feb 2025",
    "Unit Testing in .NET — Dec 2024",
    "FullStack Application in Angular and .NET — Oct 2024",
    "Mastering LookML: Looker's Modeling Language (Udemy) — Feb 2021",
    "LookML Foundations / Getting Started with LookML / Building Reports in Looker (Google Cloud) — Dec 2020 – Jan 2021",
    "Complete Power BI Course for Data Analysis — Aug 2020",
    "Tableau A-Z: Data Analytics Training — Aug 2020",
  ];

  return (
    <section id="education" className="py-12 sm:py-16">
      <SectionHeading number="04" label="Education" title="Education & Certifications" />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="card p-6">
          <h3 className="font-display text-lg font-semibold">Education</h3>
          <ul className="mt-5 space-y-5">
            {educationData.map((edu, index) => (
              <li key={index} className="border-l-2 border-petrol pl-4">
                <p className="font-semibold leading-snug">{edu.degree}</p>
                <p className="mt-1 text-[15px] text-ink/75">
                  {edu.location ? `${edu.university} — ${edu.location}` : edu.university}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">{edu.dates}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <h3 className="font-display text-lg font-semibold">Certifications</h3>
          <ul className="mt-5 space-y-3 text-[15px] leading-snug text-ink/80">
            {certificationsData.map((cert, index) => (
              <li key={index} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-bronze" />
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Contact Section Component
// No email or phone lives in this repo. Messages go through a Netlify Form
// (declared in public/index.html) and arrive in the owner's inbox.
const LINKEDIN_URL = 'https://www.linkedin.com/in/hubert-torres-pozo/';

function encodeForm(data) {
  return Object.keys(data)
    .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k]))
    .join('&');
}

function ContactSection() {
  const [status, setStatus] = useState('idle');
  const [fields, setFields] = useState({ name: '', email: '', message: '', 'bot-field': '' });

  const onChange = (e) => setFields({ ...fields, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeForm({ 'form-name': 'contact', ...fields }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      setFields({ name: '', email: '', message: '', 'bot-field': '' });
    } catch (err) {
      setStatus('error');
    }
  };

  const input =
    'mt-2 w-full rounded-md border border-white/20 bg-white/5 px-4 py-3 text-base text-white placeholder-white/40 focus:border-petrol-light focus:outline-none';
  const label = 'font-mono text-xs uppercase tracking-[0.12em] text-white/60';

  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="rounded-3xl bg-ink p-8 text-white sm:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.12em] text-petrol-light">05 / Contact</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">Contact Me</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">
          Based in Austin, TX. Open to Senior AI Engineer and AI-focused Data Engineering roles,
          remote or hybrid. Send me a message here or reach out on LinkedIn.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
          {status === 'sent' ? (
            <p role="status" className="text-lg text-petrol-light">
              Thanks. Your message was sent and I will reply soon.
            </p>
          ) : (
            <form name="contact" method="POST" onSubmit={onSubmit} className="grid max-w-xl gap-5">
              <p className="hidden">
                <label>
                  Do not fill this out: <input name="bot-field" value={fields['bot-field']} onChange={onChange} />
                </label>
              </p>
              <label className={label}>
                Name
                <input name="name" required value={fields.name} onChange={onChange} className={input} />
              </label>
              <label className={label}>
                Your email
                <input name="email" type="email" required value={fields.email} onChange={onChange} className={input} />
              </label>
              <label className={label}>
                Message
                <textarea name="message" required rows={4} value={fields.message} onChange={onChange} className={input} />
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="min-h-[44px] rounded-md bg-petrol-light px-6 font-semibold text-ink transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </button>
                {status === 'error' && (
                  <span role="alert" className="text-sm text-white/80">
                    Something went wrong. Please try LinkedIn instead.
                  </span>
                )}
              </div>
            </form>
          )}

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-petrol-light/50 px-6 font-mono text-sm text-petrol-light transition-colors hover:bg-petrol-light/10"
          >
            Message me on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-5 py-10 text-center sm:px-8">
      <p className="font-mono text-xs text-muted">&copy; 2026 Hubert Torres Pozo. All rights reserved.</p>
    </footer>
  );
}

export default App;
