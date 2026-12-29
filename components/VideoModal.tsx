"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useSite } from "./SiteProvider";

export function VideoModal() {
  const { video, closeVideo, content } = useSite();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!video) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };
    window.addEventListener("keydown", onKey);
    const focusTimer = setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      clearTimeout(focusTimer);
    };
  }, [video, closeVideo]);

  return (
    <AnimatePresence>
      {video ? (
        <motion.div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeVideo}
        >
          <motion.div
            className="video-dialog glass"
            initial={{ y: 26, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 18, scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="video-head">
              <div className="video-head-copy">
                <span className="video-kicker mono-label">{content.work.videoModalTitle}</span>
                <h3>{video.title}</h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                className="icon-btn video-close"
                onClick={closeVideo}
                aria-label={content.work.close}
              >
                <X size={18} />
              </button>
            </div>
            <div className="video-frame">
              <iframe
                src={video.url}
                title={video.title}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="video-foot">
              <span className="mono-label">HD · 1080p</span>
              <span className="mono-label">{content.footer.tagline}</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
