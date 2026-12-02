"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { useLanguage } from "../LanguageProvider";
import { Reveal } from "../Reveal";
import { profile } from "@/data/profile";
import { trackSpotlight } from "@/lib/spotlight";
import { v2Content } from "./content";

/* ---------- Small building blocks ---------- */

function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const common = {
    className,
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "ai":
      return (
        <svg {...common}>
          <rect x="5" y="7" width="14" height="11" rx="3" />
          <path d="M12 7V4M9 12h.01M15 12h.01M9.5 15.5h5M3 11v3M21 11v3" />
        </svg>
      );
    case "product":
      return (
        <svg {...common}>
          <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
        </svg>
      );
    case "enterprise":
      return (
        <svg {...common}>
          <path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />
        </svg>
      );
    case "target":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="0.8" fill="currentColor" />
        </svg>
      );
    case "ruler":
      return (
        <svg {...common}>
          <path d="M4 19h16M6 19V9M10 19v-6M14 19V5M18 19v-9" />
        </svg>
      );
    case "hand":
      return (
        <svg {...common}>
          <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M6.9 8.6H3.6V20h3.3V8.6ZM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.4c0-3-1.6-4.9-4.2-4.9-1.5 0-2.5.8-2.9 1.6V8.6h-3.2V20h3.3v-5.9c0-1.5.6-2.7 2.1-2.7s1.8 1.2 1.8 2.8V20h3.2v-6.6Z" />
        </svg>
      );
    case "github":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common} className={`${className} rtl:-scale-x-100`}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "play":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      );
    default:
      return null;
  }
}

function Sparkle({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor" aria-hidden>
      <path d="M12 2c.5 4.6 2.4 6.9 7 7.5v1c-4.6.6-6.5 2.9-7 7.5h-1c-.5-4.6-2.4-6.9-7-7.5v-1c4.6-.6 6.5-2.9 7-7.5h1Z" />
    </svg>
  );
}

