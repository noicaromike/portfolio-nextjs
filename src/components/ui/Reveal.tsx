"use client";

import { useRef, useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  duration?: number;
  className?: string;
}

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const offsets = { up: 30, left: 30, right: -30 };
    const x = direction === "left" ? offsets.left : direction === "right" ? offsets.right : 0;
    const y = direction === "up" ? offsets.up : 0;

    gsap.set(el, { autoAlpha: 0, x, y });

    const ctx = gsap.context(() => {
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: "top 90%" },
        x: 0,
        y: 0,
        autoAlpha: 1,
        duration,
        delay,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, [direction, delay, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
