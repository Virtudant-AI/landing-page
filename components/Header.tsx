"use client";

import { useState } from "react";
import { APP_URL, GITHUB_URL, NAV } from "@/lib/site";
import { LogoMark } from "./LogoMark";
import { CloseIcon, MenuIcon } from "./Icons";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-sidebar/90 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-5 py-2.5 md:px-10 md:py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <LogoMark className="h-7 w-10 md:h-8 md:w-12" />
          <span className="text-base font-semibold">Multi-AI</span>
        </a>

        <ul className="hidden gap-8 text-[13px] font-semibold text-white/54 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="transition-colors hover:text-white">{n.label}</a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 text-[13px] md:flex">
          <a href={GITHUB_URL} className="font-semibold text-white/70 transition-colors hover:text-white" rel="noopener noreferrer">GitHub</a>
          <a href={APP_URL} className="rounded-xl bg-purple-400 px-4 py-2 font-semibold transition-colors hover:bg-purple-500">Get the app</a>
        </div>

        <button
          type="button"
          className="text-white/70 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="flex flex-col gap-1 border-t border-line px-5 py-3 text-sm md:hidden">
          {[...NAV, { label: "GitHub", href: GITHUB_URL }].map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)} className="block rounded-lg py-2.5 text-white/70 hover:text-white">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
