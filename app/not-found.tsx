"use client";

import Link from "next/link";
import siteMetadata from "@/data/siteMetadata";

export default function NotFound() {
  return (
    <html lang={siteMetadata.locale.replace("_", "-").toLowerCase()}>
      <body className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex w-full max-w-3xl flex-col items-center gap-6 p-16 text-center">
          <h1 className="text-4xl font-bold">404 — Page Not Found</h1>
          <p className="text-lg text-zinc-600">We couldn't find the page you were looking for.</p>
          <Link
            href="/"
            className="mt-4 inline-flex rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
          >
            Go home
          </Link>
          <p className="mt-6 text-sm text-zinc-500">If you think this is an error, contact <a href={`mailto:${siteMetadata.email}`} className="underline">{siteMetadata.email}</a>.</p>
        </main>
      </body>
    </html>
  );
}
