import type { Metadata } from "next";
import { caseStudies } from "@/data/caseStudies";
import { RedirectTo } from "@/components/v2/RedirectTo";

export const dynamicParams = false;
export const metadata: Metadata = { robots: { index: false, follow: true } };

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function OldV2CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <RedirectTo href={`/work/${slug}/`} />;
}
