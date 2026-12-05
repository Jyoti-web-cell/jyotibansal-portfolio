import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Boxes,
  Braces,
  Database,
  Github,
  Linkedin,
  Mail,
  Menu,
  Network,
  Play,
  Workflow,
  Youtube,
} from "lucide-react";

const projects = [
  {
    number: "01",
    category: "ENTERPRISE INTEGRATION",
    title: "SAP BTP + Workato",
    description:
      "Designed and tested a REST-based integration flow to retrieve SAP S/4HANA Business Partner records and land the response in a Workato data table. The POC included endpoint configuration, response handling and retry/error-path validation.",
    tags: ["SAP BTP", "REST API", "Workato"],
    icon: Network,
  },
  {
    number: "02",
    category: "DATA & SYSTEMS",
    title: "IFS → Snowflake → Unanet",
    description:
      "A one-way batch integration pattern connecting IFS source data to curated Snowflake consumption datasets, then using Workato to prepare downstream Unanet records. The work includes source-to-target analysis, data mapping considerations and API connectivity exploration.",
    tags: ["Snowflake", "Workato", "Unanet"],
    icon: Database,
  },
  {
    number: "03",
    category: "GENERATIVE AI",
    title: "RAG & Agentic AI",
    description:
      "A growing set of technical explorations covering document chunking, embeddings, vector and hybrid retrieval, grounded responses, evaluation metrics and agentic workflow patterns.",
    tags: ["RAG", "LLMs", "AI Agents"],
    icon: BrainCircuit,
  },
];

const focusAreas = [
  {
    icon: Workflow,
    title: "Integration Architecture",
    text: "Connecting enterprise applications, APIs and business processes through reliable integration patterns.",
  },
  {
    icon: Database,
    title: "Data Integration & Modernisation",
    text: "Exploring data flows, operational readiness, modern data platforms and integration-led transformation.",
  },
  {
    icon: BrainCircuit,
    title: "AI Agents & RAG",
    text: "Building understanding of grounded AI solutions, agentic workflows and practical enterprise use cases.",
  },
  {
    icon: Boxes,
    title: "Enterprise Automation",
    text: "Using platforms such as Workato to orchestrate applications, data and business operations.",
  },
];

