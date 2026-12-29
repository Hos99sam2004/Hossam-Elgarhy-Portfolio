"use client";

import {
  ArrowRight,
  Cloud,
  Database,
  Globe,
  Layers,
  Monitor,
  Smartphone,
} from "lucide-react";
import type { ReactNode } from "react";
import { TAG_ICONS, type SkillCard, type SkillExtra } from "@/lib/content";
import { useSite } from "./SiteProvider";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { BrandIcon, LineIcon } from "./icons";

function iconNameForTag(tag: string): string | null {
  const path = TAG_ICONS[tag];
  if (!path) return null;
  return path.replace("/icons/", "").replace(".svg", "");
}

function tagLabel(tag: string, lang: string): string {
  if (lang !== "ar") return tag;
  const map: Record<string, string> = {
    "Responsive UI": "واجهات متجاوبة",
    "Custom Painting": "رسم مخصص",
    "Clean Architecture": "معمارية نظيفة",
    "Unit & Widget Tests": "اختبارات Unit وWidget",
    "REST APIs": "REST APIs",
    "Dio / HTTP": "Dio / HTTP",
  };
  return map[tag] ?? tag;
}

function TagRow({ tags }: { tags?: string[] }) {
  const { lang } = useSite();
  if (!tags?.length) return null;
  return (
    <div className="skill-tags">
      {tags.map((tag) => {
        const icon = iconNameForTag(tag);
        return (
          <span className="chip" key={tag}>
            {icon ? <BrandIcon name={icon} className="chip-brand" /> : null}
            {tagLabel(tag, lang)}
          </span>
        );
      })}
    </div>
  );
}

function FlutterVisual() {
  const { content } = useSite();
  return (
    <div className="flutter-stage" aria-hidden="true">
      <span className="orbit orbit-a" />
      <span className="orbit orbit-b" />
      <div className="dev dev-desktop">
        <span className="dev-bar">
          <i />
          <i />
          <i />
        </span>
        <div className="dev-screen">
          <BrandIcon name="flutter" className="dev-flutter" />
          <span className="dev-ui">
            <i />
            <i />
            <i />
          </span>
        </div>
        <span className="dev-stand" />
      </div>
      <div className="dev dev-tablet">
        <div className="dev-screen">
          <i className="dev-tile t1" />
          <i className="dev-tile t2" />
          <i className="dev-tile t3" />
        </div>
      </div>
      <div className="dev dev-phone">
        <div className="dev-screen">
          <span className="dev-notch" />
          <i className="dev-tile t4" />
          <i className="dev-tile t5" />
        </div>
      </div>
      <div className="flutter-targets">
        <span>
          <BrandIcon name="android" /> Android
        </span>
        <span>
          <BrandIcon name="apple" /> iOS
        </span>
        <span>
          <Globe size={13} /> Web
        </span>
        <span>
          <Monitor size={13} /> Desktop
        </span>
      </div>
      <div className="flutter-term">
        <span className="flutter-term-dot" />
        <code>{content.skills.codeLine}</code>
      </div>
    </div>
  );
}

function ArchitectureVisual() {
  const { lang } = useSite();
  const labels =
    lang === "ar"
      ? ["الحدث", "Bloc / Cubit", "الحالة", "الواجهة"]
      : ["Event", "Bloc / Cubit", "State", "UI"];
  const states =
    lang === "ar"
      ? [
          ["تحميل", "loading"],
          ["نجاح", "success"],
          ["خطأ", "error"],
          ["فاضي", "empty"],
        ]
      : [
          ["Loading", "loading"],
          ["Success", "success"],
          ["Error", "error"],
          ["Empty", "empty"],
        ];
  return (
    <>
      <div className="arch-flow" aria-hidden="true">
        {labels.map((label, i) => (
          <div className="arch-step-wrap" key={label}>
            <span className={`arch-step arch-step-${i}`}>{label}</span>
            {i < labels.length - 1 ? <ArrowRight size={14} className="arch-arrow" /> : null}
          </div>
        ))}
        <div className="arch-check">
          <span>✓</span>
          {lang === "ar" ? "اختبارات Unit وWidget" : "Unit + Widget tests"}
        </div>
      </div>
      <div className="arch-states" aria-hidden="true">
        <span className="arch-states-label mono-label">
          {lang === "ar" ? "حالات الواجهة" : "UI STATES"}
        </span>
        <span className="arch-states-list">
          {states.map(([label, key]) => (
            <span className={`arch-state arch-state--${key}`} key={key}>
              <i />
              {label}
            </span>
          ))}
        </span>
      </div>
    </>
  );
}

