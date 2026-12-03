import type { ReactNode } from "react";
import Link from "next/link";
import Header from "./Header";
import Footer from "./Footer";

export const contactEmail = "nitin@oneorangedigital.com";

export function ContactEmail() {
  return <a href={`mailto:${contactEmail}`} className="break-all text-brand-orange underline underline-offset-4">{contactEmail}</a>;
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-brand-dark sm:text-2xl">{title}</h2>
      <div className="space-y-3 leading-8 text-gray-600 [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">{children}</div>
    </section>
  );
}

export default function LegalPage({ title, description, updated = "September 29, 2026", children }: { title: string; description: string; updated?: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main id="main-content" className="mx-auto w-full max-w-4xl px-5 pb-20 pt-32 sm:px-8 sm:pt-40">
        <Link href="/" className="text-sm text-gray-600 underline underline-offset-4 hover:text-brand-orange">Back to OneOrange</Link>
        <div className="mb-10 mt-8 border-b border-orange-100 pb-10">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-brand-orange">OneOrange · Legal</p>
          <h1 className="font-heading text-4xl leading-tight text-brand-dark sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-gray-600">{description}</p>
          <p className="mt-5 text-sm text-gray-500">Last updated: {updated}</p>
        </div>
        <div className="space-y-10">{children}</div>
        <aside className="mt-12 rounded-2xl border border-orange-100 bg-orange-50 p-6">
          <h2 className="text-lg font-semibold text-brand-dark">Contact OneOrange</h2>
          <p className="mt-2 leading-7 text-gray-600">For questions or requests, email <ContactEmail />.</p>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
