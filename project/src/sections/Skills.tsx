import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { skillGroups } from '@/data/portfolio';

export function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <SectionHeading number="02" label="EXPERTISE" title="Things I work with." intro="A practical toolkit across backend engineering, AI, and intelligent systems." />
      <div className="skills-list">
        {skillGroups.map((group, groupIndex) => <div className="skill-row" key={group.label} data-reveal><div className="skill-row__label"><span>0{groupIndex + 1}</span><h3>{group.label}</h3></div><div className="skill-row__items">{group.items.map((item) => <span className="skill-chip" key={item}>{item}<ArrowUpRight size={12} /></span>)}</div></div>)}
      </div>
    </section>
  );
}
