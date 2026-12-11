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

  // Desktop links: underline the current page
  const desktopClass = ({ isActive }) =>
    `border-b-2 py-2 text-base font-medium no-underline! transition-colors ${
      isActive
        ? "border-marigold text-teal-deep!"
        : "border-transparent text-ink/70! hover:text-teal-deep!"
    }`;

  // Mobile links: full-width rows with a coloured left edge
  const mobileClass = ({ isActive }) =>
    `block border-l-4 px-4 py-3 text-base font-medium no-underline! transition-colors ${
      isActive
        ? "border-marigold bg-teal-soft text-teal-deep!"
        : "border-transparent text-ink/75! hover:bg-mist"
    }`;

  return (
    <header className="sticky top-0 z-30 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-5">
        <Link to="/" className="min-w-0 no-underline!" onClick={() => setOpen(false)}>
          <span className="block truncate font-display text-lg leading-tight text-teal-deep! sm:text-xl">
            Guru Vasishta Academy
          </span>
        </Link>

        {/* Desktop menu: shown from 1024px up */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={desktopClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Hamburger: shown below 1024px */}
        <button
          type="button"
          className="shrink-0 rounded p-2 text-teal-deep focus-visible:outline-2 focus-visible:outline-marigold lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-teal-deep/10 bg-white py-2 lg:hidden" aria-label="Mobile">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={mobileClass} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}