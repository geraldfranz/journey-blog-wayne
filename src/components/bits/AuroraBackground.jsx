// Inspired by React Bits "Aurora": slow drifting colour blobs over a faint grid.
// Pure CSS so it stays cheap on phones.
export default function AuroraBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="animate-float absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[120px]" />
      <div className="animate-float-slow absolute -top-20 right-[-10%] h-[380px] w-[480px] rounded-full bg-cyan-500/15 blur-[110px]" />
      <div className="animate-float-slow absolute top-40 left-[-10%] h-[300px] w-[420px] rounded-full bg-fuchsia-600/10 blur-[110px]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
    </div>
  );
}
