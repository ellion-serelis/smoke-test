import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <p className="mb-4 text-sm uppercase tracking-[0.2em] text-cyan-300">About</p>
        <h1 className="text-4xl font-bold md:text-5xl">Serelis Smoke Test Project</h1>
        <p className="mt-6 text-lg text-slate-300">
          This page exists to validate multi-page routing, visual baseline quality, and deployment integrity for client-facing workflows.
        </p>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="text-xl font-semibold">What this validates</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
            <li>Repository creation under org ownership</li>
            <li>Build + deployment through standard engineering lane</li>
            <li>Domain wiring for production-style smoke checks</li>
          </ul>
        </div>

        <Link href="/" className="mt-8 inline-block rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400">
          Back Home
        </Link>
      </div>
    </main>
  );
}