const resources = [
  {
    label: "LEARNING SERIES",
    title: "Data Ops, Integration & Modernisation",
    text: "A practical learning journey through the foundations of modern enterprise data architecture.",
    href: "https://www.linkedin.com/in/jyotibansal9aug",
    action: "Read on LinkedIn",
  },
  {
    label: "VIDEO TUTORIALS",
    title: "Workato & Technology",
    text: "Walkthroughs and explainers on automation, integrations, APIs and emerging technologies.",
    href: "https://www.youtube.com/@jyotibansal-techtalk",
    action: "Watch on YouTube",
  },
  {
    label: "COMMUNITY & POCS",
    title: "TalentXM AI POC Library",
    text: "Explore proof-of-concept work and practical technology initiatives from TalentXM AI.",
    href: "https://www.talentxm.ai/poc-library",
    action: "Explore the library",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Jyoti Bansal home">
          <span className="brand-mark">JB</span>
          <span>JYOTI BANSAL<span className="brand-dot">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#focus">Expertise</a>
          <a href="#work">Projects</a>
          <a href="#resources">Resources</a>
          <a className="nav-contact" href="#contact">Let&apos;s connect <ArrowUpRight size={15} /></a>
        </nav>
        <a className="mobile-contact" href="#contact" aria-label="Contact"><Mail size={19} /></a>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> INTEGRATION · DATA · AI</div>
          <h1>Building connected<span className="gradient-text">,</span><br />intelligent enterprises<span className="gradient-text">.</span></h1>
          <p className="hero-lede">
            I&apos;m Jyoti Bansal. I explore how enterprise integration, modern data
            platforms and AI-powered automation come together to solve real business problems.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button button-ghost" href="#about">More about me <ArrowDownRight size={17} /></a>
          </div>
          <div className="hero-socials">
            <a href="https://www.linkedin.com/in/jyotibansal9aug" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a href="https://www.youtube.com/@jyotibansal-techtalk" target="_blank" rel="noreferrer"><Youtube size={18} /> YouTube</a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Abstract illustration of connected data systems">
          <div className="visual-glow" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="visual-core"><BrainCircuit size={48} strokeWidth={1.25} /></div>
          <div className="node node-top"><Braces size={19} /><span>APIs</span></div>
          <div className="node node-right"><Database size={19} /><span>DATA</span></div>
          <div className="node node-bottom"><Workflow size={19} /><span>FLOW</span></div>
          <div className="node node-left"><Network size={19} /><span>SYSTEMS</span></div>
          <div className="visual-caption"><span className="caption-line" /> CONNECTING WHAT MATTERS</div>
        </div>
        <div className="hero-bottom-note"><span>01 / 04</span><span>SCROLL TO EXPLORE</span><span className="note-line" /></div>
      </section>

      <section className="intro-band">
        <div className="section-shell intro-inner">
          <p>MY PROFESSIONAL INTERESTS</p>
          <div className="interest-list">
            <span>Integration Architecture</span><i />
            <span>Data Modernisation</span><i />
            <span>AI & Automation</span><i />
            <span>Enterprise Solutions</span>
          </div>
        </div>
      </section>

      <section className="section-shell section-block" id="about">
        <div className="section-heading">
          <span className="section-index">01 — ABOUT</span>
          <h2>Curious about systems.<br /><span className="muted-heading">Focused on meaningful solutions.</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-profile-card">
            <div className="profile-photo-frame" role="img" aria-label="Portrait of Jyoti Bansal">
              <span className="profile-photo-fallback">JB</span>
            </div>
            <div className="profile-caption">
              <strong>Jyoti Bansal</strong>
              <span>Integration · Data · AI</span>
            </div>
          </div>
          <div className="about-body">
            <p>
              My work and learning journey span enterprise automation, application
              integration, APIs, data platforms and emerging AI capabilities. I enjoy
              breaking down complex concepts, documenting implementation journeys and
              turning ideas into practical proofs of concept.
            </p>
            <p>
              This space brings together selected projects, technical explorations and
              learning resources. It is a living portfolio — evolving as I build,
              experiment and share.
            </p>
            <a className="text-link" href="https://www.linkedin.com/in/jyotibansal9aug" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="focus-section" id="focus">
        <div className="section-shell section-block">
          <div className="section-heading">
            <span className="section-index">02 — AREAS OF FOCUS</span>
            <h2>Where technology<br /><span className="muted-heading">meets business needs.</span></h2>
          </div>
          <div className="focus-grid">
            {focusAreas.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="focus-card" key={item.title}>
                  <div className="card-topline"><span>0{index + 1}</span><Icon size={23} /></div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="card-arrow"><ArrowUpRight size={17} /></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell section-block" id="work">
        <div className="section-heading heading-row">
          <div>
            <span className="section-index">03 — SELECTED WORK</span>
            <h2>Ideas into <span className="muted-heading">implementation.</span></h2>
          </div>
          <p className="heading-aside">A selection of technical explorations and architecture work. Some details are intentionally high-level.</p>
        </div>
        <div className="projects-list">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <article className="project-row" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-icon"><Icon size={25} /></div>
                <div className="project-main">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <span className="project-indicator"><ArrowUpRight size={20} /></span>
              </article>
            );
          })}
        </div>
        <p className="project-disclaimer">Project summaries are shared for portfolio and learning purposes. Client-specific information and confidential implementation details are not included.</p>
      </section>

      <section className="resources-section" id="resources">
        <div className="section-shell section-block">
          <div className="section-heading heading-row">
            <div>
              <span className="section-index">04 — LEARN & EXPLORE</span>
              <h2>Sharing what <span className="muted-heading">I learn.</span></h2>
            </div>
            <p className="heading-aside">Ideas, explainers and resources for people exploring enterprise technology.</p>
          </div>
          <div className="resource-grid">
            {resources.map((resource, index) => (
              <article className="resource-card" key={resource.title}>
                <span className="resource-index">0{index + 1} / {resource.label}</span>
                <h3>{resource.title}</h3>
                <p>{resource.text}</p>
                <a href={resource.href} target="_blank" rel="noreferrer">{resource.action} <ArrowUpRight size={16} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-shell contact-inner">
          <span className="section-index">05 — GET IN TOUCH</span>
          <h2>Have an idea worth<br /><span className="gradient-text">connecting?</span></h2>
          <p>Open to meaningful conversations around integration, data, AI, automation and technology collaboration.</p>
          <a className="button button-primary" href="mailto:jyoti.bansal@blocktxm.com">Start a conversation <Mail size={17} /></a>
          <div className="contact-socials">
            <a href="https://www.linkedin.com/in/jyotibansal9aug" target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            <a href="https://www.youtube.com/@jyotibansal-techtalk" target="_blank" rel="noreferrer"><Youtube size={19} /> YouTube</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand" href="#home"><span className="brand-mark">JB</span><span>JYOTI BANSAL<span className="brand-dot">.</span></span></a>
        <p>Built around curiosity, connection and continuous learning.</p>
        <span>© {new Date().getFullYear()} Jyoti Bansal</span>
      </footer>
    </main>
  );
}