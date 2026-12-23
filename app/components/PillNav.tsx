"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSlidingIndicator } from "../hooks/useSlidingIndicator";
import Icon, { type IconName } from "./Icon";
const LINKS: { id: string; label: string; icon: IconName }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "user" },
  { id: "projects", label: "Projects", icon: "folder" },
  { id: "services", label: "Services", icon: "code" },
  { id: "contact", label: "Contact", icon: "mail" },
];
export default function PillNav() {
  const pill = useRef<HTMLElement>(null);
  const ind = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(LINKS[0].id);
  const activeRef = useRef(active); // lets the scroll handler read the latest value
  const locked = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // black pill slides under the link marked aria-current
  useSlidingIndicator(pill, ind, "a[aria-current]", active);
  const select = useCallback((id: string) => {
    activeRef.current = id;
    setActive(id);
  }, []);
  const spy = useCallback(() => {
    if (locked.current) return;
    const line = window.innerHeight * 0.4;
    let idx = 0;
    LINKS.forEach((l, i) => {
      const el = document.getElementById(l.id);
      if (el && el.getBoundingClientRect().top <= line) idx = i;
    });
    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;
    if (atBottom) idx = LINKS.length - 1;
    if (LINKS[idx].id !== activeRef.current) select(LINKS[idx].id);
  }, [select]);
  // After a click, hold the clicked pill until the smooth scroll has stopped, so the
  // indicator does not jump through every section it passes on the way.
  const unlockAfter = useCallback(
    (ms: number) => {
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        locked.current = false;
        spy();
      }, ms);
    },
    [spy],
  );
  useEffect(() => {
    const onScroll = () => (locked.current ? unlockAfter(150) : spy());
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", spy);
    const raf = requestAnimationFrame(spy); // pick the right link if the page loads at #projects etc.
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", spy);
      cancelAnimationFrame(raf);
      clearTimeout(timer.current);
    };
  }, [spy, unlockAfter]);
  return (
    <div className="nav-wrap" data-hero>
      <nav className="pill" aria-label="Main" ref={pill}>
        <span className="ind" ref={ind} aria-hidden="true" />
        {LINKS.map(({ id, label, icon }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
            onClick={() => {
              locked.current = true;
              select(id);
              unlockAfter(900); // fallback in case the page does not need to scroll
            }}
          >
            <Icon name={icon} />
            <span className="label">{label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}
