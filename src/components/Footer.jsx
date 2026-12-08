import { Link } from "react-router-dom";
import { profile } from "../data/profile.js";
import FacebookIcon from "./FacebookIcon.jsx";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-neutral-500 sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}.
        </p>
        <div className="flex items-center gap-5">
          <Link to="/journey" className="transition hover:text-neutral-200">Journey</Link>
          <Link to="/about" className="transition hover:text-neutral-200">About</Link>
          <a
            href={profile.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-neutral-200"
            aria-label="Facebook"
          >
            <FacebookIcon size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
