import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';

type HeroProps = { onNavigate: (id: string) => void };

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="hero section" id="home">
      <div className="hero__ambient hero__ambient--one" />
      <div className="hero__ambient hero__ambient--two" />
      <div className="hero__eyebrow" data-reveal><span className="availability-dot" /> Portfolio / 2026 <span className="hero__eyebrow-line" /></div>
      <div className="hero__content">
        <p className="hero__overline" data-reveal>Computer Science Engineer | AI/ML & Software Developer <Sparkles size={13} /></p>
        <h1 data-hero-title>Hello, I’m <em>Mithal.</em></h1>
        <p className="hero__lede" data-reveal>Building intelligent systems, scalable applications<br />and technology-driven solutions for real-world problems.</p>
        <p className="hero__intro" data-reveal>I’m a final-year Computer Science Engineering student at RV University with hands-on experience in backend development, artificial intelligence, machine learning, and computer vision. I enjoy engineering end-to-end applications, building intelligent systems, and solving practical problems through technology.</p>
        <div className="hero__actions" data-reveal>
          <button className="button button--primary" type="button" onClick={() => onNavigate('work')}>Explore my work <ArrowRight size={15} /></button>
          <button className="button button--quiet" type="button" onClick={() => onNavigate('contact')}>Get in touch <ArrowRight size={15} /></button>
        </div>
      </div>
      <button className="hero__scroll" type="button" onClick={() => onNavigate('about')} data-reveal><span>Scroll to explore</span><ArrowDown size={14} /></button>
      <div className="hero__coordinates" aria-hidden="true"><span>12° 58' N</span><span>77° 35' E</span></div>
    </section>
  );
}
