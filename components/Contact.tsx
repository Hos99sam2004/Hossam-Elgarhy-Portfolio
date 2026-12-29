"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Globe, MapPin, Mail } from "lucide-react";
import { CONTACT, type Channel } from "@/lib/content";
import { useSite } from "./SiteProvider";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { BrandIcon, GitHubIcon, LinkedinIcon, LineIcon, StarBurst } from "./icons";

function channelIcon(id: Channel["id"]) {
  switch (id) {
    case "email":
      return <Mail size={19} />;
    case "whatsapp":
      return <BrandIcon name="whatsapp" />;
    case "telegram":
      return <BrandIcon name="telegram" />;
    default:
      return <MapPin size={19} />;
  }
}

function channelHref(id: Channel["id"]): string | null {
  switch (id) {
    case "email":
      return `mailto:${CONTACT.email}`;
    case "whatsapp":
      return CONTACT.whatsapp;
    case "telegram":
      return CONTACT.telegram;
    default:
      return null;
  }
}

function copyValue(id: Channel["id"], value: string): string {
  if (id === "email") return CONTACT.email;
  if (id === "whatsapp" || id === "telegram") return CONTACT.phoneIntl;
  return value;
}

export function Contact() {
  const { content, copyText, lang } = useSite();
  const c = content.contact;
  const [copied, setCopied] = useState<Channel["id"] | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = (channel: Channel) => {
    copyText(copyValue(channel.id, channel.value), c.copied);
    setCopied(channel.id);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 2000);
  };

  return (
    <section id="contact" className="section contact">
      <span className="contact-blob contact-blob--a" aria-hidden="true" />
      <span className="contact-blob contact-blob--b" aria-hidden="true" />
      <div className="container-x">
        <SectionHeading
          center
          eyebrow={c.eyebrow}
          title={c.title}
          accent={c.titleAccent}
          subtitle={c.subtitle}
        />

        <div className="contact-grid">
          <Reveal className="contact-channels-wrap" y={30}>
            <div className="contact-channels glass">
              <div className="contact-channels-head">
                <span className="contact-live">
                  <span className="dot-live" />
                  {c.availability}
                </span>
                <span className="mono-label contact-channels-kicker">{c.ctaKicker}</span>
              </div>

              <ul className="contact-list">
                {c.channels.map((channel, i) => {
                  const href = channelHref(channel.id);
                  const isCopied = copied === channel.id;
                  return (
                    <li className={`contact-row contact-row--${channel.id}`} key={channel.id}>
                      <span className="contact-row-ic" aria-hidden="true">
                        {channelIcon(channel.id)}
                      </span>
                      <div className="contact-row-copy">
                        <span className="contact-row-label">
                          {channel.label}
                          <span className="contact-row-note"> · {channel.note}</span>
                        </span>
                        {href ? (
                          <a
                            className="contact-row-value"
                            href={href}
                            target={channel.id === "email" ? undefined : "_blank"}
                            rel={channel.id === "email" ? undefined : "noreferrer"}
                          >
                            {channel.value}
                            <ArrowUpRight size={14} />
                          </a>
                        ) : (
                          <span className="contact-row-value contact-row-value--plain">
                            {channel.value}
                          </span>
                        )}
                      </div>
                      {channel.id === "location" ? (
                        <span className="contact-remote">
                          <Globe size={14} />
                          <span>{lang === "ar" ? "عن بُعد" : "Remote"}</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          className={`contact-copy ${isCopied ? "is-copied" : ""}`}
                          onClick={() => handleCopy(channel)}
                          aria-label={`${c.copy} ${channel.label}`}
                        >
                          {isCopied ? <Check size={15} /> : <Copy size={15} />}
                          <span>{isCopied ? c.copied : c.copy}</span>
                        </button>
                      )}
                      <span className="contact-row-index mono-label" aria-hidden="true">
                        0{i + 1}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          <Reveal className="contact-card-wrap" y={30} delay={0.1}>
            <aside className="contact-card">
              <span className="contact-card-grid" aria-hidden="true" />
              <StarBurst className="contact-card-star" />

              <div className="contact-card-top">
                <span className="contact-card-avail">
                  <span className="dot-live" />
                  {c.availability}
                </span>
                <span className="mono-label contact-card-kicker">{c.ctaKicker}</span>
              </div>

              <div className="contact-card-mid">
                <span className="mono-label contact-card-eyebrow">
                  {lang === "ar" ? "جاهز لمشروعك الجاي" : "READY FOR YOUR NEXT IDEA"}
                </span>
                <h3 className="contact-card-name" dir="ltr">
                  Hossam<span>.</span>
                </h3>
                <p className="contact-card-role">{content.footer.tagline}</p>
                <a className="contact-card-mail" href={`mailto:${CONTACT.email}`}>
                  <Mail size={15} />
                  <span>{CONTACT.email}</span>
                </a>
              </div>

              <div className="contact-card-foot">
                <span className="mono-label contact-card-social-label">{c.socialLabel}</span>
                <div className="contact-socials">
                  <a
                    className="contact-social"
                    href={CONTACT.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                  >
                    <GitHubIcon />
                  </a>
                  <a
                    className="contact-social"
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon />
                  </a>
                  <a
                    className="contact-social"
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                  >
                    <LineIcon name="whatsapp" />
                  </a>
                  <a
                    className="contact-social"
                    href={CONTACT.telegram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Telegram"
                  >
                    <LineIcon name="telegram" />
                  </a>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
