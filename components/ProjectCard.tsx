"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Download,
  ExternalLink,
  Globe,
  Monitor,
  Play,
  Server,
  Smartphone,
} from "lucide-react";
import type { Platform, Project } from "@/lib/content";
import { useSite } from "./SiteProvider";
import { ProjectVisual } from "./ProjectVisuals";
import { GitHubIcon } from "./icons";

const ease = [0.22, 1, 0.36, 1] as const;

export function PlatformIcon({ platform, size = 13 }: { platform: Platform; size?: number }) {
  if (platform === "mobile") return <Smartphone size={size} />;
  if (platform === "web") return <Globe size={size} />;
  if (platform === "desktop") return <Monitor size={size} />;
  return <Server size={size} />;
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { lang, content, openVideo } = useSite();
  const w = content.work;
  const copy = project[lang];

  const live = project.links.find((l) => l.kind === "live");
  const video = project.links.find((l) => l.kind === "video");
  const github = project.links.find((l) => l.kind === "github");
  const download = project.links.find((l) => l.kind === "download");
  const narrow = project.size === "narrow";

  return (
    <motion.article
      layout
      data-id={project.id}
      data-size={project.size}
      className={`project-card glass accent-${project.accent} ${narrow ? "is-narrow" : ""}`}
      initial={{ opacity: 0, y: 26, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease, delay: Math.min(index, 3) * 0.05 }}
    >
      <div className="project-visual">
        <ProjectVisual project={project} />
        <span className="project-visual-shade" aria-hidden="true" />

        <div className="project-badges">
          {live ? (
            <span className="badge badge-live">
              <span className="dot-live" />
              {w.liveBadge}
            </span>
          ) : null}
          {project.platforms.map((p) => (
            <span className="badge" key={p}>
              <PlatformIcon platform={p} size={12} />
              {w.platformNames[p]}
            </span>
          ))}
        </div>

        {video ? (
          <button
            type="button"
            className="project-play"
            onClick={() =>
              openVideo({ url: video.url, title: `${copy.name} — ${w.videoModalTitle}` })
            }
            aria-label={`${w.watchVideo}: ${copy.name}`}
          >
            <Play size={18} fill="currentColor" />
            <span>{w.watchVideo}</span>
          </button>
        ) : null}

        {live ? (
          <a
            className="project-live-cta"
            href={live.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${w.viewLive}: ${copy.name}`}
          >
            {w.viewLive}
            <ArrowUpRight size={14} />
          </a>
        ) : null}
      </div>

      <div className="project-body">
        <div className="project-topline">
          <span className="project-num mono-label">/ 0{index + 1}</span>
          {copy.period ? <span className="project-period mono-label">{copy.period}</span> : null}
        </div>

        <h3 className="project-title">{copy.name}</h3>
        <p className="project-tagline">{copy.tagline}</p>
        <p className="project-desc">{copy.description}</p>

        {copy.highlights?.length ? (
          <ul className="project-highlights" aria-label={w.highlightsLabel}>
            {copy.highlights.map((h) => (
              <li key={h}>
                <span className="ph-check">
                  <Check size={11} strokeWidth={3.2} />
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="project-tech">
          {project.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <div className="project-actions">
          {live ? (
            <a className="btn btn-lime btn-sm" href={live.url} target="_blank" rel="noreferrer">
              <ExternalLink />
              {w.viewLive}
            </a>
          ) : null}
          {video ? (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() =>
                openVideo({ url: video.url, title: `${copy.name} — ${w.videoModalTitle}` })
              }
            >
              <Play />
              {w.watchVideo}
            </button>
          ) : null}
          {github ? (
            <a
              className="btn btn-ghost btn-sm"
              href={github.url}
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon />
              {w.viewCode}
            </a>
          ) : null}
          {download ? (
            <a
              className="btn btn-ghost btn-sm"
              href={download.url}
              target="_blank"
              rel="noreferrer"
            >
              <Download />
              {w.download}
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
