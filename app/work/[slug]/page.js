import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "../../../data/profile";
import ThemeToggle from "../../theme-toggle";
import ProjectImage from "../../project-image";

const slugFor = project => project.name.toLowerCase().replaceAll(" ", "-");
export function generateStaticParams() { return profile.projects.map(project => ({ slug: slugFor(project) })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = profile.projects.find(item => slugFor(item) === slug);
  return { title: `${project?.name || "Project"} | Omkar Prajapati` };
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = profile.projects.find(item => slugFor(item) === slug);
  if (!project) notFound();
  const next = profile.projects[(profile.projects.indexOf(project) + 1) % profile.projects.length];
  return <main className="work-page"><div className="container">
    <header className="work-header"><Link href="/" className="footer-brand">Omkar Prajapati<span>.</span></Link><ThemeToggle/></header>
    <Link href="/work" className="work-back">All projects</Link>
    <div className="work-introduction"><p className="eyebrow">{project.kind}</p><h1>{project.name}</h1><p>{project.points[0]}</p><div className="tags">{project.stack.split(", ").map(tech => <span key={tech}>{tech}</span>)}</div></div>
    <ProjectImage project={project}/>
    <div className="work-story"><section><p className="eyebrow">PROJECT DETAILS</p><h2>What went into it</h2><ul>{project.points.map(point => <li key={point}>{point}</li>)}</ul></section><aside><h2>Technology</h2><ul>{project.stack.split(", ").map(tech => <li key={tech}>{tech}</li>)}</ul><Link href={`mailto:${profile.email}`} className="button primary">Discuss a similar project</Link></aside></div>
    <div className="next-project"><p className="eyebrow">NEXT PROJECT</p><Link href={`/work/${slugFor(next)}`}>{next.name}</Link></div>
    <footer><Link href="/#projects">Back to portfolio</Link><Link href="/work">All projects</Link></footer>
  </div></main>;
}
