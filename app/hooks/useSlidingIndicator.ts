"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { RefObject, useEffect, useRef } from "react";
import { prefersReducedMotion } from "../utils/motion";

gsap.registerPlugin(useGSAP);

function place(
  box: HTMLElement | null,
  indicator: HTMLElement | null,
  activeSelector: string,
  animate: boolean,
) {
  const target = box?.querySelector<HTMLElement>(activeSelector);
  if (!box || !indicator || !target) return;

  gsap.to(indicator, {
    x: target.offsetLeft,
    width: target.offsetWidth,
    duration: animate && !prefersReducedMotion() ? 0.55 : 0,
    ease: "power3.out",
    overwrite: true,
  });
  box.setAttribute("data-ready", "");
}

export function useSlidingIndicator(
  container: RefObject<HTMLElement | null>,
  indicator: RefObject<HTMLElement | null>,
  activeSelector: string,
  activeKey: string,
) {
  const placedOnce = useRef(false);

  useGSAP(
    () => {
      place(
        container.current,
        indicator.current,
        activeSelector,
        placedOnce.current,
      );
      placedOnce.current = true;
    },
    { dependencies: [activeKey] },
  );

  useEffect(() => {
    const remeasure = () =>
      place(container.current, indicator.current, activeSelector, false);
    window.addEventListener("resize", remeasure);
    document.fonts.ready.then(remeasure);
    return () => window.removeEventListener("resize", remeasure);
  }, [container, indicator, activeSelector]);
}
