"use client";

import Image from "next/image";
import { profile } from "@/data/profile";
import { useLanguage } from "./LanguageProvider";
import { ui } from "@/lib/i18n";
import { AgentNetwork } from "./AgentNetwork";

export function Hero() {
  const { locale } = useLanguage();
  const t = ui[locale];

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-brand-teal px-6 pb-24 pt-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(232,222,201,0.12),transparent_50%)]" />
      <div className="blob pointer-events-none absolute left-1/3 top-1/4 h-80 w-80 rounded-full bg-brand-teal-light/40 blur-3xl [animation-duration:24s]" aria-hidden />
      <AgentNetwork />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-10 text-center lg:flex-row lg:items-center lg:gap-14 lg:text-start">
        <div className="hero-animate shrink-0" style={{ animationDelay: "0ms" }}>
          <div className="photo-float relative mx-auto h-44 w-44 sm:h-52 sm:w-52 lg:h-64 lg:w-64">
          <div className="absolute -inset-[3px] overflow-hidden rounded-[calc(1.75rem+3px)]" aria-hidden>
            <div className="photo-ring" />
          </div>
          <div className="relative h-full w-full overflow-hidden rounded-[1.75rem] ring-1 ring-brand-cream/20 shadow-[0_20px_50px_-20px_rgba(26,47,53,0.55)]">
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH}/profile.webp`}
              alt={locale === "en" ? profile.name : profile.nameAr}
              width={512}
              height={512}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          </div>
        </div>

        <div className="flex-1 space-y-6">
          <p
            className="hero-animate text-sm font-semibold uppercase tracking-[0.25em] text-brand-cream/70"
            style={{ animationDelay: "120ms" }}
          >
            {locale === "en" ? profile.title : profile.titleAr}
          </p>
          <h1
            className="hero-animate text-4xl font-bold leading-tight text-brand-cream sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "220ms" }}
          >
            <span className="text-shimmer">
              {locale === "en" ? profile.name : profile.nameAr}
            </span>
          </h1>
          <p
            className="hero-animate mx-auto max-w-2xl text-lg leading-relaxed text-brand-cream/85 lg:mx-0"
            style={{ animationDelay: "320ms" }}
          >
            {locale === "en" ? profile.tagline : profile.taglineAr}
          </p>
          <p
            className="hero-animate mx-auto max-w-2xl text-sm font-medium leading-relaxed text-brand-cream/75 lg:mx-0"
            style={{ animationDelay: "370ms" }}
          >
            {locale === "en" ? profile.highlights : profile.highlightsAr}
          </p>

          <div
            className="hero-animate flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            style={{ animationDelay: "420ms" }}
          >
            <a
              href="#projects"
              className="btn-sheen rounded-full bg-brand-cream px-6 py-3 text-sm font-semibold text-brand-teal-dark transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cream"
            >
              {t.featuredWork}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-brand-cream/40 px-6 py-3 text-sm font-semibold text-brand-cream transition-colors hover:bg-brand-cream/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cream"
            >
              {t.getInTouch}
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-brand-cream/40 px-6 py-3 text-sm font-semibold text-brand-cream transition-colors hover:bg-brand-cream/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cream"
            >
              GitHub
            </a>
          </div>

          <p
            className="hero-animate text-sm text-brand-cream/85"
            style={{ animationDelay: "520ms" }}
          >
            <span className="font-semibold text-brand-cream">{t.openTo}:</span>{" "}
            {locale === "en" ? profile.openTo : profile.openToAr}
          </p>
        </div>
      </div>

      <a
        href="#projects"
        className="hero-animate absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        style={{ animationDelay: "800ms" }}
        aria-label={t.featuredWork}
      >
        <span className="flex h-9 w-6 justify-center rounded-full border-2 border-brand-cream/50 pt-1.5">
          <span className="scroll-cue-dot h-2 w-1 rounded-full bg-brand-cream" />
        </span>
        <span className="hidden text-[11px] tracking-wide text-brand-cream/55 md:block">
          {locale === "en"
            ? "Tip: click the background to send messages between the agents"
            : "جرّب: انقر على الخلفية لإرسال رسائل بين الوكلاء"}
        </span>
      </a>
    </section>
  );
}
