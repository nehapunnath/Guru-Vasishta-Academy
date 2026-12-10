import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-teal-deep text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-xl text-white">Guru Vasishta Academy</h3>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">
            Learning rooted in discipline, curiosity and character, from the first
            lesson to the last.
          </p>
        </div>
        <div>
          <h3 className="text-lg text-white">Pages</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {["/", "/about", "/academic", "/events","/gallery" ,"/contact"].map((p) => (
              <li key={p}>
                <Link className="text-white/80! no-underline! hover:text-marigold!" to={p}>
                  {p === "/" ? "Home" : p.slice(1).replace(/^./, (c) => c.toUpperCase())}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-lg text-white">Visit us</h3>
          <address className="mt-3 text-sm not-italic leading-relaxed">
            Begur Hubili, Begur Post, 75/3, Vittasandra Main Rd, Vittasandra, Karnataka 560114
          </address>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs">
        © {new Date().getFullYear()} Guru Vasishta Academy. All rights reserved.
      </div>
    </footer>
  );
}