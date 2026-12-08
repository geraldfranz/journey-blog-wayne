import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, MapPin } from "lucide-react";
import PageTransition from "../components/PageTransition.jsx";
import PhotoPlaceholder from "../components/PhotoPlaceholder.jsx";
import ScrollReveal from "../components/bits/ScrollReveal.jsx";
import SpotlightCard from "../components/bits/SpotlightCard.jsx";
import SplitText from "../components/bits/SplitText.jsx";
import { profile } from "../data/profile.js";
import { PHASES } from "../data/journey.js";

export default function About() {
  return (
    <PageTransition className="mx-auto max-w-6xl px-5 pt-14 sm:px-8 sm:pt-20">
      <div className="grid items-start gap-14 md:grid-cols-[minmax(0,380px)_1fr] md:gap-16">
        <ScrollReveal className="md:sticky md:top-28">
          <PhotoPlaceholder src={profile.photo} alt={profile.name} />
          <div className="mt-6 space-y-2 text-center text-sm text-neutral-400 md:text-left">
            <p className="flex items-center justify-center gap-2 md:justify-start">
              <GraduationCap size={15} className="text-accent" /> {profile.course} · {profile.school}
            </p>
            <p className="flex items-center justify-center gap-2 md:justify-start">
              <MapPin size={15} className="text-accent-2" /> {profile.location}
            </p>
          </div>
        </ScrollReveal>

        <div>
          <p className="mb-3 font-mono text-xs tracking-widest text-accent-2 uppercase">About me</p>
          <h1 className="text-4xl leading-tight font-bold sm:text-5xl">
            <SplitText text={profile.name} stagger={0.02} />
          </h1>
          <p className="mt-2 text-lg text-neutral-500">{profile.role}</p>

          <div className="mt-8 space-y-5 text-[17px] leading-8 text-neutral-300">
            {profile.bio.map((p, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <p>{p}</p>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="mt-12">
            <h2 className="mb-4 text-xl font-semibold">The chapters</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {PHASES.map((p, i) => (
                <SpotlightCard key={p} className="p-4">
                  <p className="font-mono text-xs text-neutral-600">0{i + 1}</p>
                  <p className="font-display font-semibold text-neutral-100">{p}</p>
                </SpotlightCard>
              ))}
              <Link
                to="/journey"
                className="group flex items-center justify-between rounded-2xl border border-dashed border-line p-4 text-sm text-neutral-400 transition hover:border-white/20 hover:text-neutral-100"
              >
                Read it all
                <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </PageTransition>
  );
}
