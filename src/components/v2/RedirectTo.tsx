"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** The new design used to live under /v2/; send old links to its new home. */
export function RedirectTo({ href }: { href: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(href);
  }, [href, router]);

  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${href}`} />
      <p className="p-8 text-center text-sm">
        <Link href={href} className="underline">
          Continue →
        </Link>
      </p>
    </>
  );
}
