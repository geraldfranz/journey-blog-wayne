import { ImagePlus } from "lucide-react";

// Shows your photo if `src` is set, otherwise a placeholder frame.
// To add your photo: put it in /public (e.g. public/profile.jpg)
// and set `photo: "/profile.jpg"` in src/data/profile.js.
export default function PhotoPlaceholder({ src, alt = "Profile photo" }) {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* gradient frame */}
      <div className="absolute -inset-px rounded-[28px] bg-gradient-to-br from-violet-500/60 via-white/5 to-cyan-400/60" />
      <div className="absolute -inset-6 -z-10 rounded-[40px] bg-violet-600/15 blur-3xl" />

      <div className="relative aspect-[4/5] overflow-hidden rounded-[27px] bg-ink-2">
        {src ? (
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <div className="grid-bg flex h-full w-full flex-col items-center justify-center gap-3 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl border border-dashed border-white/20 bg-white/[0.03] text-zinc-400">
              <ImagePlus size={26} />
            </div>
            <p className="font-display text-zinc-300">Your photo goes here</p>
            <p className="max-w-[16rem] px-4 font-mono text-xs leading-relaxed text-zinc-500">
              add <span className="text-accent">public/profile.jpg</span> and set{" "}
              <span className="text-accent-2">photo</span> in src/data/profile.js
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
