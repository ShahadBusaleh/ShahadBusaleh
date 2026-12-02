"use client";

import type { CSSProperties } from "react";
import { skills } from "@/data/projects";
import { useLanguage } from "./LanguageProvider";
import { ui } from "@/lib/i18n";
import { Reveal } from "./Reveal";
import { trackSpotlight } from "@/lib/spotlight";

const skillGroups = [
  {
    key: "productAi" as const,
    labelEn: "Product & AI",
    labelAr: "المنتج والذكاء الاصطناعي",
  },
  { key: "engineering" as const, labelEn: "Engineering", labelAr: "الهندسة" },
  { key: "data" as const, labelEn: "Data", labelAr: "البيانات" },
  {
    key: "cloudSecurity" as const,
    labelEn: "Cloud & Security",
    labelAr: "السحابة والأمان",
  },
];

export function Skills() {
  const { locale } = useLanguage();
  const t = ui[locale];

  return (
    <section id="skills" className="bg-brand-teal-dark px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-brand-cream sm:text-4xl">
            {t.skills}
          </h2>
          <div className="mx-auto heading-bar mt-4 h-1 w-16 rounded-full bg-brand-cream" />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.key} delay={index * 70}>
              <div
                onMouseMove={trackSpotlight}
                className="spotlight spotlight-dark h-full rounded-2xl border border-brand-cream/10 bg-brand-teal/50 p-6 transition-colors duration-300 hover:border-brand-cream/30"
              >
                <h3 className="mb-4 font-semibold text-brand-cream">
                  {locale === "en" ? group.labelEn : group.labelAr}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills[group.key].map((skill, i) => (
                    <span
                      key={skill}
                      style={{ "--i": i } as CSSProperties}
                      className="pop cursor-default rounded-full bg-brand-cream/15 px-3 py-1 text-xs font-medium text-brand-cream hover:bg-brand-cream/25"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
