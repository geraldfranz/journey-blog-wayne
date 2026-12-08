// Inspired by React Bits "ShinyText": a light sweep passes across the text.
export default function ShinyText({ children, className = "" }) {
  return (
    <span
      className={`animate-shine bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(110deg, #a1a1aa 35%, #ffffff 50%, #a1a1aa 65%)",
        backgroundSize: "200% 100%",
      }}
    >
      {children}
    </span>
  );
}
