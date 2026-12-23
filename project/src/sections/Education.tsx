import { GraduationCap } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { education } from '@/data/portfolio';

export function Education() {
  return (
    <section className="section education-section" id="education">
      <SectionHeading number="05" label="EDUCATION" title="Education." />
      {education.map((entry) => <div className="education-card" data-reveal key={entry.institution}><div className="education-card__icon"><GraduationCap size={19} /></div><div className="education-card__main"><p>{entry.period}</p><h3>{entry.institution}</h3><span>{entry.qualification}{entry.specialisation ? ` · ${entry.specialisation}` : ''}</span></div><div className="education-card__coursework"><p>Academic details</p><div><span>{entry.location}</span><span>{entry.score}</span></div></div></div>)}
    </section>
  );
}
