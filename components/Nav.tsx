"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/content";
import { useSite } from "./SiteProvider";
import { GitHubIcon, LinkedinIcon } from "./icons";

const SECTION_IDS = ["about", "skills", "work", "journey", "contact"];

export function Nav() {
  const { content, lang, toggleLang } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const probe = window.innerHeight * 0.34;
      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probe && rect.bottom > probe) {
          current = id;
          break;
        }
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const targetLangLabel = lang === "ar" ? "EN" : "ع";
  const navLinks = content.nav.links;

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-inner container-x">
          <a href="#top" className="logo" aria-label="Hossam Elgarhy — home" onClick={close}>
            <span className="logo-mark">H</span>
            <span className="logo-text" dir="ltr">
              Hossam<span className="logo-dot">.</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${active === link.id ? "is-active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label={content.switchLabel}
              title={content.switchLabel}
            >
              <Globe size={15} strokeWidth={2} />
              <span>{targetLangLabel}</span>
            </button>
            <a href="#contact" className="btn btn-lime btn-sm nav-cta">
              {content.nav.cta}
              <ArrowUpRight />
            </a>
            <button
              type="button"
              className="nav-burger"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? content.nav.close : content.nav.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="mobile-links" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`mobile-link ${active === link.id ? "is-active" : ""}`}
                  onClick={close}
                  initial={{ opacity: 0, x: lang === "ar" ? 24 : -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.055, duration: 0.4 }}
                >
                  <span className="mobile-link-num">0{i + 1}</span>
                  <span>{link.label}</span>
                  <ArrowUpRight size={22} />
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu-foot">
              <a href="#contact" className="btn btn-lime" onClick={close}>
                {content.nav.cta}
                <ArrowUpRight />
              </a>
              <div className="mobile-socials">
                <a className="icon-btn" href={CONTACT.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <GitHubIcon />
                </a>
                <a className="icon-btn" href={CONTACT.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <LinkedinIcon />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
