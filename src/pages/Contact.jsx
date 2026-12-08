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
        <p className="mx-auto mt-5 max-w-lg text-neutral-400">
          Fellow student, recruiter, or just someone who enjoyed the blog? I'd love to hear from
          you. The fastest way to reach me is on Facebook.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <ScrollReveal>
          <a href={profile.facebook} target="_blank" rel="noopener noreferrer" className="block h-full">
            <SpotlightCard className="h-full p-7" spotlightColor="rgba(255, 255, 255, 0.08)">
              <div className="mb-10 flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-white">
                  <FacebookIcon size={22} />
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-neutral-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-200"
                />
              </div>
              <p className="text-sm text-neutral-500">Facebook</p>
              <p className="font-display text-xl font-semibold text-neutral-100">{profile.name}</p>
              <p className="mt-1 font-mono text-xs break-all text-neutral-500">{handle}</p>
            </SpotlightCard>
          </a>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <a href={profile.messenger} target="_blank" rel="noopener noreferrer" className="block h-full">
            <SpotlightCard className="h-full p-7" spotlightColor="rgba(255, 255, 255, 0.08)">
              <div className="mb-10 flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-white">
                  <MessageCircle size={22} />
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-neutral-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-200"
                />
              </div>
              <p className="text-sm text-neutral-500">Messenger</p>
              <p className="font-display text-xl font-semibold text-neutral-100">Send me a message</p>
              <p className="mt-1 text-xs text-neutral-500">Usually replies within a day</p>
            </SpotlightCard>
          </a>
        </ScrollReveal>
      </div>

      <ScrollReveal className="mt-5">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-ink-2/70 p-8 text-center">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-white/[0.08] blur-3xl" />
          <p className="relative font-display text-lg text-neutral-200">
            Open to internships, collaborations, and new friends in tech.
          </p>
          <a
            href={profile.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-neutral-100 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
          >
            <FacebookIcon size={16} /> Visit my Facebook
          </a>
        </div>
      </ScrollReveal>
    </PageTransition>
  );
}
