const status = [
  { part: "Web app", state: "Deployed", done: true },
  { part: "Database and sign-in", state: "Not built yet", done: false },
  { part: "Video worker", state: "Not built yet", done: false },
  { part: "Buffer", state: "Not connected", done: false },
];

const captionStyle = {
  WebkitTextStroke: "6px #000",
  paintOrder: "stroke fill",
  fontFamily: 'Impact, "Arial Black", system-ui, sans-serif',
} as const;

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-14 px-6 py-16 md:flex-row md:items-center md:gap-20">
      <section className="max-w-md">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">AutoClip AI</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink/80">
          Upload a long video you own. Review the vertical clips it finds, with captions already
          burned in. Send the ones you approve to Buffer.
        </p>
        <p className="mt-3 text-ink/80">Nothing is published until you click it.</p>

        <dl className="mt-10 divide-y divide-ink/15 border-y border-ink/15 text-sm">
          {status.map((s) => (
            <div key={s.part} className="flex items-center justify-between py-3">
              <dt>{s.part}</dt>
              <dd className={s.done ? "font-medium text-moss" : "text-ink/55"}>{s.state}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-ink/60">
          Check the API at <a className="underline" href="/api/health">/api/health</a>.
        </p>
      </section>

      <div
        aria-hidden="true"
        className="relative mx-auto aspect-[9/16] w-56 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-b from-moss via-ink to-ink sm:w-64"
      >
        <div className="absolute inset-x-0 bottom-[22%] px-4 text-center text-[1.7rem] font-black uppercase leading-[1.05] text-white" style={captionStyle}>
          the <span className="text-signal">best</span> part
        </div>
      </div>
    </main>
  );
}
