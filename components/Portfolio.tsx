"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiteProvider, useSite } from "./SiteProvider";
import { Nav } from "./Nav";
import { Hero } from "./Hero";
import { Marquee } from "./Marquee";
import { About } from "./About";
import { Skills } from "./Skills";
import { Projects } from "./Projects";
import { Journey } from "./Journey";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { VideoModal } from "./VideoModal";

function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="grid-lines" />
      <span className="blob blob-1" />
      <span className="blob blob-2" />
      <span className="blob blob-3" />
      <div className="noise" />
    </div>
  );
}

function PortfolioInner() {
  const { ready, toast, lang } = useSite();
  const glowRef = useRef<HTMLDivElement>(null);
  const [finePointer, setFinePointer] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;
    setFinePointer(true);

    const glow = glowRef.current;
    if (!glow) return;
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    const paint = () => {
      raf = 0;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      glow.classList.add("is-on");
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => glow.classList.remove("is-on");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="site" data-ready={ready ? "true" : "false"}>
      <a className="skip-link" href="#about">
        {lang === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content"}
      </a>
      <Backdrop />
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
      {finePointer ? (
        <motion.div
          className="scroll-progress"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
      ) : null}

      <Nav />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>

      <Footer />
      <VideoModal />

      <div className="toast-wrap" aria-live="polite" aria-atomic="true">
        <AnimatePresence>
          {toast ? (
            <motion.div
              className="toast"
              role="status"
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <Check size={16} strokeWidth={3} />
              {toast}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Portfolio() {
  return (
    <SiteProvider>
      <PortfolioInner />
    </SiteProvider>
  );
}
