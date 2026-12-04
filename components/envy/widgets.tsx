"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { hours, services } from "./data";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Muted looping reel over a still poster. The poster is the LCP image; the video fades in once it plays.
 *  With reduce motion the video never autoplays and the still stays. */
export function HeroVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = v.current;
    if (!el || reduced()) return;
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (save) return;
    const t = window.setTimeout(() => {
      el.src = src;
      el.play().catch(() => {});
    }, 600);
    return () => window.clearTimeout(t);
  }, [src]);
  return (
    <>
      <Image src={poster} alt={alt} fill priority sizes="(min-width: 1024px) 38vw, 92vw" className="object-cover" />
      <video
        ref={v}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${playing ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}

/** Drag or use arrow keys to compare two stills from the same reel. */
export function BeforeAfter() {
  const [x, setX] = useState(50);
  return (
    <div className="ba relative aspect-[9/14] w-full select-none overflow-hidden rounded-[1.25rem] bg-[#15100d]">
      <Image src="/images/after.jpg" alt="After: long dimensional balayage with soft waves" fill sizes="(min-width: 1024px) 34vw, 92vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
        <Image src="/images/before.jpg" alt="Before: dark hair pinned up, before colour" fill sizes="(min-width: 1024px) 34vw, 92vw" className="object-cover" />
      </div>
      <span className="kicker absolute left-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-[0.6rem] text-white backdrop-blur">Before</span>
      <span className="kicker absolute right-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-[0.6rem] text-white backdrop-blur">After</span>
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${x}%` }}>
        <div className="absolute inset-y-0 -left-px w-[2px] bg-[#f6ede1]/90" />
        <div className="ba-handle absolute top-1/2 -left-6 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-[#f6ede1] text-[#1a1411] shadow-xl">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Compare before and after" />
    </div>
  );
}

/** Numbered service index. Desktop: the photo panel follows the hovered or focused row. Phones: inline thumbnails. */
export function ServicesIndex() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
      <ol className="border-t border-line" data-stagger="0.06">
        {services.map((s, i) => (
          <li key={s.n} className="border-b border-line">
            <div
              tabIndex={0}
              data-active={active === i ? "" : undefined}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="svc-row grid grid-cols-[2.5rem_1fr] gap-x-4 py-7 outline-none md:grid-cols-[3.5rem_1fr] md:py-9"
            >
              <span className="font-display pt-2 text-sm italic text-muted">{s.n}</span>
              <div>
                <h3 className="text-[clamp(1.9rem,3.6vw,3.1rem)] font-light leading-none">{s.name}</h3>
                <p className="mt-4 max-w-xl text-[0.95rem] leading-7 text-text/85">{s.body}</p>
                {s.img ? (
                  <div className="relative mt-5 aspect-[4/3] w-full max-w-sm overflow-hidden rounded-xl lg:hidden">
                    <Image src={s.img} alt={s.alt} fill sizes="92vw" className="object-cover" />
                  </div>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="svc-preview arch relative aspect-[3/4] w-full bg-soft">
            {services.map((s, i) =>
              s.img ? (
                <div key={s.n} data-on={active === i ? "true" : "false"} className="absolute inset-0">
                  <Image src={s.img} alt={s.alt} fill sizes="34vw" className="object-cover" />
                </div>
              ) : (
                <div key={s.n} data-on={active === i ? "true" : "false"} className="absolute inset-0 grid place-items-center bg-[#15100d] text-center">
                  <div className="px-10">
                    <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full bg-[#f6ede1]">
                      <Image src="/images/logo.png" alt="" fill sizes="112px" className="object-cover p-3" />
                    </div>
                    <p className="font-display mt-8 text-4xl font-light text-[#f6ede1]">{s.name}</p>
                    <p className="kicker mt-4 text-[#c9a27a]">at Envy Beauty Salon &amp; Spa</p>
                  </div>
                </div>
              ),
            )}
          </div>
          <p className="mt-4 text-xs tracking-wide text-muted">Photos: real clients of Envy, from the salon&apos;s own gallery.</p>
        </div>
      </div>
    </div>
  );
}

/** Reels play only while on screen. With reduce motion they wait for a tap (native controls). */
export function Reel({ src, poster, title }: { src: string; poster: string; title: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const [rm, setRm] = useState(false);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (reduced()) {
      setRm(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!el.src) el.src = src;
          el.play().catch(() => {});
        } else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src]);
  return (
    <figure className="reel-card w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto">
      <div className="arch-sm relative aspect-[9/16] bg-[#15100d]">
        <Image src={poster} alt="" fill sizes="(min-width: 1024px) 22vw, 72vw" className="object-cover" />
        <video
          ref={v}
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          controls={rm}
          src={rm ? src : undefined}
          aria-label={title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-3">
        <span className="font-display text-xl">{title}</span>
        <span className="kicker text-[0.6rem] text-muted">Reel</span>
      </figcaption>
    </figure>
  );
}

/** Opening hours with today marked, using Toronto time. */
export function Hours() {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => {
    const d = new Intl.DateTimeFormat("en-CA", { weekday: "short", timeZone: "America/Toronto" }).format(new Date());
    setToday(["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(d));
  }, []);
  return (
    <ul className="divide-y divide-white/10 border-y border-white/10">
      {hours.map((h) => (
        <li key={h.d} data-today={today === h.i ? "" : undefined} className="hours-row flex items-center justify-between py-3.5 text-[0.95rem]">
          <span className="flex items-center gap-3">
            <span className="dot h-1.5 w-1.5 rounded-full bg-white/15" />
            {h.d}
            {today === h.i ? <span className="kicker text-[0.58rem] text-[#c9a27a]">Today</span> : null}
          </span>
          <span className={h.t === "Closed" ? "text-[#a8988a]" : ""}>{h.t}</span>
        </li>
      ))}
    </ul>
  );
}
