import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex max-w-6xl flex-col px-6 py-20">
        <div className="mb-10 inline-flex w-fit items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-1 text-xs tracking-wide text-cyan-300">
          Client Smoke Test
        </div>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Clean, modern Next.js delivery pipeline — live and production-ready.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          This is a deployment smoke test for Serelis engineering flow: build, ship, and verify under a managed subdomain.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/about"
            className="rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            View About Page
          </Link>
          <a
            href="https://github.com/serelis-org/smoke-test"
            className="rounded-xl border border-slate-700 px-5 py-3 font-semibold transition hover:border-slate-500 hover:bg-slate-900"
            target="_blank"
            rel="noreferrer"
          >
            Repository
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-20 md:grid-cols-3">
        {[
          ["Fast", "Next.js App Router with TypeScript and Tailwind."],
          ["Trackable", "Built to align with ticketed, auditable worker execution."],
          ["Deployable", "Ready for Vercel + custom domain in minutes."],
        ].map(([title, copy]) => (
          <div key={title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-slate-300">{copy}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
