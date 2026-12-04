"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Roll } from "@/components/roll";
import { BOOKING_URL, PHONE_TEL } from "@/site.config";

const links = [
  { href: "#vijayeta", label: "Vijayeta" },
  { href: "#services", label: "Services" },
  { href: "#packages", label: "Packages" },
  { href: "#work", label: "Work" },
  { href: "#visit", label: "Visit" },
];

export function EnvyHeader() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => el.toggleAttribute("data-solid", window.scrollY > window.innerHeight * 0.55 || open);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [open]);

  return (
    <header ref={ref} className="envy-header fixed inset-x-0 top-0 z-40 border-b border-transparent">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-6 px-5 md:px-10">
        <a href="#top" className="group flex items-center gap-3" aria-label="Envy Salon by Vijayeta, back to top">
          <span className="relative block h-9 w-9 overflow-hidden rounded-full bg-[#f6ede1] ring-1 ring-black/5">
            <Image src="/images/logo.png" alt="" fill sizes="36px" className="object-cover p-1" />
          </span>
          <span className="leading-none">
            <span className="font-display block text-[1.7rem] font-normal tracking-tight">Envy</span>
            <span className="kicker block whitespace-nowrap text-[0.5rem] opacity-70 sm:text-[0.55rem]">Salon by Vijayeta</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[0.82rem] tracking-wide lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="uline">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`tel:${PHONE_TEL}`} className="hidden text-[0.82rem] tracking-wide md:inline uline mr-3">
            416 740 5231
          </a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold whitespace-nowrap !px-4 !py-2.5 text-[0.78rem] tracking-wide sm:!px-5" data-magnetic="0.14">
            <span className="sm:hidden">Book</span><span className="hidden sm:inline"><Roll>Book online</Roll></span>
          </a>
          <button
            type="button"
            className="ml-1 grid h-10 w-10 place-items-center rounded-full border border-current/25 lg:hidden"
            aria-expanded={open}
            aria-controls="mnav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute left-0 bottom-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>
      <div id="mnav" hidden={!open} className="border-t border-line bg-bg px-5 pb-8 pt-4 text-ink lg:hidden">
        <ul className="grid gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="font-display block py-2 text-3xl">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`tel:${PHONE_TEL}`} className="mt-3 block text-sm tracking-wide text-muted">
              Call 416 740 5231
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export function BookBar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 420;
      el.toggleAttribute("data-hidden", window.scrollY < window.innerHeight * 0.6 || nearEnd);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div ref={ref} data-hidden className="book-bar fixed inset-x-3 bottom-3 z-40 md:hidden">
      <div className="flex gap-2 rounded-full bg-[#15100d]/92 p-1.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)] ring-1 ring-white/10 backdrop-blur">
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold flex-1 !py-3 text-sm">
          Book online
        </a>
        <a href={`tel:${PHONE_TEL}`} className="btn btn-line-light flex-1 !py-3 text-sm">
          Call the salon
        </a>
      </div>
    </div>
  );
}
