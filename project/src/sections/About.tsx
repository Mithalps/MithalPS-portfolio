import { ArrowUpRight, MapPin } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import mithalPortrait from "../../images/mithal-portfolio.png";

export function About() {
  return (
    <section className="section about-section" id="about">
      <SectionHeading
        number="01"
        label="ABOUT"
        title="A little about me."
        intro="Engineering useful systems with intelligence and care."
      />

      <div className="about-grid">
        <div className="about-copy" data-reveal>
          <p className="lead-copy">
            I’m Mithal, a Computer Science Engineering student at RV
            University, Bengaluru, graduating in 2027.
          </p>

          <p>
            My experience spans software engineering, artificial intelligence,
            machine learning, computer vision, and data analytics. Through
            internships, research, and independent projects, I’ve worked on
            applications ranging from aerospace document intelligence and
            satellite data analysis to agentic AI systems and real-time
            computer vision.
          </p>

          <p>
            I’m particularly interested in backend engineering, AI-powered
            applications, RAG pipelines, and building reliable systems that
            translate complex technical ideas into practical solutions. I enjoy
            working across the development lifecycle — understanding problems,
            designing architectures, integrating technologies, and building
            functional end-to-end applications.
          </p>

          <a className="text-link" href="#contact">
            More about my journey <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="about-visual" data-reveal>
          <div className="about-visual__frame">
            <img
                src={mithalPortrait}
                alt="Mithal – Computer Science Engineering student"
            />

            <div className="about-visual__stamp">
              MPS
              <br />
              <span>BLR / 26</span>
            </div>
          </div>

          <div className="info-panel">
            <div>
              <MapPin size={14} />
              <span>Bengaluru, India</span>
            </div>

            <dl>
              <div>
                <dt>Education</dt>
                <dd>B.Tech Computer Science & Engineering</dd>
              </div>

              <div>
                <dt>University</dt>
                <dd>RV University</dd>
              </div>

              <div>
                <dt>Graduation</dt>
                <dd>2027 · CGPA 7.9/10</dd>
              </div>

              <div>
                <dt>Interests</dt>
                <dd>Software · AI/ML · agents · RAG · vision</dd>
              </div>

              <div>
                <dt>Exploring</dt>
                <dd>Backend engineering & scalable intelligent applications</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
