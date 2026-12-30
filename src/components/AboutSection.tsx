import { Briefcase, GraduationCap, Wrench } from 'lucide-react';
import type { SiteConfig } from '../types/site';

interface AboutSectionProps {
  about: SiteConfig['about'];
}

export function AboutSection({ about }: AboutSectionProps) {
  return (
    <section id="about" className="section section-divider">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{about.sectionLabel}</span>
          <h2 className="section-title">{about.title}</h2>
        </div>

        <div className="about-grid">
          {/* 左侧：个人叙述与理念 */}
          <div>
            <p className="about-lead">{about.lead}</p>
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className="about-paragraph">
                {paragraph}
              </p>
            ))}

            <div className="principles-list">
              {about.principles.map((item) => (
                <article key={item.index} className="principle-card">
                  <span className="principle-index">{item.index}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* 右侧：经历时间线与能力矩阵 */}
          <div className="about-right">
            <div>
              <h3 className="subblock-title">
                <Briefcase size={15} />
                <span>研究历程与方向</span>
              </h3>
              <div className="timeline">
                {about.timeline.map((item) => (
                  <article key={`${item.period}-${item.organization}`} className="timeline-item">
                    <span className="timeline-dot" aria-hidden="true" />
                    <div className="timeline-meta">
                      <span className="timeline-period">{item.period}</span>
                      <span className="timeline-location">
                        {item.type === 'education' ? (
                          <GraduationCap size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
                        ) : null}
                        {item.location}
                      </span>
                    </div>
                    <h4 className="timeline-role">{item.role}</h4>
                    <p className="timeline-org">{item.organization}</p>
                    <p className="timeline-summary">{item.summary}</p>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h3 className="subblock-title">
                <Wrench size={15} />
                <span>能力与技术栈</span>
              </h3>
              <div className="skills-matrix">
                {about.skills.map((group) => (
                  <div key={group.category}>
                    <h4 className="skill-group-title">{group.category}</h4>
                    <div className="skill-pills">
                      {group.items.map((skill) => (
                        <span key={skill} className="skill-pill">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
