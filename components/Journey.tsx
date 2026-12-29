"use client";

import {
  Award,
  Briefcase,
  Calendar,
  Download,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { CONTACT } from "@/lib/content";
import { useSite } from "./SiteProvider";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { StarBurst } from "./icons";

export function Journey() {
  const { content, lang } = useSite();
  const j = content.journey;
  const ar = lang === "ar";

  return (
    <section id="journey" className="section journey">
      <span className="jr-watermark" aria-hidden="true">
        {ar ? "المسيرة" : "JOURNEY"}
      </span>
      <div className="container-x">
        <SectionHeading
          eyebrow={j.eyebrow}
          title={j.title}
          accent={j.titleAccent}
          subtitle={j.subtitle}
        />

        <div className="journey-grid">
          {/* Experience */}
          <Reveal className="jr-cell jr-cell--exp" y={30}>
            <article className="jr-card glass jr-exp">
              <span className="jr-exp-glow" aria-hidden="true" />
              <div className="jr-card-head">
                <span className="jr-icon jr-icon--lime">
                  <Briefcase size={19} />
                </span>
                <span className="jr-card-label mono-label">{j.experienceTitle}</span>
                <span className="jr-badge jr-badge--lime">{j.work.badge}</span>
              </div>

              <div className="jr-exp-body">
                <span className="jr-index mono-label">01</span>
                <h3 className="jr-role">{j.work.role}</h3>
                <p className="jr-org">{j.work.company}</p>
                <div className="jr-meta">
                  <span>
                    <MapPin size={14} />
                    {j.work.location}
                  </span>
                  <span>
                    <Calendar size={14} />
                    {j.work.period}
                  </span>
                </div>

                <ul className="jr-bullets">
                  {j.work.bullets.map((bullet) => (
                    <li key={bullet}>
                      <span className="jr-bullet-dot" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="jr-exp-foot" aria-hidden="true">
                <span className="mono-label">Flutter</span>
                <span className="mono-label">REST API</span>
                <span className="mono-label">Performance</span>
              </div>
            </article>
          </Reveal>

          {/* Education */}
          <Reveal className="jr-cell jr-cell--edu" y={30} delay={0.08}>
            <article className="jr-card glass jr-edu">
              <div className="jr-card-head">
                <span className="jr-icon jr-icon--cyan">
                  <GraduationCap size={19} />
                </span>
                <span className="jr-card-label mono-label">{j.educationTitle}</span>
                <span className="jr-badge jr-badge--cyan">{j.education.badge}</span>
              </div>

              <div className="jr-edu-body">
                <h3 className="jr-degree">{j.education.degree}</h3>
                <p className="jr-school">{j.education.school}</p>
                <div className="jr-meta">
                  <span>
                    <MapPin size={14} />
                    {j.education.place}
                  </span>
                  <span>
                    <Calendar size={14} />
                    {j.education.period}
                  </span>
                </div>
              </div>

              <div className="jr-edu-art" aria-hidden="true">
                <span className="jr-edu-ring" />
                <span className="jr-edu-cap">
                  <GraduationCap size={26} />
                </span>
                <span className="jr-edu-tag mono-label">BSc · CS</span>
              </div>
            </article>
          </Reveal>

          {/* Certifications */}
          <Reveal className="jr-cell jr-cell--certs" y={30}>
            <article className="jr-card glass jr-certs">
              <div className="jr-card-head">
                <span className="jr-icon jr-icon--violet">
                  <Award size={19} />
                </span>
                <span className="jr-card-label mono-label">{j.certificationsTitle}</span>
                <span className="jr-count mono-label">0{j.certifications.length}</span>
              </div>

              <ol className="jr-cert-list">
                {j.certifications.map((cert, i) => (
                  <li className="jr-cert" key={`${cert.title}-${i}`}>
                    <span className="jr-cert-num mono-label">0{i + 1}</span>
                    <span className="jr-cert-copy">
                      <strong>{cert.title}</strong>
                      <small>{cert.issuer}</small>
                    </span>
                    <span className="jr-cert-period mono-label">{cert.period}</span>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          {/* CV card */}
          <Reveal className="jr-cell jr-cell--cv" y={30} delay={0.08}>
            <article className="jr-cv">
              <StarBurst className="jr-cv-star" />
              <div className="jr-cv-copy">
                <span className="mono-label jr-cv-kicker">{j.cvCard.kicker}</span>
                <h3>{j.cvCard.title}</h3>
                <p>{j.cvCard.sub}</p>
              </div>
              <div className="jr-cv-foot">
                <a href={CONTACT.cv} download className="btn btn-ink jr-cv-btn">
                  <Download />
                  {j.cvCard.cta}
                </a>
                <span className="mono-label jr-cv-file">PDF · 1 page</span>
              </div>
              <div className="jr-cv-sheet" aria-hidden="true">
                <span className="jr-cv-sheet-fold" />
                <span className="jr-cv-sheet-tag">CV</span>
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
