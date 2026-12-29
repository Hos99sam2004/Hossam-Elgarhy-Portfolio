"use client";

import { ArrowUp } from "lucide-react";
import { useSite } from "./SiteProvider";

export function Footer() {
  const { content } = useSite();
  const f = content.footer;

  return (
    <footer className="footer">
      <span className="footer-watermark" aria-hidden="true">
        HOSSAM
      </span>
      <div className="container-x">
        <div className="footer-top">
          <a href="#top" className="footer-brand">
            <span className="footer-mark">H</span>
            <span className="footer-brand-copy">
              <strong dir="ltr">
                Hossam<span>.</span>
              </strong>
              <small>{f.tagline}</small>
            </span>
          </a>

          <nav className="footer-links" aria-label="Footer">
            {content.nav.links.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#top" className="footer-top-btn">
            <span>{f.backToTop}</span>
            <ArrowUp size={16} />
          </a>
        </div>

        <div className="footer-bottom">
          <span>{f.rights}</span>
          <span className="footer-built">{f.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}
