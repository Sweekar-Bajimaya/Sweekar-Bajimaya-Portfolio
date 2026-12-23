"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { projects } from "../contents/projects";
import { work } from "../contents/work";
import { useSlidingIndicator } from "../hooks/useSlidingIndicator";
import { prefersReducedMotion } from "../utils/motion";
import Icon from "./Icon";
gsap.registerPlugin(useGSAP, ScrollTrigger);
type Filter = "all" | "work" | "personal";
const FILTERS: { id: Filter; label: string; count: number }[] = [
  { id: "all", label: "All", count: work.length + projects.length },
  { id: "work", label: "Professional", count: work.length },
  { id: "personal", label: "Personal", count: projects.length },
];
export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const filterBox = useRef<HTMLDivElement>(null);
  const ind = useRef<HTMLSpanElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  // black pill slides under the pressed filter button
  useSlidingIndicator(filterBox, ind, 'button[aria-pressed="true"]', filter);
  const { contextSafe } = useGSAP({ scope: root });
  // Fade the old group out, swap the DOM with React, fade the new group in.
  const change = contextSafe((next: Filter) => {
    if (next === filter) return;
    const groups = gsap.utils.toArray<HTMLElement>(".group");
    const showing = groups.filter(
      (g) => next === "all" || g.dataset.group === next,
    );
    const leaving = groups.filter((g) => !showing.includes(g) && !g.hidden);
    const swap = (animate: boolean) => {
      const wasHidden = groups.filter((g) => g.hidden);
      flushSync(() => setFilter(next)); // commit the new `hidden` attributes right now
      // Cards that were never scrolled into view must not stay at opacity 0
      showing.forEach((g) =>
        gsap.set(g.querySelectorAll("[data-reveal]"), { autoAlpha: 1, y: 0 }),
      );
      if (animate) {
        wasHidden
          .filter((g) => showing.includes(g))
          .forEach((g) => gsap.set(g, { autoAlpha: 0, y: 16 }));
      }
    };
    if (prefersReducedMotion()) {
      swap(false);
      ScrollTrigger.refresh();
      return;
    }
    const tl = gsap.timeline({ onComplete: () => ScrollTrigger.refresh() });
    if (leaving.length) {
      tl.to(leaving, {
        autoAlpha: 0,
        y: 12,
        duration: 0.25,
        ease: "power2.in",
      });
    }
    tl.add(() => swap(true)).to(showing, {
      autoAlpha: 1,
      y: 0,
      duration: 0.5,
      ease: "power3.out",
      stagger: 0.08,
    });
  });
  return (
    <section className="sec" id="projects" ref={root}>
      <div className="sec-head">
        <div>
          <span className="eyebrow" data-reveal>
            <Icon name="folder" />
            Projects
          </span>
          <h2 data-reveal>
            Selected <em>work</em>
          </h2>
        </div>
        <div
          className="filter"
          role="group"
          aria-label="Filter projects"
          ref={filterBox}
          data-reveal
        >
          <span className="f-ind" ref={ind} aria-hidden="true" />
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => change(f.id)}
            >
              {f.label} <sup>{f.count}</sup>
            </button>
          ))}
        </div>
      </div>
      {/* ---------- Professional work (no tech stack) ---------- */}
      <div className="group" data-group="work" hidden={filter === "personal"}>
        <div className="group-head" data-reveal>
          <span className="num">01</span>
          <h3>Professional work</h3>
          <span className="note">Products I work on at Merojob</span>
        </div>
        {work.map((w) => (
          <article className="work-card" key={w.domain} data-reveal>
            <div className="browser">
              <div className="bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="url" data-url={w.domain}>
                  {w.domain}
                </span>
              </div>
              <div className="shot">
                <Image
                  src={w.image}
                  alt={w.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 560px"
                />
              </div>
            </div>
            <div className="info">
              <div className="meta-row">
                <span className="role-badge">
                  <Icon name={w.roleIcon} />
                  {w.roleLabel}
                </span>
                <span className="period">{w.period}</span>
              </div>
              <h3>{w.title}</h3>
              <p>{w.summary}</p>
              <h4>{w.didTitle}</h4>
              <ul className="did">
                {w.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <a
                className="visit"
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit {w.domain} <Icon name="arrowUR" />
              </a>
            </div>
          </article>
        ))}
      </div>
      {/* ---------- Personal projects (with tech stack) ---------- */}
      <div className="group" data-group="personal" hidden={filter === "work"}>
        <div className="group-head" data-reveal>
          <span className="num">02</span>
          <h3>Personal projects</h3>
          <span className="note">
            Built in my own time, with the source on GitHub
          </span>
        </div>
        <div className="projects">
          {projects.map((p) => (
            <a
              className="card"
              key={p.title}
              href={p.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
            >
              <div className="img">
                <Image
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  fill
                  sizes="(max-width: 900px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
              </div>
              <div className="row">
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </div>
                <span className="go">
                  <Icon name="arrowUR" />
                </span>
              </div>
              <div className="tags">
                {p.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
