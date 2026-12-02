import type { Metadata } from "next";
import { Fraunces } from "next/font/google";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Shahad Busaleh — AI Engineer (new design preview)",
  // Preview only: keep it out of search results until it replaces the classic site.
  robots: { index: false, follow: false },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${fraunces.variable} v2 flex-1`}>{children}</div>;
}
