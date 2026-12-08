import ScrollReveal from "./bits/ScrollReveal.jsx";
import JourneyCard from "./JourneyCard.jsx";

// Vertical timeline: one "station" per phase, entries listed beside it.
export default function Timeline({ groups }) {
  return (
    <div className="relative">
      {/* rail */}
      <div className="absolute top-2 bottom-0 left-[11px] w-px bg-gradient-to-b from-violet-500/70 via-white/10 to-cyan-400/60 md:left-[167px]" />

      <div className="space-y-14">
        {groups.map(({ phase, entries }, gi) => (
          <section key={phase} className="relative md:grid md:grid-cols-[168px_1fr] md:gap-10">
            {/* phase label + node */}
            <div className="mb-5 flex items-center gap-4 pl-0 md:mb-0 md:block md:pr-10 md:text-right">
              <span className="relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-violet-400/50 bg-ink md:absolute md:top-1 md:left-[156px]">
                <span className="h-2 w-2 rounded-full bg-gradient-to-br from-violet-400 to-cyan-300" />
              </span>
              <div className="md:sticky md:top-24">
                <p className="font-mono text-xs text-zinc-500">
                  {String(gi + 1).padStart(2, "0")} / {String(groups.length).padStart(2, "0")}
                </p>
                <h2 className="text-2xl font-semibold">{phase}</h2>
                <p className="text-xs text-zinc-500">
                  {entries.length} {entries.length === 1 ? "entry" : "entries"}
                </p>
              </div>
            </div>

            <div className="grid gap-5 pl-10 sm:grid-cols-2 md:pl-0">
              {entries.map((entry, i) => (
                <ScrollReveal key={entry.slug} delay={i * 0.06}>
                  <JourneyCard entry={entry} />
                </ScrollReveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