/** A soft hand-drawn underline under a word. */
function Scribble({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10 font-medium text-v2-ink">{children}</span>
      <svg
        className="v2-scribble absolute -bottom-1.5 start-0 h-2.5 w-full text-v2-lav"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M2 7 C 25 2, 50 2, 98 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/* ---------- Project illustrations (pure SVG, no images) ---------- */

function ProjectArt({ kind }: { kind: string }) {
  if (kind === "sada") {
    const bars = [38, 62, 45, 80, 56, 92, 70];
    return (
      <svg viewBox="0 0 200 130" className="h-full w-full" aria-hidden>
        <rect width="200" height="130" rx="14" fill="var(--v2-lav-soft)" />
        <rect x="16" y="16" width="168" height="98" rx="10" fill="white" />
        {bars.map((h, i) => (
          <rect
            key={i}
            className="v2-bar"
            style={{ "--i": i } as CSSProperties}
            x={30 + i * 21}
            y={100 - h * 0.75}
            width="12"
            height={h * 0.75}
            rx="3"
            fill={i === 5 ? "var(--v2-lav)" : "var(--v2-lav-mid)"}
          />
        ))}
        <path d="M34 72 L 55 60 L 76 66 L 97 44 L 118 52 L 139 30 L 160 40" fill="none" stroke="var(--v2-ink)" strokeWidth="1.6" strokeDasharray="3 3" />
        <circle cx="139" cy="30" r="4" fill="var(--v2-lav)" />
        <rect x="120" y="10" width="54" height="14" rx="7" fill="var(--v2-ink)" />
        <text x="147" y="20" textAnchor="middle" fontSize="7" fill="white" fontFamily="sans-serif">+ insight</text>
      </svg>
    );
  }
  if (kind === "yusor") {
    return (
      <svg viewBox="0 0 200 130" className="h-full w-full" aria-hidden>
        <rect width="200" height="130" rx="14" fill="var(--v2-lav-soft)" />
        <rect x="24" y="18" width="104" height="26" rx="10" fill="white" />
        <rect x="34" y="27" width="70" height="4" rx="2" fill="var(--v2-lav-mid)" />
        <rect x="34" y="34" width="46" height="4" rx="2" fill="var(--v2-lav-mid)" />
        <rect x="64" y="52" width="114" height="44" rx="10" fill="var(--v2-lav)" />
        <rect x="74" y="61" width="88" height="4" rx="2" fill="white" opacity=".85" />
        <rect x="74" y="69" width="70" height="4" rx="2" fill="white" opacity=".85" />
        <rect x="74" y="80" width="44" height="10" rx="5" fill="white" />
        <text x="96" y="87.5" textAnchor="middle" fontSize="6.5" fill="var(--v2-lav)" fontFamily="sans-serif">[1] Art. 109</text>
        <rect x="24" y="104" width="78" height="16" rx="8" fill="white" />
        <circle cx="35" cy="112" r="4" fill="var(--v2-lav)" />
        <text x="66" y="115" textAnchor="middle" fontSize="7" fill="var(--v2-ink)" fontFamily="sans-serif">Approve?</text>
      </svg>
    );
  }
  // meeting
  const wave = [8, 18, 12, 26, 16, 30, 10, 22, 14, 28, 12, 20, 8, 16, 24, 10];
  return (
    <svg viewBox="0 0 200 130" className="h-full w-full" aria-hidden>
      <rect width="200" height="130" rx="14" fill="var(--v2-lav-soft)" />
      <rect x="16" y="16" width="168" height="40" rx="10" fill="white" />
      {wave.map((h, i) => (
        <rect
          key={i}
          className="v2-wave"
          style={{ "--i": i } as CSSProperties}
          x={28 + i * 9.5}
          y={36 - h / 2}
          width="4.5"
          height={h}
          rx="2.25"
          fill="var(--v2-lav)"
        />
      ))}
      <rect x="16" y="64" width="168" height="50" rx="10" fill="white" />
      <rect x="28" y="74" width="40" height="5" rx="2.5" fill="var(--v2-ink)" />
      <rect x="28" y="85" width="140" height="4" rx="2" fill="var(--v2-lav-mid)" />
      <rect x="28" y="93" width="120" height="4" rx="2" fill="var(--v2-lav-mid)" />
      <rect x="28" y="101" width="90" height="4" rx="2" fill="var(--v2-lav-mid)" />
      <rect x="136" y="70" width="38" height="12" rx="6" fill="var(--v2-lav)" />
      <text x="155" y="78.5" textAnchor="middle" fontSize="6.5" fill="white" fontFamily="sans-serif">Minutes</text>
    </svg>
  );
}

/* ---------- Page ---------- */

export function V2Home() {
  const { locale, toggleLocale } = useLanguage();
  const c = v2Content[locale];
  const linkedInHandle = "linkedin.com/in/shahadbusaleh";

  return (
    <div className="v2-page min-h-screen bg-v2-bg text-v2-ink">
      {/* Preview banner */}
      <div className="bg-v2-ink px-4 py-2 text-center text-xs text-white/85">
        {c.previewBanner}{" "}
        <Link href="/" className="font-semibold text-v2-lav-mid underline underline-offset-2 hover:text-white">
          {c.nav.classic} →
        </Link>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-v2-line bg-v2-bg/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-v2-lav-soft font-serif text-xl font-semibold text-v2-lav shadow-[inset_0_0_0_1px_var(--v2-line)]">
              SB
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-semibold">
                {locale === "en" ? profile.name : profile.nameAr}
              </span>
              <span className="hidden text-xs text-v2-lav sm:block">{c.nav.subtitle}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {c.nav.links.map((l) => (
              <a key={l.href} href={l.href} className="v2-navlink text-sm font-medium text-v2-ink/75 transition-colors hover:text-v2-ink">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="rounded-full border border-v2-line px-3 py-1.5 text-xs font-semibold text-v2-ink/80 transition-colors hover:border-v2-lav hover:text-v2-lav"
              aria-label="Toggle language"
            >
              {c.nav.lang}
            </button>
            <a
              href="#contact"
              className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-v2-lav px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_var(--v2-lav)] transition-transform hover:-translate-y-0.5"
            >
              <Icon name="mail" className="h-4 w-4" />
              <span className="hidden sm:inline">{c.nav.talk}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden px-5 pb-16 pt-14 lg:pb-24 lg:pt-20">
          <div className="pointer-events-none absolute -top-40 end-[-10rem] h-[34rem] w-[34rem] rounded-full bg-v2-lav-soft blur-3xl" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <p className="hero-animate mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-v2-lav" style={{ animationDelay: "0ms" }}>
                {c.hero.eyebrow}
              </p>
              <h1
                className="hero-animate font-serif text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.4rem]"
                style={{ animationDelay: "100ms" }}
              >
                {c.hero.headlineA}
                <br />
                {c.hero.headlineB}{" "}
                <em className="relative font-medium italic text-v2-lav">
                  {c.hero.headlineEm}
                  <Sparkle className="v2-twinkle absolute -top-3 -end-6 h-5 w-5 text-v2-lav" />
                </em>
              </h1>
              <p className="hero-animate mt-7 max-w-xl text-lg leading-relaxed text-v2-ink/70" style={{ animationDelay: "220ms" }}>
                {c.hero.sub.map((part, i) =>
                  typeof part === "string" ? <span key={i}>{part}</span> : <Scribble key={i}>{part.u}</Scribble>,
                )}
              </p>

              <div className="hero-animate mt-9 flex flex-wrap gap-3" style={{ animationDelay: "320ms" }}>
                <a
                  href="#work"
                  className="btn-sheen group inline-flex items-center gap-2 rounded-xl bg-v2-lav px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_var(--v2-lav)] transition-transform hover:-translate-y-0.5"
                >
                  {c.hero.ctaWork}
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-v2-lav/40 px-6 py-3 text-sm font-semibold text-v2-lav transition-colors hover:border-v2-lav hover:bg-v2-lav-soft"
                >
                  <Icon name="linkedin" className="h-4 w-4" />
                  {c.hero.ctaLinkedIn}
                </a>
              </div>

              <p className="hero-animate mt-8 flex items-start gap-2.5 text-sm text-v2-ink/65" style={{ animationDelay: "420ms" }}>
                <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                {c.hero.openTo}
              </p>
            </div>

            {/* Hero composition */}
            <div className="hero-animate relative mx-auto h-[25rem] w-full max-w-md sm:h-[28rem]" style={{ animationDelay: "200ms" }}>
              <div className="absolute inset-6 rounded-full border-2 border-dashed border-v2-lav/25 v2-orbit" aria-hidden />
              <Sparkle className="v2-twinkle absolute start-4 top-6 h-5 w-5 text-v2-lav/60" />
              <Sparkle className="v2-twinkle absolute bottom-10 end-2 h-4 w-4 text-v2-lav/50" style={{ animationDelay: "1.2s" }} />

              {/* Center monogram */}
              <div className="absolute left-1/2 top-1/2 grid h-48 w-48 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2.2rem] bg-gradient-to-br from-v2-lav to-[#5b3fb8] shadow-[0_30px_60px_-24px_var(--v2-lav)] sm:h-56 sm:w-56">
                <div className="text-center text-white">
                  <p className="font-serif text-6xl font-semibold sm:text-7xl">SB</p>
                  <p className="mt-1 text-sm font-medium text-white/80">{profile.nameAr}</p>
                </div>
              </div>

              {/* Floating proof cards */}
              <div className="v2-float absolute start-0 top-4 w-36 rounded-2xl border border-v2-line bg-white p-3.5 shadow-[0_18px_40px_-20px_rgba(60,40,120,0.35)]">
                <p className="font-serif text-3xl font-semibold text-v2-lav">{c.hero.cards.faithfulness.value}</p>
                <p className="text-xs font-semibold">{c.hero.cards.faithfulness.label}</p>
                <p className="text-[11px] text-v2-ink/55">{c.hero.cards.faithfulness.note}</p>
              </div>

              <div className="v2-float absolute end-0 top-0 w-40 rounded-2xl border border-v2-line bg-white p-3.5 shadow-[0_18px_40px_-20px_rgba(60,40,120,0.35)]" style={{ animationDelay: "-2s" }}>
                <p className="font-serif text-2xl font-semibold text-v2-lav">{c.hero.cards.agents.value}</p>
                <p className="text-xs font-semibold">{c.hero.cards.agents.label}</p>
                <p className="text-[11px] text-v2-ink/55">{c.hero.cards.agents.note}</p>
              </div>

              <div className="v2-float absolute bottom-2 start-0 w-44 rounded-2xl border border-v2-line bg-white p-3.5 shadow-[0_18px_40px_-20px_rgba(60,40,120,0.35)]" style={{ animationDelay: "-4s" }}>
                <p className="font-serif text-xl font-semibold text-v2-lav">{c.hero.cards.award.value}</p>
                <p className="text-xs font-semibold">{c.hero.cards.award.label}</p>
                <p className="text-[11px] text-v2-ink/55">{c.hero.cards.award.note}</p>
              </div>

              <div className="v2-float absolute bottom-6 end-0 w-48 rounded-2xl border border-v2-line bg-white p-4 shadow-[0_18px_40px_-20px_rgba(60,40,120,0.35)]" style={{ animationDelay: "-1s" }}>
                <p className="mb-2 text-xs font-semibold text-v2-lav">{c.hero.cards.checklistTitle}</p>
                <ul className="space-y-1.5">
                  {c.hero.cards.checklist.map((item, i) => (
                    <li key={item} className="v2-check flex items-center gap-2 text-[13px]" style={{ "--i": i } as CSSProperties}>
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-v2-lav-soft text-v2-lav">
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Pillars strip */}
        <section className="px-5">
          <Reveal className="mx-auto max-w-6xl">
            <div className="grid gap-px overflow-hidden rounded-3xl border border-v2-line bg-v2-line md:grid-cols-3">
              {c.pillars.map((p, i) => (
                <div key={p.title} className="pop flex items-start gap-4 bg-white p-6" style={{ "--i": i * 3 } as CSSProperties}>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-v2-lav-soft text-v2-lav">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em]">{p.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-v2-ink/60">{p.items}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-24 px-5 py-20 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="flex items-center gap-3 font-serif text-3xl font-semibold sm:text-4xl">
                  <Sparkle className="h-6 w-6 text-v2-lav" />
                  {c.work.title}
                </h2>
                <svg className="heading-bar ms-9 mt-1 h-3 w-48 origin-left text-v2-lav rtl:origin-right" viewBox="0 0 200 12" aria-hidden>
                  <path d="M2 8 C 60 2, 120 2, 198 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <p className="max-w-sm text-sm text-v2-ink/60">{c.work.subtitle}</p>
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-3">
              {c.work.featured.map((p, index) => (
                <Reveal key={p.id} delay={index * 90}>
                  <div
                    onMouseMove={trackSpotlight}
                    className="spotlight v2-card group relative flex h-full flex-col rounded-3xl border border-v2-line bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-v2-lav/40 hover:shadow-[0_24px_50px_-24px_rgba(60,40,120,0.4)]"
                  >
                    <div className="mb-5 aspect-[20/13] overflow-hidden rounded-2xl">
                      <ProjectArt kind={p.art} />
                    </div>
                    <h3 className="text-lg font-bold">
                      <Link href={p.href} className="after:absolute after:inset-0 after:rounded-3xl after:content-['']">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-v2-lav">{p.tags}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-v2-ink/65">{p.body}</p>
                    <p className="mt-3 text-xs text-v2-ink/60">
                      <span className="font-semibold text-v2-ink">{c.work.myRole}:</span> {p.role}
                    </p>
                    <p className="mt-4 rounded-xl bg-v2-lav-soft px-3 py-2 text-xs font-semibold text-v2-ink">{p.metric}</p>
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/demo relative z-10 mt-3 inline-flex items-center gap-2 self-start rounded-full bg-v2-ink px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-v2-lav"
                      >
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-white/15 transition-transform group-hover/demo:scale-110">
                          <Icon name="play" className="h-3 w-3" />
                        </span>
                        {c.work.demo}
                      </a>
                    )}
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {p.chips.map((chip, i) => (
                          <span
                            key={chip}
                            className="pop rounded-md border border-v2-line px-2 py-0.5 text-[11px] font-medium text-v2-ink/70"
                            style={{ "--i": i } as CSSProperties}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        {p.repo && (
                          <a
                            href={p.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-10 grid h-9 w-9 place-items-center rounded-full border border-v2-line text-v2-ink/70 transition-colors hover:border-v2-lav hover:text-v2-lav"
                            aria-label={`${c.work.code}: ${p.title}`}
                            title={c.work.code}
                          >
                            <Icon name="github" className="h-4 w-4" />
                          </a>
                        )}
                        <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-v2-ink/80 transition-colors group-hover:border-v2-lav group-hover:bg-v2-lav group-hover:text-white" aria-hidden>
                          <Icon name="arrow" className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-14">
              <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-v2-ink/55">{c.work.moreTitle}</h3>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-3">
              {c.work.more.map((p, i) => (
                <Reveal key={p.title} delay={i * 70}>
                  <div
                    onMouseMove={trackSpotlight}
                    className="spotlight h-full rounded-2xl border border-v2-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-v2-lav/40"
                  >
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <p className="font-bold">{p.title}</p>
                      <span className="rounded-full bg-v2-lav-soft px-2.5 py-0.5 text-[11px] font-semibold text-v2-lav">{p.badge}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-v2-ink/65">{p.body}</p>
                    {p.link && (
                      <a
                        href={p.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-v2-lav hover:underline"
                      >
                        {p.link.label}
                        <Icon name="arrow" className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-24 bg-white px-5 py-20 lg:py-24">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-10">
              <h2 className="font-serif text-3xl font-semibold sm:text-4xl">{c.experience.title}</h2>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {c.experience.items.map((e, i) => (
                <Reveal key={e.org} delay={i * 90}>
                  <div className="relative h-full rounded-2xl border border-v2-line bg-v2-bg p-6">
                    <span className="absolute -top-3 start-6 rounded-full bg-v2-ink px-3 py-1 text-[11px] font-semibold text-white">
                      {e.period}
                    </span>
                    <p className="mt-2 font-bold">{e.role}</p>
                    <p className="text-sm font-medium text-v2-lav">{e.org}</p>
                    <p className="mt-3 text-sm leading-relaxed text-v2-ink/65">{e.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 px-5 py-20 lg:py-24">
          <Reveal className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-[2rem] border border-v2-line bg-gradient-to-br from-v2-lav-soft via-white to-v2-lav-soft p-8 sm:p-12">
              <Sparkle className="v2-twinkle absolute end-10 top-8 h-6 w-6 text-v2-lav/50" />
              <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
                <div>
                  <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                    {c.about.titleA}
                    <br />
                    <em className="font-medium italic text-v2-lav">{c.about.titleB}</em>
                  </h2>
                  <p className="mt-5 leading-relaxed text-v2-ink/70">{c.about.body}</p>
                  <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {c.about.principles.map((p, i) => (
                      <div
                        key={p.label}
                        className="pop flex flex-col items-center gap-2 rounded-2xl bg-white/80 p-3 text-center shadow-[inset_0_0_0_1px_var(--v2-line)]"
                        style={{ "--i": i * 2 } as CSSProperties}
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-v2-lav-soft text-v2-lav">
                          <Icon name={p.icon} />
                        </span>
                        <span className="text-xs font-semibold leading-snug">{p.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl bg-white p-6 shadow-[inset_0_0_0_1px_var(--v2-line)] sm:p-8">
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-v2-lav">{c.about.recognitionTitle}</p>
                  <ul className="space-y-3">
                    {c.about.recognition.map((r, i) => (
                      <li key={r} className="pop flex items-start gap-3 text-sm" style={{ "--i": i } as CSSProperties}>
                        <Sparkle className="mt-0.5 h-4 w-4 shrink-0 text-v2-lav" />
                        {r}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={profile.links.credly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-v2-lav hover:underline"
                  >
                    Credly
                    <Icon name="arrow" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center gap-5 rounded-3xl bg-white p-5 shadow-[inset_0_0_0_1px_var(--v2-line)] sm:flex-row sm:p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH}/v2/web-without-limits.jpg`}
                  alt={c.about.speaking.alt}
                  width={1080}
                  height={1350}
                  loading="lazy"
                  className="h-40 w-32 shrink-0 rotate-[-3deg] rounded-xl object-cover shadow-[0_14px_30px_-14px_rgba(20,60,50,0.6)] transition-transform duration-300 hover:rotate-0 hover:scale-105"
                />
                <div className="text-center sm:text-start">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-v2-lav">{c.about.speaking.label}</p>
                  <p className="mt-1.5 font-bold">{c.about.speaking.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-v2-ink/65">{c.about.speaking.body}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 px-5 pb-16">
          <Reveal className="mx-auto max-w-6xl">
            <div className="relative flex flex-col gap-6 rounded-3xl border border-v2-line bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-serif text-2xl font-semibold">
                  {c.contact.titleA} <em className="font-medium italic text-v2-lav">{c.contact.titleB}</em>
                </p>
                <p className="mt-1 text-sm text-v2-ink/55">{c.contact.freelance}</p>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                {[
                  { icon: "mail", label: profile.email, href: `mailto:${profile.email}` },
                  { icon: "linkedin", label: linkedInHandle, href: profile.links.linkedin },
                  { icon: "github", label: "github.com/ShahadBusaleh", href: profile.links.github },
                ].map((l) => (
                  <a
                    key={l.icon}
                    href={l.href}
                    target={l.icon === "mail" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-v2-ink/75 transition-colors hover:text-v2-lav"
                    dir="ltr"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-v2-lav-soft text-v2-lav transition-transform group-hover:scale-110">
                      <Icon name={l.icon} className="h-4 w-4" />
                    </span>
                    {l.label}
                  </a>
                ))}
              </div>
              <div className="v2-note absolute -top-6 end-6 hidden rotate-[-5deg] rounded-md bg-v2-lav-soft px-4 py-3 font-serif text-sm italic text-v2-ink shadow-[0_10px_24px_-12px_rgba(60,40,120,0.5)] lg:block">
                {c.contact.note} ♡
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-v2-line px-5 py-8 text-center text-xs text-v2-ink/50">
        © {new Date().getFullYear()} {locale === "en" ? profile.name : profile.nameAr} · {c.footer}
      </footer>
    </div>
  );
}
