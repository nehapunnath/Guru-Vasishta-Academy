import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/academic", label: "Academic" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    `block py-2 text-base font-medium border-b-2 transition-colors ${
      isActive
        ? "border-marigold text-teal-deep"
        : "border-transparent text-ink/70 hover:text-teal-deep"
    }`;

  return (
    <header className="sticky top-0 z-30 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          {/* <span className="grid h-10 w-10 place-items-center rounded-full bg-teal-deep font-display text-lg text-marigold">
            ॐ
          </span> */}
          <span className="font-display text-xl leading-tight text-teal-deep">
            Guru Vasishta Academy
          </span>
        </Link>

        <nav className="hidden gap-7 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          className="rounded p-2 text-teal-deep md:hidden focus-visible:outline-2 focus-visible:outline-marigold"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-teal-soft bg-white px-5 pb-3 md:hidden" aria-label="Mobile">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={linkClass} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}