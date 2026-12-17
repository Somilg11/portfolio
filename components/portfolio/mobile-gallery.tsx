"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import styles from "./portfolio.module.css";

type GalleryProject = Pick<Project, "slug" | "title" | "cover"> & { href: string };

export function MobileGallery({ projects }: { projects: GalleryProject[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const interacting = useRef(false);
  const hovered = useRef(false);
  const resumeAt = useRef(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const element = viewport.current;
    if (!element || paused || reducedMotion) return;

    let visible = false;
    let frame = 0;
    let lastTime = 0;
    let position = element.scrollLeft;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(element);

    const tick = (time: number) => {
      const width = group.current?.getBoundingClientRect().width ?? 0;
      if (visible && !document.hidden && !interacting.current && !hovered.current && time >= resumeAt.current && width > 0) {
        if (lastTime) {
          position += Math.min(time - lastTime, 50) * 0.028;
          if (position >= width) position -= width;
          element.scrollLeft = position;
        }
        lastTime = time;
      } else {
        position = element.scrollLeft;
        lastTime = 0;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => { observer.disconnect(); window.cancelAnimationFrame(frame); };
  }, [paused, reducedMotion]);

  const pauseForInteraction = () => { interacting.current = true; };
  const resumeAfterInteraction = () => {
    interacting.current = false;
    resumeAt.current = performance.now() + 2500;
  };

  return (
    <section className={styles.mobileSection} aria-label="Selected projects">
      <div className={styles.mobileGalleryHeading}>
        <h2 className={styles.handwriting}>more of my work <span aria-hidden="true">⤵</span></h2>
        {!reducedMotion && (
          <button type="button" className={styles.galleryControl} onClick={() => setPaused((value) => !value)} aria-label={paused ? "Play project animation" : "Pause project animation"}>
            {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
          </button>
        )}
      </div>
      <div
        ref={viewport}
        className={styles.mobileGallery}
        onPointerDown={pauseForInteraction}
        onPointerUp={resumeAfterInteraction}
        onPointerCancel={resumeAfterInteraction}
        onPointerEnter={(event) => { if (event.pointerType === "mouse") hovered.current = true; }}
        onPointerLeave={(event) => { if (event.pointerType === "mouse") hovered.current = false; }}
        onFocus={pauseForInteraction}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) resumeAfterInteraction(); }}
        onWheel={() => { resumeAt.current = performance.now() + 2500; }}
      >
        {[0, 1].map((copy) => (
          <div className={styles.mobileGalleryGroup} key={copy} ref={copy === 0 ? group : undefined} aria-hidden={copy === 1 ? true : undefined}>
            {projects.map((project) => (
              <a className={styles.projectCard} key={project.slug} href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} tabIndex={copy === 1 ? -1 : undefined}>
                <Image src={project.cover} alt="" fill sizes="(max-width: 1000px) 78vw, 330px" />
                <span className={styles.projectLabel}>{project.title} ↗</span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
