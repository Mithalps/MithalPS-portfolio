import { ArrowDownRight } from 'lucide-react';
import { ProjectCard } from '@/components/ProjectCard';
import { SectionHeading } from '@/components/SectionHeading';
import { projects } from '@/data/portfolio';

export function Projects() {
  return (
    <section className="section projects-section" id="work">
      <SectionHeading number="03" label="SELECTED WORK" title="Selected projects." intro="End-to-end systems built around practical problems and intelligent workflows." />
      <div className="projects-list">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
      <div className="projects-note" data-reveal><span>More work is taking shape</span><ArrowDownRight size={16} /></div>
    </section>
  );
}
