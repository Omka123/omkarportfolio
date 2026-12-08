import Link from "next/link";
import { profile } from "../../data/profile";
import ThemeToggle from "../theme-toggle";
import ProjectImage from "../project-image";

export const metadata = { title: "Projects & case studies | Omkar Prajapati" };

export default function Work() {
  return <main className="work-page"><div className="container">
    <header className="work-header"><Link href="/" className="footer-brand">Omkar Prajapati<span>.</span></Link><ThemeToggle/></header>
    <Link href="/#projects" className="work-back">Back to portfolio</Link>
    <div className="work-introduction"><p className="eyebrow">SELECTED WORK</p><h1>Projects & case studies</h1><p>A closer look at the applications I’ve worked on.</p></div>
    <div className="work-index">{profile.projects.map(project => <article key={project.name}><Link href={`/work/${project.name.toLowerCase().replaceAll(" ", "-")}`} aria-label={`View ${project.name}`}><ProjectImage project={project}/></Link><div><p className="eyebrow">{project.kind}</p><h2><Link href={`/work/${project.name.toLowerCase().replaceAll(" ", "-")}`}>{project.name}</Link></h2><p>{project.points[0]}</p><div className="tags">{project.stack.split(", ").map(tech => <span key={tech}>{tech}</span>)}</div><Link className="button secondary" href={`/work/${project.name.toLowerCase().replaceAll(" ", "-")}`}>View project</Link></div></article>)}</div>
    <footer><Link href="/">Back to portfolio</Link><Link href={`mailto:${profile.email}`}>Discuss a project</Link></footer>
  </div></main>;
}
