import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Code2, GraduationCap, Briefcase } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import AuroraBackground from "../components/bits/AuroraBackground.jsx";
import SplitText from "../components/bits/SplitText.jsx";
import ShinyText from "../components/bits/ShinyText.jsx";
import ScrollReveal from "../components/bits/ScrollReveal.jsx";
import JourneyCard from "../components/JourneyCard.jsx";
import { profile } from "../data/profile.js";
import { journey, PHASES } from "../data/journey.js";

const milestones = [
  { icon: BookOpen, label: "1st Year", text: "Learning the basics" },
  { icon: Code2, label: "2nd–3rd Year", text: "Building real projects" },
  { icon: GraduationCap, label: "4th Year", text: "Thesis & capstone" },
  { icon: Briefcase, label: "OJT", text: "Working in the industry" },
];

export default function Home() {
  const latest = [...journey].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative -mt-16 overflow-hidden pt-16">
        <AuroraBackground />
        <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            <ShinyText>Currently on OJT · documenting the journey</ShinyText>
          </motion.div>

          <h1 className="max-w-4xl text-[clamp(2.25rem,10.5vw,4.5rem)] leading-[1.05] font-bold break-words">
            <SplitText text="Hi, I'm" className="block text-neutral-500" />
            <SplitText text={profile.name} delay={0.25} className="block text-white" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400"
          >
            {profile.role}. {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.25 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Link
              to="/journey"
              className="group inline-flex items-center gap-2 rounded-full bg-neutral-100 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
            >
              Read my journey
              <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-6 py-3 text-sm font-semibold text-neutral-200 transition hover:border-white/20 hover:bg-white/[0.06]"
            >
              About me
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Milestones strip */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {milestones.map(({ icon: Icon, label, text }, i) => (
            <ScrollReveal key={label} delay={i * 0.08} y={12} className="bg-ink-2 p-5 sm:p-6">
              <Icon size={20} className="mb-4 text-accent" />
              <p className="font-display font-semibold text-neutral-100">{label}</p>
              <p className="text-sm text-neutral-500">{text}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto mt-20 grid max-w-6xl grid-cols-3 gap-4 px-5 text-center sm:px-8">
        {[
          { n: journey.length, l: "journal entries" },
          { n: PHASES.length, l: "chapters" },
          { n: "∞", l: "bugs fixed" },
        ].map((s, i) => (
          <ScrollReveal key={s.l} delay={i * 0.08}>
            <p className="text-gradient font-display text-4xl font-bold sm:text-5xl">{s.n}</p>
            <p className="mt-1 text-xs text-neutral-500 sm:text-sm">{s.l}</p>
          </ScrollReveal>
        ))}
      </section>

      {/* Latest */}
      <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <ScrollReveal className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 font-mono text-xs tracking-widest text-accent-2 uppercase">Latest entries</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Fresh from the journal</h2>
          </div>
          <Link
            to="/journey"
            className="hidden shrink-0 items-center gap-1.5 text-sm text-neutral-400 transition hover:text-neutral-100 sm:inline-flex"
          >
            View all <ArrowRight size={15} />
          </Link>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-3">
          {latest.map((entry, i) => (
            <ScrollReveal key={entry.slug} delay={i * 0.08}>
              <JourneyCard entry={entry} />
            </ScrollReveal>
          ))}
        </div>

        <Link
          to="/journey"
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-neutral-400 sm:hidden"
        >
          View all entries <ArrowRight size={15} />
        </Link>
      </section>
    </PageTransition>
  );
}
