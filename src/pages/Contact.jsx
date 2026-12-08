import { ArrowUpRight, MessageCircle } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import SpotlightCard from "../components/bits/SpotlightCard.jsx";
import SplitText from "../components/bits/SplitText.jsx";
import ScrollReveal from "../components/bits/ScrollReveal.jsx";
import FacebookIcon from "../components/FacebookIcon.jsx";
import { profile } from "../data/profile.js";

const handle = profile.facebook.replace(/^https?:\/\/(www\.)?/, "");

export default function Contact() {
  return (
    <PageTransition className="mx-auto max-w-4xl px-5 pt-14 sm:px-8 sm:pt-20">
      <header className="mb-12 text-center">
        <p className="mb-3 font-mono text-xs tracking-widest text-accent-2 uppercase">Contact</p>
        <h1 className="text-4xl font-bold sm:text-6xl">
          <SplitText text="Let's connect." />
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-zinc-400">
          Fellow student, recruiter, or just someone who enjoyed the blog? I'd love to hear from
          you. The fastest way to reach me is on Facebook.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <ScrollReveal>
          <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className="block h-full">
            <SpotlightCard className="h-full p-7" spotlightColor="rgba(59, 130, 246, 0.16)">
              <div className="mb-10 flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#1877F2]/15 text-[#4f9bff]">
                  <FacebookIcon size={22} />
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200"
                />
              </div>
              <p className="text-sm text-zinc-500">Facebook</p>
              <p className="font-display text-xl font-semibold text-zinc-100">{profile.name}</p>
              <p className="mt-1 font-mono text-xs break-all text-zinc-500">{handle}</p>
            </SpotlightCard>
          </a>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <a href={profile.messenger} target="_blank" rel="noopener noreferrer" className="block h-full">
            <SpotlightCard className="h-full p-7" spotlightColor="rgba(34, 211, 238, 0.14)">
              <div className="mb-10 flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                  <MessageCircle size={22} />
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200"
                />
              </div>
              <p className="text-sm text-zinc-500">Messenger</p>
              <p className="font-display text-xl font-semibold text-zinc-100">Send me a message</p>
              <p className="mt-1 text-xs text-zinc-500">Usually replies within a day</p>
            </SpotlightCard>
          </a>
        </ScrollReveal>
      </div>

      <ScrollReveal className="mt-5">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-2/70 p-8 text-center">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
          <p className="relative font-display text-lg text-zinc-200">
            Open to internships, collaborations, and new friends in tech.
          </p>
          <a
            href={profile.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
          >
            <FacebookIcon size={16} /> Visit my Facebook
          </a>
        </div>
      </ScrollReveal>
    </PageTransition>
  );
}
