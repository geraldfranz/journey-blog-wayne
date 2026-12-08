import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";

export default function NotFound() {
  return (
    <PageTransition className="mx-auto flex max-w-xl flex-col items-center px-5 pt-28 text-center">
      <p className="text-gradient font-display text-8xl font-bold">404</p>
      <h1 className="mt-4 text-2xl font-semibold">This page took a wrong turn.</h1>
      <p className="mt-3 text-neutral-400">The page you're looking for doesn't exist (yet).</p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-neutral-100 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
      >
        Back home
      </Link>
    </PageTransition>
  );
}
