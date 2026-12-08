import { useMemo, useState } from "react";
import { motion } from "motion/react";
import PageTransition from "../components/PageTransition.jsx";
import Timeline from "../components/Timeline.jsx";
import SplitText from "../components/bits/SplitText.jsx";
import { journey, PHASES } from "../data/journey.js";

export default function Journey() {
  const [filter, setFilter] = useState("All");

  const groups = useMemo(
    () =>
      PHASES.filter((p) => filter === "All" || p === filter)
        .map((phase) => ({ phase, entries: journey.filter((e) => e.phase === phase) }))
        .filter((g) => g.entries.length > 0),
    [filter]
  );

  return (
    <PageTransition className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-20">
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 font-mono text-xs tracking-widest text-accent-2 uppercase">The Journey</p>
        <h1 className="text-4xl font-bold sm:text-6xl">
          <SplitText text="From freshman to OJT." stagger={0.025} />
        </h1>
        <p className="mt-5 text-neutral-400">
          A timeline of my years in Computer Science — the subjects, projects, struggles and wins
          that got me here.
        </p>
      </header>

      {/* Filter chips */}
      <div className="sticky top-16 z-20 -mx-5 mb-12 overflow-x-auto bg-ink/80 px-5 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-full sm:border sm:border-line sm:bg-ink-2/70 sm:px-1.5 sm:py-1.5 sm:w-fit">
        <div className="flex w-max gap-1">
          {["All", ...PHASES].map((p) => (
            <button
              key={p}
              onClick={() => setFilter(p)}
              className={`relative rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-colors ${
                filter === p ? "text-ink" : "text-neutral-400 hover:text-neutral-100"
              }`}
            >
              {filter === p && (
                <motion.span
                  layoutId="chip"
                  className="absolute inset-0 rounded-full bg-neutral-100"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{p}</span>
            </button>
          ))}
        </div>
      </div>

      {groups.length > 0 ? (
        <Timeline key={filter} groups={groups} />
      ) : (
        <p className="rounded-2xl border border-dashed border-line p-10 text-center text-neutral-500">
          No entries for {filter} yet — coming soon.
        </p>
      )}
    </PageTransition>
  );
}
