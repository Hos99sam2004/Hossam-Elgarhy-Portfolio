"use client";

import { ArrowUpRight, Download, Sparkles } from "lucide-react";
import { CONTACT } from "@/lib/content";
import { useSite } from "./SiteProvider";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { StarBurst } from "./icons";

export function About() {
  const { content, lang } = useSite();
  const a = content.about;

  return (
    <section id="about" className="section about">
      <div className="container-x">
        <SectionHeading eyebrow={a.eyebrow} title={a.title} accent={a.titleAccent} />

        <div className="about-grid">
          <Reveal className="about-visual" y={36}>
            <div className="about-photo-card">
              <span className="about-tape" aria-hidden="true" />
              <div className="about-photo-frame">
                <img
                  src="/images/hossam.jpg"
                  alt={lang === "ar" ? "حسام محمد فاروق الجارحي" : "Hossam Mohammed Farouk Elgarhy"}
                  width={660}
                  height={825}
                  loading="lazy"
                />
                <span className="about-photo-shade" aria-hidden="true" />
                <span className="about-kicker mono-label">{a.photoKicker}</span>
                <div className="about-nameplate glass">
                  <strong dir="ltr">Hossam.</strong>
                  <span>{a.photoCard}</span>
                </div>
              </div>

              <div className="about-badge">
                <span>{a.photoBadge}</span>
                <StarBurst />
              </div>

              <div className="about-float glass" dir="ltr" aria-hidden="true">
                <BrandFlutter />
                <div>
                  <strong>Flutter Developer</strong>
                  <small>Mobile · Web · Desktop</small>
                </div>
              </div>
            </div>
            <span className="about-blob" aria-hidden="true" />
            <span className="about-dots" aria-hidden="true" />
          </Reveal>

          <div className="about-copy">
            <Reveal>
              <p className="about-p about-p--lead">{a.p1}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="about-p">{a.p2}</p>
            </Reveal>

            <div className="about-facts">
              {a.facts.map((fact, i) => (
                <Reveal key={fact.label} delay={0.1 + i * 0.06}>
                  <div className={`about-fact glass fact-${i}`}>
                    <strong>{fact.value}</strong>
                    <span>{fact.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="about-chips">
                {a.chips.map((chip) => (
                  <span className="about-chip" key={chip}>
                    <Sparkles size={13} strokeWidth={2.2} />
                    {chip}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <div className="about-cta">
                <a href={CONTACT.cv} download className="btn btn-lime">
                  <Download />
                  {a.cvCta}
                </a>
                <a href="#journey" className="hero-text-link">
                  {lang === "ar" ? "شوف المسيرة" : "See my journey"}
                  <ArrowUpRight />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function BrandFlutter() {
  const url = 'url("/icons/flutter.svg")';
  return (
    <span
      className="brand-icon about-float-icon"
      aria-hidden="true"
      style={{ WebkitMaskImage: url, maskImage: url }}
    />
  );
}
