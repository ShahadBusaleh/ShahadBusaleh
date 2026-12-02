import type { Metadata } from "next";
import { RedirectTo } from "@/components/v2/RedirectTo";

export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function OldV2Home() {
  return <RedirectTo href="/" />;
}
