import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { achievements, experience } from '@/data/portfolio';

export function Experience() {
  return (
    <section className="section journey-section" id="journey">
      <SectionHeading number="04" label="JOURNEY" title="Experience and milestones." intro="The places, people, and questions that keep the work moving." />
      <div className="timeline">{experience.map((entry) => <article className="timeline-item" key={`${entry.year}-${entry.role}`} data-reveal><div className="timeline-item__year">{entry.year}</div><div className="timeline-item__marker"><span /></div><div className="timeline-item__content"><p>{entry.organisation} · {entry.location}</p><h3>{entry.role}</h3><span>{entry.description}</span></div><ArrowUpRight className="timeline-item__icon" size={17} /></article>)}</div>
      <p className="section-kicker" data-reveal>ACHIEVEMENTS &amp; CERTIFICATIONS</p>
      <div className="timeline">{achievements.map((entry) => <article className="timeline-item" key={entry.title} data-reveal><div className="timeline-item__year">{entry.year ?? ''}</div><div className="timeline-item__marker"><span /></div><div className="timeline-item__content"><p>{entry.category}</p><h3>{entry.title}</h3><span>{entry.description}</span></div><ArrowUpRight className="timeline-item__icon" size={17} /></article>)}</div>
    </section>
  );
}