function BackendVisual() {
  const { lang } = useSite();
  return (
    <div className="backend-stack" aria-hidden="true">
      <div className="be-row">
        <span className="be-label">{lang === "ar" ? "واجهة التطبيق" : "Client"}</span>
        <div className="be-pills">
          <span>
            <BrandIcon name="flutter" /> Flutter
          </span>
        </div>
      </div>
      <span className="be-wire">
        <i />
        <i />
        <i />
      </span>
      <div className="be-row">
        <span className="be-label">{lang === "ar" ? "الوسيط" : "API layer"}</span>
        <div className="be-pills">
          <span>
            <BrandIcon name="firebase" /> Firebase
          </span>
          <span>
            <BrandIcon name="supabase" /> Supabase
          </span>
          <span>
            <BrandIcon name="nodedotjs" /> Node.js
          </span>
          <span>
            <BrandIcon name="express" /> Express
          </span>
        </div>
      </div>
      <span className="be-wire">
        <i />
        <i />
        <i />
      </span>
      <div className="be-row">
        <span className="be-label">{lang === "ar" ? "البيانات" : "Data"}</span>
        <div className="be-pills">
          <span>
            <BrandIcon name="mongodb" /> MongoDB
          </span>
          <span>
            <Cloud size={13} /> Auth & Realtime
          </span>
          <span>
            <BrandIcon name="googlemaps" /> Maps API
          </span>
        </div>
      </div>
    </div>
  );
}

function StorageVisual() {
  return (
    <div className="storage-visual" aria-hidden="true">
      <span className="db-cyl db-cyl-1" />
      <span className="db-cyl db-cyl-2" />
      <span className="db-cyl db-cyl-3" />
      <span className="db-cyl db-cyl-4" />
      <span className="storage-off">
        <span className="dot-live" />
        offline-first
      </span>
    </div>
  );
}

function ExtrasGrid({ extras }: { extras: SkillExtra[] }) {
  return (
    <div className="extras-grid">
      {extras.map((extra, i) => (
        <div className="extra-item" key={extra.title}>
          <span className={`extra-icon extra-icon-${i % 3}`}>
            <LineIcon name={extra.icon} />
          </span>
          <strong>{extra.title}</strong>
          <small>{extra.sub}</small>
        </div>
      ))}
    </div>
  );
}

function SkillCardView({ card, index }: { card: SkillCard; index: number }) {
  const isFlutter = card.key === "flutter";
  const isArch = card.key === "architecture";
  const isBackend = card.key === "backend";
  const isStorage = card.key === "storage";
  const isExtras = card.key === "extras";

  const iconMap: Record<SkillCard["key"], ReactNode> = {
    flutter: <BrandIcon name="flutter" />,
    architecture: <Layers />,
    backend: <Cloud />,
    storage: <Database />,
    extras: <Smartphone />,
  };

  return (
    <Reveal className={`skill-cell skill-cell--${card.key}`} delay={index * 0.05} y={30}>
      <article className={`skill-card glass skill-card--${card.key}`}>
        <div className="skill-head">
          <span className={`skill-icon skill-icon--${card.key}`}>{iconMap[card.key]}</span>
          <div className="skill-title-wrap">
            <h3>{card.title}</h3>
            <p className="skill-tagline">{card.tagline}</p>
          </div>
          <span className="skill-index mono-label">0{index + 1}</span>
        </div>

        {card.description ? <p className="skill-desc">{card.description}</p> : null}
        {isFlutter ? <FlutterVisual /> : null}
        {isArch ? <ArchitectureVisual /> : null}
        {isBackend ? <BackendVisual /> : null}
        {isStorage ? <StorageVisual /> : null}
        {isExtras && card.extras ? <ExtrasGrid extras={card.extras} /> : null}
        {!isExtras ? <TagRow tags={card.tags} /> : null}
      </article>
    </Reveal>
  );
}

export function Skills() {
  const { content } = useSite();
  const s = content.skills;

  return (
    <section id="skills" className="section skills">
      <div className="container-x">
        <SectionHeading
          eyebrow={s.eyebrow}
          title={s.title}
          accent={s.titleAccent}
          subtitle={s.subtitle}
        />
        <div className="skills-grid">
          {s.cards.map((card, i) => (
            <SkillCardView card={card} index={i} key={card.key} />
          ))}
        </div>
      </div>
    </section>
  );
}
