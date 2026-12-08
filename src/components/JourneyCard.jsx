import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import SpotlightCard from "./bits/SpotlightCard.jsx";
import { formatDate } from "../data/journey.js";

export default function JourneyCard({ entry }) {
  return (
    <Link to={`/journey/${entry.slug}`} className="block h-full focus:outline-none">
      <SpotlightCard className="h-full focus-within:border-white/20">
        {entry.cover && (
          <div className="aspect-[16/9] overflow-hidden border-b border-line">
            <img
              src={entry.cover}
              alt=""
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
        )}
        <div className="flex h-full flex-col p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-neutral-200">
              {entry.phase}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-neutral-500">
              <CalendarDays size={13} />
              {formatDate(entry.date)}
            </span>
          </div>

          <h3 className="mb-2 flex items-start justify-between gap-3 text-lg font-semibold leading-snug">
            {entry.title}
            <ArrowUpRight
              size={18}
              className="mt-1 shrink-0 text-neutral-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
            />
          </h3>
          <p className="text-sm leading-relaxed text-neutral-400">{entry.excerpt}</p>

          {entry.tags?.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {entry.tags.map((t) => (
                <span key={t} className="font-mono text-[11px] text-neutral-500">
                  #{t.replace(/\s+/g, "-")}
                </span>
              ))}
            </div>
          )}
        </div>
      </SpotlightCard>
    </Link>
  );
}
