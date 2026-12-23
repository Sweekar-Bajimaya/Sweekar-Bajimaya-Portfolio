"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { profile } from "../contents/profile";
gsap.registerPlugin(useGSAP, ScrollTrigger, TextPlugin);
/**
 * Renders nothing. Runs the page-level animations on the server-rendered markup:
 * 1. hero entrance 2. typewriter role 3. scroll reveals 4. professional-card details
 * Nav indicator, project filter and copy button live in their own components.
 */
export default function PageMotion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    // Visitors who prefer reduced motion: just show everything, no animation.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set("[data-hero]", { visibility: "visible" });
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set("[data-hero]", { visibility: "visible" });
      /* 1. Hero entrance */
      gsap
        .timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
        .from(".nav-wrap", { y: -24, autoAlpha: 0, duration: 0.7 })
        .from(
          ".photo .frame",
          {
            clipPath: "inset(100% 0 0 0 round 18px)",
            duration: 1.3,
            ease: "power4.inOut",
          },
          0.1,
        )
        .from(".photo img", { scale: 1.2, duration: 1.6 }, 0.1)
        .from(".badge", { y: 12, autoAlpha: 0 }, 0.3)
        .from(".hero h1", { y: 28, autoAlpha: 0, duration: 1 }, 0.4)
        .from(".role", { y: 16, autoAlpha: 0 }, 0.55)
        .from(
          [".bio", ".facts", ".ctas"],
          { y: 16, autoAlpha: 0, stagger: 0.08 },
          0.65,
        )
        .from(
          ".divider",
          { scaleX: 0, duration: 1.1, ease: "power3.inOut" },
          0.8,
        )
        .from(".follow > *", { y: 10, autoAlpha: 0, stagger: 0.06 }, 1.0)
        .from(".photo .tag", { y: 16, autoAlpha: 0 }, 1.1)
        .add(startTypewriter, 1.4);
      /* 3. Scroll reveals (batched so neighbouring cards stagger together) */
      gsap.set("[data-reveal]", { autoAlpha: 0, y: 24 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
          }),
      });
      /* 4. Professional cards: the URL types itself, then the screenshot eases in */
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card) => {
        const url = card.querySelector<HTMLElement>(".url");
        if (!url?.dataset.url) return;
        const trigger = { trigger: card, start: "top 80%", once: true };
        gsap.fromTo(
          url,
          { text: "" },
          {
            text: url.dataset.url,
            duration: url.dataset.url.length * 0.045,
            ease: "none",
            delay: 0.35,
            scrollTrigger: trigger,
          },
        );
        gsap.from(card.querySelector(".shot img"), {
          scale: 1.06,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          delay: 0.3,
          scrollTrigger: { ...trigger },
        });
      });
    });
    /* 2. Typewriter role: types, holds, erases, types the next one */
    function startTypewriter() {
      const el = document.querySelector<HTMLElement>("[data-role]");
      if (!el) return;
      const roles = profile.roles;
      el.textContent = roles[0];
      gsap.to(".caret", {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "steps(1)",
      });
      const tl = gsap.timeline({ repeat: -1 });
      roles.forEach((r, i) => {
        const next = roles[(i + 1) % roles.length];
        tl.to(el, { duration: 1.6 }) // hold
          .to(el, {
            text: { value: "" },
            duration: r.length * 0.03,
            ease: "none",
          }) // erase
          .to(el, {
            text: { value: next },
            duration: next.length * 0.06,
            ease: "none",
          });
      });
    }
    // Fonts change layout slightly, so recalculate scroll positions once they're in
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  });
  return null;
}
