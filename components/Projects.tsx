"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import {
  CONTACT,
  PROJECTS,
  type FilterKey,
  type Platform,
  type Project,
} from "@/lib/content";
import { useSite } from "./SiteProvider";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ProjectCard, PlatformIcon } from "./ProjectCard";
import { ProjectVisual } from "./ProjectVisuals";
import { GitHubIcon } from "./icons";

const featured = PROJECTS.filter((p) => p.featured);
const more = PROJECTS.filter((p) => !p.featured);

function countFor(key: FilterKey): number {
  if (key === "all") return featured.length;
  return featured.filter((p) => p.platforms.includes(key as Platform)).length;
}

function MiniCard({ project, index }: { project: Project; index: number }) {
  const { lang, content } = useSite();
  const copy = project[lang];
  const href = project.links[0]?.url ?? CONTACT.github;

  return (
    <Reveal delay={index * 0.06} y={26} className="mini-cell">
      <a className="mini-card glass" href={href} target="_blank" rel="noreferrer">
        <div className="mini-visual">
          <ProjectVisual project={project} />
          <span className="mini-open">
            <ArrowUpRight size={15} />
          </span>
        </div>
        <div className="mini-body">
          <div className="mini-top">
            <h4>{copy.name}</h4>
            <span className="mini-platforms">
              {project.platforms.map((p) => (
                <span key={p} title={content.work.platformNames[p]}>
                  <PlatformIcon platform={p} size={12} />
                </span>
              ))}
            </span>
          </div>
          <p className="mini-tagline">{copy.tagline}</p>
          <p className="mini-desc">{copy.description}</p>
          <div className="mini-tech">
            {project.tech.slice(0, 3).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </a>
    </Reveal>
  );
}

export function Projects() {
  const { content } = useSite();
  const w = content.work;
  const [filter, setFilter] = useState<FilterKey>("all");

  const visible =
    filter === "all" ? featured : featured.filter((p) => p.platforms.includes(filter));

  return (
    <section id="work" className="section work">
      <div className="container-x">
        <SectionHeading
          center
          eyebrow={w.eyebrow}
          title={w.title}
          accent={w.titleAccent}
          subtitle={w.subtitle}
        />

        <Reveal className="work-filter-wrap" delay={0.05}>
          <div className="work-filters glass" role="tablist" aria-label={w.eyebrow}>
            {w.filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-btn ${active ? "is-active" : ""}`}
                  onClick={() => setFilter(f.key)}
                >
                  {active ? (
                    <motion.span
                      layoutId="filter-pill"
                      className="filter-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  ) : null}
                  <span className="filter-label">{f.label}</span>
                  <span className="filter-count">{countFor(f.key)}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          layout
          className={`projects-grid ${filter !== "all" ? "is-filtered" : ""} ${
            visible.length === 1 ? "is-single" : ""
          }`}
        >
          <AnimatePresence mode="sync" initial={false}>
            {visible.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 ? (
          <div className="work-empty glass">
            <p>{w.noResults}</p>
          </div>
        ) : null}

        <div className="more-projects">
          <div className="more-head">
            <Reveal>
              <div>
                <span className="eyebrow">{w.featuredLabel} · 02</span>
                <h3 className="more-title">{w.moreLabel}</h3>
                <p className="more-sub">{w.moreSub}</p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <a
                className="btn btn-ghost btn-sm"
                href={CONTACT.github}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon />
                {w.moreOnGithub}
                <ArrowUpRight />
              </a>
            </Reveal>
          </div>
          <div className="more-grid">
            {more.map((project, i) => (
              <MiniCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
