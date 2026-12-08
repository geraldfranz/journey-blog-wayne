import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import PageTransition from "../components/PageTransition.jsx";
import NotFound from "./NotFound.jsx";
import { journey, formatDate } from "../data/journey.js";

export default function Entry() {
  const { slug } = useParams();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const index = journey.findIndex((e) => e.slug === slug);
  if (index === -1) return <NotFound />;

  const entry = journey[index];
  const prev = journey[index - 1];
  const next = journey[index + 1];

  return (
    <PageTransition>
      {/* reading progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-16 right-0 left-0 z-40 h-0.5 origin-left bg-gradient-to-r from-white to-neutral-400"
      />

      <article className="mx-auto max-w-3xl px-5 pt-12 sm:px-8 sm:pt-16">
        <Link
          to="/journey"
          className="mb-10 inline-flex items-center gap-1.5 text-sm text-neutral-500 transition hover:text-neutral-200"
        >
          <ArrowLeft size={15} /> Back to journey
        </Link>

        <div className="mb-5 flex flex-wrap items-center gap-3 text-sm">
          <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-neutral-200">
            {entry.phase}
          </span>
          <span className="flex items-center gap-1.5 text-neutral-500">
            <CalendarDays size={14} /> {formatDate(entry.date)}
          </span>
        </div>

        <h1 className="text-4xl leading-tight font-bold sm:text-5xl">{entry.title}</h1>
        <p className="mt-5 text-lg text-neutral-400">{entry.excerpt}</p>

        {entry.cover && (
          <img
            src={entry.cover}
            alt=""
            className="mt-10 aspect-[16/9] w-full rounded-2xl border border-line object-cover"
          />
        )}

        <div className="my-10 h-px bg-gradient-to-r from-white/30 via-line to-transparent" />

        <div className="space-y-6 text-[17px] leading-8 text-neutral-300">
          {entry.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {entry.tags?.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2">
            {entry.tags.map((t) => (
              <span
                key={t}
                className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-neutral-400"
              >
                #{t.replace(/\s+/g, "-")}
              </span>
            ))}
          </div>
        )}

        {/* prev / next */}
        <nav className="mt-16 grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link
              to={`/journey/${prev.slug}`}
              className="group rounded-2xl border border-line bg-ink-2/70 p-5 transition hover:border-white/15"
            >
              <span className="flex items-center gap-1.5 text-xs text-neutral-500">
                <ArrowLeft size={13} className="transition group-hover:-translate-x-0.5" /> Previous
              </span>
              <span className="mt-1.5 block font-display text-neutral-100">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to={`/journey/${next.slug}`}
              className="group rounded-2xl border border-line bg-ink-2/70 p-5 text-right transition hover:border-white/15"
            >
              <span className="flex items-center justify-end gap-1.5 text-xs text-neutral-500">
                Next <ArrowRight size={13} className="transition group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1.5 block font-display text-neutral-100">{next.title}</span>
            </Link>
          )}
        </nav>
      </article>
    </PageTransition>
  );
}
