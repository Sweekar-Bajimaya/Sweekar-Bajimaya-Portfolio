"use client";
import gsap from "gsap";
import { useState } from "react";
import Icon from "./Icon";
export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // clipboard blocked (e.g. insecure context)
    }
    // Label rolls up, swaps to "Copied ✓", rolls back after 1.6s
    gsap
      .timeline()
      .to(".copy-label", {
        yPercent: -60,
        autoAlpha: 0,
        duration: 0.18,
        onComplete: () => setLabel("Copied ✓"),
      })
      .fromTo(
        ".copy-label",
        { yPercent: 60 },
        { yPercent: 0, autoAlpha: 1, duration: 0.25 },
      )
      .to(".copy-label", {
        yPercent: -60,
        autoAlpha: 0,
        duration: 0.18,
        delay: 1.6,
        onComplete: () => setLabel("Copy email"),
      })
      .fromTo(
        ".copy-label",
        { yPercent: 60 },
        { yPercent: 0, autoAlpha: 1, duration: 0.25 },
      );
  };
  return (
    <button className="btn outline" type="button" onClick={copy}>
      <Icon name="copy" />
      <span className="copy-label">{label}</span>
    </button>
  );
}
