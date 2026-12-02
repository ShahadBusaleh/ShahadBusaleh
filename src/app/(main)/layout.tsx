import type { Metadata } from "next";
import { Fraunces } from "next/font/google";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Shahad Busaleh — AI Product Builder",
};

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${fraunces.variable} v2 flex-1`}>{children}</div>;
}
