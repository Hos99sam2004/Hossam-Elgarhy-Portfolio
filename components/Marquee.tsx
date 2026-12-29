"use client";

import { useSite } from "./SiteProvider";
import { StarBurst } from "./icons";

export function Marquee() {
  const { content } = useSite();
  const items = content.marquee;

  return (
    <div className="marquee-zone" aria-hidden="true">
      <div className="marquee-band marquee-band--ghost">
        <div className="marquee-track marquee-track--reverse">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {items.map((item, i) => (
                <span className="marquee-item" key={`${copy}-${i}`}>
                  {item}
                  <StarBurst className="marquee-star" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="marquee-band marquee-band--lime">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {items.map((item, i) => (
                <span className="marquee-item" key={`${copy}-${i}`}>
                  {item}
                  <StarBurst className="marquee-star" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
