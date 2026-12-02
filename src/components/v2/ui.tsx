"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { useLanguage } from "../LanguageProvider";
import { profile } from "@/data/profile";
import { v2Content } from "./content";

/* ---------- Small building blocks ---------- */

export function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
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

export function Sparkle({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor" aria-hidden>
      <path d="M12 2c.5 4.6 2.4 6.9 7 7.5v1c-4.6.6-6.5 2.9-7 7.5h-1c-.5-4.6-2.4-6.9-7-7.5v-1c4.6-.6 6.5-2.9 7-7.5h1Z" />
    </svg>
  );
}

/** A soft hand-drawn underline under a word. */
export function Scribble({ children }: { children: ReactNode }) {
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

export function ProjectArt({ kind }: { kind: string }) {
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
  if (kind === "travel") {
    return (
      <svg viewBox="0 0 200 130" className="h-full w-full" aria-hidden>
        <rect width="200" height="130" rx="14" fill="var(--v2-lav-soft)" />
        <path className="v2-route" d="M30 100 C 60 40, 110 120, 170 30" fill="none" stroke="var(--v2-lav)" strokeWidth="2.4" strokeDasharray="5 5" strokeLinecap="round" />
        <circle cx="30" cy="100" r="6" fill="white" stroke="var(--v2-lav)" strokeWidth="2.5" />
        <g transform="translate(170 30)">
          <path d="M0 -12 C 7 -12 10 -6 10 -2 C 10 5 0 14 0 14 C 0 14 -10 5 -10 -2 C -10 -6 -7 -12 0 -12 Z" fill="var(--v2-lav)" />
          <circle cy="-3" r="3.5" fill="white" />
        </g>
        <rect x="104" y="78" width="80" height="40" rx="8" fill="white" />
        <text x="114" y="92" fontSize="7" fill="var(--v2-ink)" fontFamily="sans-serif" fontWeight="bold">Day 2 · AlUla</text>
        <rect x="114" y="98" width="56" height="4" rx="2" fill="var(--v2-lav-mid)" />
        <rect x="114" y="106" width="40" height="4" rx="2" fill="var(--v2-lav-mid)" />
        <rect x="18" y="16" width="62" height="18" rx="9" fill="var(--v2-ink)" />
        <text x="49" y="28" textAnchor="middle" fontSize="7.5" fill="white" fontFamily="sans-serif">1,840 SAR</text>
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

/* ---------- Page chrome shared by every v2 page ---------- */

export function V2Shell({
  children,
  home = false,
  classicHref = "/",
}: {
  children: ReactNode;
  home?: boolean;
  classicHref?: string;
}) {
  const { locale, toggleLocale } = useLanguage();
  const c = v2Content[locale];
  const to = (hash: string) => (home ? hash : `/v2/${hash}`);

  return (
    <div className="v2-page min-h-screen bg-v2-bg text-v2-ink">
      {/* Preview banner */}
      <div className="bg-v2-ink px-4 py-2 text-center text-xs text-white/85">
        {c.previewBanner}{" "}
        <Link href={classicHref} className="font-semibold text-v2-lav-mid underline underline-offset-2 hover:text-white">
          {c.nav.classic} →
        </Link>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-v2-line bg-v2-bg/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <Link href={home ? "#top" : "/v2/"} className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-v2-lav-soft font-serif text-xl font-semibold text-v2-lav shadow-[inset_0_0_0_1px_var(--v2-line)]">
              SB
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-semibold">
                {locale === "en" ? profile.name : profile.nameAr}
              </span>
              <span className="hidden text-xs text-v2-lav sm:block">{c.nav.subtitle}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {c.nav.links.map((l) => (
              <Link key={l.href} href={to(l.href)} className="v2-navlink text-sm font-medium text-v2-ink/75 transition-colors hover:text-v2-ink">
                {l.label}
              </Link>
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
            <Link
              href={to("#contact")}
              className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-v2-lav px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_var(--v2-lav)] transition-transform hover:-translate-y-0.5"
            >
              <Icon name="mail" className="h-4 w-4" />
              <span className="hidden sm:inline">{c.nav.talk}</span>
            </Link>
          </div>
        </div>
      </header>
      {children}

      <footer className="border-t border-v2-line px-5 py-8 text-center text-xs text-v2-ink/50">
        © {new Date().getFullYear()} {locale === "en" ? profile.name : profile.nameAr} · {c.footer}
      </footer>
    </div>
  );
}
