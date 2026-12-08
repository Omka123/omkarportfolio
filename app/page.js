"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./theme-toggle";
import PortfolioEffects from "./portfolio-effects";
import { profile as p } from "../data/profile";

const filters = ["All", "ASP.NET", "SQL Server", "React", "Next.js", "Node.js"];
const clean = (text) => text.replace(/â€“/g, "–");

function Heading({ label, title, text }) {
  return <div className="section-heading"><p className="eyebrow">{label}</p><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function Preview({ variant = 1, project = p.projects[variant] }) {
  if (project?.image) {
    return <div className="project-screenshot"><img src={project.image} alt={project.imageAlt || `${project.name} screenshot`} width={1357} height={596} loading="eager" onError={event => { event.currentTarget.style.display = "none"; event.currentTarget.parentElement.dataset.unavailable = "true"; }} onLoad={event => { event.currentTarget.style.display = "block"; delete event.currentTarget.parentElement.dataset.unavailable; }}/></div>;
  }
  return <div className={`preview preview-${Math.min(variant, 2)}`} aria-label="Illustrative project interface">
    <div className="preview-bar"><span/><span/><span/><small>INTERFACE CONCEPT</small></div>
    <div className="mini-app"><aside><b> {variant === 0 ? "W / R" : "workspace."}</b><i/><i/><i/><i/></aside><div className="mini-content"><div className="mini-heading">{(["Find your next ride", "Operations overview", "Business overview"][variant] || "Portfolio overview")}<span>Overview</span></div><div className="mini-stats"><div/><div/><div/></div><div className="mini-chart">{[38, 65, 47, 82, 61, 90, 74, 98, 82, 110, 94, 125].map((height, i) => <span key={i} style={{ height: `${height / 1.7}px` }}/>)}</div><div className="mini-table"><i/><i/><i/></div></div></div>
  </div>;
}

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [tab, setTab] = useState("Skills");
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.section, .impact').forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  const projects = p.projects.filter(project => filter === "All" || project.stack.includes(filter));
  function sendMessage(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(`Portfolio inquiry from ${data.get("name")}`)}&body=${encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")}\nEmail: ${data.get("email")}`)}`;
  }
  return <main id="top">
    <PortfolioEffects/>
    <header className="site-header"><div className="container header-inner"><a className="brand" href="#top"><span className="monogram">&lt;OP<span>/&gt;</span></span><span>{p.name}<small>.NET & MERN Developer</small></span></a><ThemeToggle/><button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>Menu</button><nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">{["Projects", "Skills", "Experience", "Contact"].map(name => <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{name}</a>)}<a className="nav-resume" href={p.resume} download>Resume</a></nav></div></header>
    <div className="container">
      <section className="hero"><div className="hero-copy"><div className="hero-meta"><span className="availability"><i/>Open to new roles</span><span>{p.location}</span></div><p className="developer-greeting">Hello, I?m Omkar.</p><h1>I build with .NET.<br/>And for the web.<br/><span>Let?s talk code.</span></h1><p className="hero-intro">I’m Omkar, a full-stack developer building business software that works as hard as you do.</p><p className="hero-description">From logistics and ERP platforms to modern web experiences. I turn complex workflows into fast, dependable products with .NET, MERN and Next.js.</p><div className="actions"><a className="button primary" href="#projects">Explore my work</a><a className="button secondary" href="#contact">Let’s collaborate</a><a className="text-link" href={p.resume} download>Download resume</a></div><div className="hero-footnote"><span>Built for real business.</span><span>Designed for people.</span></div></div>
        <aside className="code-window" aria-label="Developer profile"><div className="code-titlebar"><span className="code-dots" aria-hidden="true"><i/><i/><i/></span><span>omkar.config.js</span><small>JavaScript</small></div><pre><code><span className="code-comment">// A little about the developer</span>{"\n"}<span className="code-keyword">const</span> developer = {"{"}{"\n"}  name: <span className="code-string">"Omkar Prajapati"</span>,{"\n"}  location: <span className="code-string">"Mumbai, India"</span>,{"\n"}  focus: [{"\n"}    <span className="code-string">".NET &amp; SQL Server"</span>,{"\n"}    <span className="code-string">"React &amp; Next.js"</span>,{"\n"}    <span className="code-string">"Business applications"</span>{"\n"}  ],{"\n"}  openToWork: <span className="code-keyword">true</span>{"\n"}{"}"};</code></pre><div className="terminal-footer"><span aria-hidden="true">$</span> ready to build<span className="terminal-caret" aria-hidden="true"/></div></aside>
      </section>
      <dl className="impact">{p.stats.map(stat => <div key={stat.label}><dt>{stat.value}</dt><dd>{stat.label}</dd></div>)}</dl>
      <section id="projects" className="section"><Heading label="SELECTED WORK" title="Built to solve real problems." text="Explore a project to see its screenshots, features and technology."/><div className="filters" aria-label="Filter projects by technology">{filters.map(item => <button key={item} aria-pressed={filter === item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="project-grid">{projects.map(project => <article className="project-card" id={`project-${project.name.toLowerCase().replaceAll(" ", "-")}`} key={project.name}><a className="project-preview-link" href={`/work/${project.name.toLowerCase().replaceAll(" ", "-")}`} aria-label={`View ${project.name}`}><Preview variant={p.projects.indexOf(project)}/></a><div className="project-content"><p className="project-kind">{project.kind}</p><h3>{project.name}</h3><p>{project.points[0]}</p><div className="tags">{project.stack.split(", ").slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}</div><a className="project-view-link" href={`/work/${project.name.toLowerCase().replaceAll(" ", "-")}`}>View project <span>Case study</span></a></div></article>)}</div><a className="all-projects-link" href="/work">Browse all case studies</a></section>
      <section id="skills" className="section"><Heading label="CAPABILITIES" title="The right tools. Solid foundations." text="A practical stack for building and maintaining software that lasts."/><div className="skills-layout"><div className="panel"><div className="tabs" aria-label="Capability categories">{["Skills", "Tools", "Education"].map(item => <button key={item} className={tab === item ? "active" : ""} aria-pressed={tab === item} onClick={() => setTab(item)}>{item}</button>)}</div><div className="skill-list" key={tab}>{tab === "Education" ? p.education.map(item => <div className="skill-row" key={item.title}><h3>{item.title}</h3><p>{item.place}</p><small>{clean(item.period)}</small></div>) : p.skills.filter(item => tab === "Tools" ? item.group === "Tools" : item.group !== "Tools").map(item => <div className="skill-row" key={item.group}><h3>{item.group}</h3><p>{item.items}</p></div>)}</div></div><div className="principles"><article><span className="principle-icon">&lt;/&gt;</span><div><h3>Clean interfaces</h3><p>Responsive experiences with clear workflows and thoughtful details.</p></div></article><article><span className="principle-icon">↯</span><div><h3>Performance matters</h3><p>Faster queries, optimized APIs and screens that keep up with real data.</p></div></article><article><span className="principle-icon">✓</span><div><h3>Reliability by design</h3><p>Maintainable code, predictable state and validation you can depend on.</p></div></article></div></div></section>
      <section className="section"><Heading label="HOW I CAN HELP" title="From idea to everyday operations."/><div className="service-grid">{[["Business applications", "Dashboards, ERP, CRM and logistics platforms built around your team’s workflow."], ["APIs & integrations", "RESTful services and connected systems with clear, dependable data flows."], ["Reporting & data", "SQL-backed reporting, business insights and efficient data retrieval."], ["Performance tuning", "Query optimization, backend improvements and smoother user experiences."]].map(([title, description]) => <article className="service" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div></section>
      <section id="experience" className="section"><Heading label="THE JOURNEY" title="Experience that makes a difference." text="Hands-on engineering, from frontend details to production systems."/><div className="timeline">{p.experience.map((item, i) => <article key={item.company}><div className="timeline-date">{clean(item.period)}{i === 0 && <span className="tag">Current role</span>}</div><div className="timeline-content"><h3>{item.title}</h3><p className="company">{item.company} <span>· {item.place}</span></p><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></div></article>)}</div></section>
      <section className="section faq-section"><Heading label="A FEW DETAILS" title="Good questions. Clear answers."/><div className="faq">{[["What kind of work do you do?", "I build full-stack business applications, including logistics, ERP and CRM systems. I also work on modern web products with React and Next.js."], ["Do you work on both frontend and backend?", "Yes. My experience spans React and Next.js interfaces, .NET and Node.js APIs, SQL Server databases and performance optimization."], ["How can we discuss an opportunity?", "Email me or use the form below to draft a message in your email app. You can also download my resume for a detailed overview of my experience."]].map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></section>
      <section id="contact" className="section contact-section"><div><p className="eyebrow">LET’S CONNECT</p><h2>Have something<br/><span>in mind?</span></h2><p>Hiring for a .NET, MERN or Next.js role, or have a product to build? Let’s talk.</p><a className="contact-email" href={`mailto:${p.email}`}>{p.email}</a><a className="contact-phone" href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a><p className="contact-location">Based in {p.location}</p></div><form className="panel contact-form" onSubmit={sendMessage}><h3>Start a conversation</h3><p>Tell me about your project or opportunity.</p><div className="form-row"><label>Your name<input name="name" autoComplete="name" placeholder="Alex Morgan" required maxLength={100}/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="alex@company.com" required/></label></div><label>What are you working on?<textarea name="message" rows={4} placeholder="A little about your project, team or opportunity…" required maxLength={5000}/></label><button className="button primary" type="submit">Compose email</button><small>Opens your email app with your message ready to send.</small></form></section>
      <footer><a href="#top" className="footer-brand">{p.name}<span>.</span></a><p>© {new Date().getFullYear()} · Built with care, in Mumbai.</p><a href="#top">Back to top</a></footer>
    </div>
  </main>;
}
