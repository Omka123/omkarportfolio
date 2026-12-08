"use client";

export default function ProjectImage({ project }) {
  if (!project.image) return <div className="work-image-placeholder">{project.kind}</div>;
  return <div className="work-image"><img src={project.image} alt={project.imageAlt || project.name} width={1365} height={600} onError={event => { event.currentTarget.hidden = true; event.currentTarget.parentElement.dataset.unavailable = "true"; }} onLoad={event => { event.currentTarget.hidden = false; delete event.currentTarget.parentElement.dataset.unavailable; }}/><p className="work-image-missing">Screenshot not available yet</p></div>;
}
