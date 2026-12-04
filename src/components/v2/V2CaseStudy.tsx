"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useLanguage } from "../LanguageProvider";
import { Reveal } from "../Reveal";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { trackSpotlight } from "@/lib/spotlight";
import { v2Content } from "./content";
import { Icon, ProjectArt, Sparkle, V2Shell } from "./ui";

const ART: Record<string, string> = {
  sada: "sada",
  yusor: "yusor",
  "meeting-assistant": "meeting",
  "travel-in": "travel",
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-2.5 font-serif text-2xl font-semibold sm:text-3xl">
      <Sparkle className="h-5 w-5 text-v2-lav" />
      {children}
    </h2>
  );
}

export function V2CaseStudy({ slug }: { slug: string }) {
  const { locale } = useLanguage();
  const c = v2Content[locale];
  const cs = getCaseStudy(slug);
  if (!cs) return null;
  const d = cs[locale];
  const others = caseStudies.filter((o) => o.slug !== slug);

  return (
    <V2Shell>
      <main>
        {/* Header */}
        <section className="relative overflow-hidden px-5 pb-12 pt-10 lg:pb-16 lg:pt-14">
          <div className="pointer-events-none absolute -top-40 end-[-10rem] h-[30rem] w-[30rem] rounded-full bg-v2-lav-soft blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-6xl">
            <Link
              href="/#work"
              className="hero-animate group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-v2-ink/60 transition-colors hover:text-v2-lav"
            >
              <Icon name="arrow" className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1 rtl:rotate-0 rtl:group-hover:translate-x-1" />
              {c.caseStudy.back}
            </Link>

            <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <span className="hero-animate inline-block rounded-full bg-v2-lav-soft px-3 py-1 text-xs font-semibold text-v2-lav" style={{ animationDelay: "60ms" }}>
                  {cs.badge[locale]}
                </span>
                <h1 className="hero-animate mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl" style={{ animationDelay: "120ms" }}>
                  {d.title}
                </h1>
                <p className="hero-animate mt-4 text-sm leading-relaxed text-v2-ink/60" style={{ animationDelay: "200ms" }}>
                  {d.context}
                </p>
                {cs.links && cs.links.length > 0 && (
                  <div className="hero-animate mt-6 flex flex-wrap gap-3" style={{ animationDelay: "280ms" }}>
                    {cs.links.map((l) => {
                      const isRepo = l.href.includes("github.com");
                      return (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            isRepo
                              ? "inline-flex items-center gap-2 rounded-xl border-2 border-v2-lav/40 px-5 py-2.5 text-sm font-semibold text-v2-lav transition-colors hover:border-v2-lav hover:bg-v2-lav-soft"
                              : "btn-sheen inline-flex items-center gap-2 rounded-xl bg-v2-lav px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_var(--v2-lav)] transition-transform hover:-translate-y-0.5"
                          }
                        >
                          <Icon name={isRepo ? "github" : l.href.includes("drive.google.com") ? "play" : "external"} className="h-4 w-4" />
                          {locale === "en" ? l.label : l.labelAr}
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
              <div className="hero-animate mx-auto w-full max-w-sm" style={{ animationDelay: "160ms" }}>
                <div className="v2-float overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(60,40,120,0.5)]">
                  <ProjectArt kind={ART[slug] ?? "sada"} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem / audience / role */}
        <section className="px-5">
          <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3">
            {[
              { icon: "target", label: c.caseStudy.problem, body: d.problem },
              { icon: "hand", label: c.caseStudy.audience, body: d.audience },
              { icon: "product", label: c.caseStudy.role, body: d.role },
            ].map((b, i) => (
              <Reveal key={b.label} delay={i * 80}>
                <div
                  onMouseMove={trackSpotlight}
                  className="spotlight h-full rounded-3xl border border-v2-line bg-white p-6"
                >
                  <span className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-v2-lav-soft text-v2-lav">
                    <Icon name={b.icon} />
                  </span>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-v2-lav">{b.label}</p>
                  <p className="text-sm leading-relaxed text-v2-ink/75">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Decisions */}
        <section className="px-5 py-16 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle>{c.caseStudy.decisions}</SectionTitle>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2">
              {d.decisions.map((dec, i) => (
                <Reveal key={dec.title} delay={(i % 2) * 80}>
                  <div className="relative h-full rounded-3xl border border-v2-line bg-white p-6">
                    <span className="absolute -top-3 start-6 grid h-7 w-7 place-items-center rounded-full bg-v2-ink font-serif text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <p className="mt-2 font-bold">{dec.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-v2-ink/70">{dec.body}</p>
                    {dec.tradeoff && (
                      <p className="mt-4 rounded-2xl bg-v2-lav-soft px-4 py-3 text-[13px] leading-relaxed text-v2-ink/80">
                        <span className="font-semibold text-v2-lav">{c.caseStudy.tradeoff}: </span>
                        {dec.tradeoff}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Outcome + next + stack */}
        <section className="px-5 pb-16">
          <Reveal className="mx-auto max-w-6xl">
            <div className="grid gap-6 rounded-[2rem] border border-v2-line bg-gradient-to-br from-v2-lav-soft via-white to-v2-lav-soft p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <SectionTitle>{c.caseStudy.outcome}</SectionTitle>
                <ul className="space-y-3">
                  {d.outcome.map((o, i) => (
                    <li key={o} className="pop flex items-start gap-3 text-sm leading-relaxed" style={{ "--i": i * 2 } as CSSProperties}>
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-v2-lav text-white">
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <div className="rounded-3xl bg-white p-6 shadow-[inset_0_0_0_1px_var(--v2-line)]">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-v2-lav">{c.caseStudy.next}</p>
                  <p className="text-sm leading-relaxed text-v2-ink/75">{d.next}</p>
                </div>
                <div>
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-v2-ink/50">{c.caseStudy.stack}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {cs.stack.map((s, i) => (
                      <span key={s} className="pop rounded-md border border-v2-line bg-white px-2.5 py-1 text-xs font-medium text-v2-ink/75" style={{ "--i": i } as CSSProperties}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Other case studies */}
        <section className="px-5 pb-20">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-v2-ink/55">{c.caseStudy.moreWork}</h2>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-3">
              {others.map((o, i) => (
                <Reveal key={o.slug} delay={i * 70} className="min-w-0">
                  <Link
                    href={`/work/${o.slug}/`}
                    onMouseMove={trackSpotlight}
                    className="spotlight group flex h-full items-center gap-4 rounded-2xl border border-v2-line bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-v2-lav/40"
                  >
                    <span className="h-16 w-24 shrink-0 overflow-hidden rounded-xl">
                      <ProjectArt kind={ART[o.slug] ?? "sada"} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-bold">{o[locale].title.split(" — ")[0]}</span>
                      <span className="block truncate text-xs text-v2-lav">{o.badge[locale]}</span>
                    </span>
                    <Icon name="arrow" className="h-4 w-4 shrink-0 text-v2-ink/40 transition-transform group-hover:translate-x-1 group-hover:text-v2-lav rtl:group-hover:-translate-x-1" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </V2Shell>
  );
}
