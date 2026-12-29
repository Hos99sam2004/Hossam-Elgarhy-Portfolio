import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  center = false,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  center?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`section-head ${center ? "is-center" : ""}`}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="h2">
          {title} {accent ? <span className="accent-serif">{accent}</span> : null}
        </h2>
      </Reveal>
      {subtitle ? (
        <Reveal delay={0.12}>
          <p className="lead">{subtitle}</p>
        </Reveal>
      ) : null}
      {children ? <Reveal delay={0.16}>{children}</Reveal> : null}
    </div>
  );
}
