"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Download,
  Monitor,
  Smartphone,
  Globe,
} from "lucide-react";
import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/content";
import { useSite } from "./SiteProvider";
import { PhoneMockup } from "./PhoneMockup";
import { GitHubIcon, StarBurst } from "./icons";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingSticker({ words }: { words: string[] }) {
  const ringText = `${words.join(" • ")} • `;
  return (
    <div className="open-sticker" aria-hidden="true">
      <svg className="sticker-ring" viewBox="0 0 160 160">
        <defs>
          <path
            id="sticker-circle"
            d="M 80,80 m -58,0 a 58,58 0 1,1 116,0 a 58,58 0 1,1 -116,0"
          />
        </defs>
        <text>
          <textPath href="#sticker-circle" startOffset="0">
            {ringText}
          </textPath>
        </text>
      </svg>
      <span className="sticker-core">
        <StarBurst className="sticker-star" />
      </span>
    </div>
  );
}

export function Hero() {
  const { content, lang } = useSite();
  const h = content.hero;
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setStill(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-inner container-x">
        <div className="hero-copy">
          <motion.div
            className="hero-avail"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="avail-pill">
              <span className="dot-live" />
              {h.availability}
            </span>
          </motion.div>

          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.06 }}
          >
            <span className="greeting-line" />
            {h.greeting}
          </motion.p>

          <h1 className="hero-title">
            {h.title.map((line, i) => (
              <span className="hero-line-mask" key={i}>
                <motion.span
                  className={`hero-line ${line.accent ? "is-accent" : ""}`}
                  initial={{ y: "110%", rotate: 2 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.12 + i * 0.09 }}
                >
                  {line.accent ? <span className="accent-serif">{line.text}</span> : line.text}
                  {line.accent ? <StarBurst className="hero-title-star" /> : null}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.42 }}
          >
            {h.description}
          </motion.p>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.52 }}
          >
            <a href="#work" className="btn btn-lime">
              {h.ctaPrimary}
              <ArrowDown />
            </a>
            <a href={CONTACT.cv} download className="btn btn-ghost">
              <Download />
              {h.ctaSecondary}
            </a>
            <a href="#contact" className="hero-text-link">
              {h.ctaTertiary}
              <ArrowUpRight />
            </a>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.62 }}
          >
            {h.stats.map((stat, i) => (
              <div className="hero-stat" key={i}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="hero-stage">
          <div className="hero-canvas">
            <HeroScene still={still} />
          </div>
          <div className="hero-stage-glow" aria-hidden="true" />

          <motion.div
            className="phone-wrap"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease, delay: 0.25 }}
          >
            <PhoneMockup />
          </motion.div>

          <motion.a
            href="#work"
            className="float-card fc-live glass"
            initial={{ opacity: 0, x: -26, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.65 }}
          >
            <span className="fc-live-top">
              <span className="mono-label fc-kicker">
                <span className="dot-live" />
                {h.cards.live.kicker}
              </span>
              <ArrowUpRight size={16} />
            </span>
            <strong>{h.cards.live.title}</strong>
            <small>{h.cards.live.sub}</small>
            <span className="fc-spark" aria-hidden="true">
              <i style={{ height: "34%" }} />
              <i style={{ height: "55%" }} />
              <i style={{ height: "40%" }} />
              <i style={{ height: "72%" }} />
              <i style={{ height: "60%" }} />
              <i style={{ height: "92%" }} />
            </span>
          </motion.a>

          <motion.div
            className="float-card fc-stack glass"
            initial={{ opacity: 0, x: 26, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.78 }}
          >
            <span className="mono-label fc-kicker">{h.cards.stack.kicker}</span>
            <strong>{h.cards.stack.title}</strong>
            <div className="fc-platforms">
              <span>
                <Smartphone size={14} />
                {h.names.mobile}
              </span>
              <span>
                <Globe size={14} />
                {h.names.web}
              </span>
              <span>
                <Monitor size={14} />
                {h.names.desktop}
              </span>
            </div>
          </motion.div>

          <motion.div
            className="float-card fc-term glass"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.9 }}
            dir="ltr"
          >
            <span className="fc-term-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <code>
              <span className="fc-term-prompt">$</span> flutter run -d chrome
            </code>
            <span className="fc-term-ok">
              <Check size={12} strokeWidth={3} />
              {lang === "ar" ? "جاهز على 4 منصات" : "running on 4 targets"}
            </span>
          </motion.div>

          <motion.div
            className="sticker-wrap"
            initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1], delay: 0.85 }}
          >
            <RotatingSticker words={h.sticker} />
          </motion.div>
        </div>
      </div>

      <div className="hero-foot container-x">
        <a href="#about" className="scroll-cue">
          <span className="scroll-mouse" aria-hidden="true">
            <i />
          </span>
          <span>{h.scroll}</span>
          <ArrowDown size={14} className="scroll-arrow" />
        </a>
        <div className="hero-foot-right">
          <span className="hero-foot-item">
            <Smartphone size={14} /> {h.names.mobile}
          </span>
          <span className="hero-foot-sep" />
          <span className="hero-foot-item">
            <Globe size={14} /> {h.names.web}
          </span>
          <span className="hero-foot-sep" />
          <span className="hero-foot-item">
            <Monitor size={14} /> {h.names.desktop}
          </span>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer"
            className="hero-foot-gh"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
