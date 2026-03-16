export default function Home() {
  return (
    <main className="min-h-screen bg-background px-6 py-10 text-foreground sm:px-10 lg:px-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <p className="font-mono text-sm text-muted">Next.js 15 starter</p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Mindmap
            </h1>
          </div>
          <span className="rounded-full bg-primary-soft px-3 py-1 font-mono text-xs text-primary">
            App Router + Tailwind
          </span>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-3xl border border-border bg-surface p-8 shadow-[0_8px_24px_rgba(30,36,48,0.1)]">
            <p className="font-mono text-sm text-muted">Scaffold complete</p>
            <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight">
              Start building a document-to-mindmap workspace.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
              The app is bootstrapped with Next.js, TypeScript, Tailwind CSS v4,
              and base product tokens aligned with the PRD.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#184bd1]"
                href="https://nextjs.org/docs"
                rel="noreferrer"
                target="_blank"
              >
                Next.js docs
              </a>
              <a
                className="rounded-full border border-border bg-transparent px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-alt"
                href="https://ui.shadcn.com"
                rel="noreferrer"
                target="_blank"
              >
                shadcn/ui
              </a>
            </div>
          </div>

          <aside className="rounded-3xl border border-border bg-surface p-8">
            <p className="font-mono text-sm text-muted">Next steps</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              <li>Review the product requirements in `docs/PRD.md`.</li>
              <li>Install `shadcn/ui` and set up the first layout primitives.</li>
              <li>Build the upload flow and generation API route.</li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}
