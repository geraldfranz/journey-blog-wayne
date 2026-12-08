import { ImagePlus } from "lucide-react";

// Shows your photo if `src` is set, otherwise a placeholder frame.
// The photo is set in src/data/profile.js (currently src/me.jpg).
export default function PhotoPlaceholder({ src, alt = "Profile photo" }) {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* gradient frame */}
      <div className="absolute -inset-px rounded-[28px] bg-gradient-to-br from-white/50 via-white/5 to-white/25" />
      <div className="absolute -inset-6 -z-10 rounded-[40px] bg-white/[0.04] blur-3xl" />

      <div className="relative aspect-[4/5] overflow-hidden rounded-[27px] bg-ink-2">
        {src ? (
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <div className="grid-bg flex h-full w-full flex-col items-center justify-center gap-3 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl border border-dashed border-white/20 bg-white/[0.03] text-neutral-400">
              <ImagePlus size={26} />
            </div>
            <p className="font-display text-neutral-300">Your photo goes here</p>
            <p className="max-w-[16rem] px-4 font-mono text-xs leading-relaxed text-neutral-500">
              replace <span className="text-accent">src/me.jpg</span> or set{" "}
              <span className="text-accent-2">photo</span> in src/data/profile.js
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
