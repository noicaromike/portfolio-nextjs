"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { personal } from "@/data/portfolio";

const navLinks = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;

    if (open) {
      setMenuVisible(true);
      gsap.set(el, { autoAlpha: 0, y: -8 });
      gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power3.out" });
    } else {
      gsap.to(el, {
        autoAlpha: 0,
        y: -8,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => setMenuVisible(false),
      });
    }
  }, [open]);

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-border/50 border-b bg-[#0a0a0a]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="#" className="text-lg font-bold tracking-tight">
          {personal.name}
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="flex md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        <ul className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-text-secondary hover:text-accent text-sm transition-colors"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {menuVisible && (
        <div
          ref={menuRef}
          className="border-border/50 border-t bg-[#0a0a0a] md:hidden"
        >
          <ul className="space-y-1 px-6 py-4">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-text-secondary hover:text-accent block rounded-md px-3 py-2 text-sm transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
