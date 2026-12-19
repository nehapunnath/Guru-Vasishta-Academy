import { useEffect, useState } from "react";

/* ---------- add your photos here: just the image URLs ----------
   A URL from a website, or a file in public/images (e.g. "/images/library.jpg"). */
const photos = [
  "https://www.guruvasishta.in/images/education/gl-0091.jpg",
  "https://www.guruvasishta.in/images/education/gl-007.jpg",
  "https://www.guruvasishta.in/images/education/gl-0010.jpg",
  "https://www.guruvasishta.in/images/education/gl-0012.jpg",
  "https://www.guruvasishta.in/images/education/gl-0013.jpg",
  "https://www.guruvasishta.in/images/education/gl-0011.jpg",
  "https://www.guruvasishta.in/images/education/gl-009.jpg",
  "https://www.guruvasishta.in/images/education/gl-005.jpg",
  "https://www.guruvasishta.in/images/gallery/gl-002.jpg",
  "https://www.guruvasishta.in/images/gallery/gl-004.jpg",
  "https://www.guruvasishta.in/images/gallery/gl-003.jpg",
  "https://www.guruvasishta.in/images/education/gl-008.jpg",
];

/* ---------- decoration (kept in this file) ---------- */
function Mandala({ className = "" }) {
  const petals = Array.from({ length: 12 });
  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" aria-hidden="true">
      {[95, 78, 46, 22].map((r, i) => (
        <circle key={r} r={r} stroke="currentColor" strokeWidth={i === 0 ? 0.6 : 1} strokeDasharray={i === 0 ? "2 4" : undefined} />
      ))}
      {petals.map((_, i) => (
        <path key={i} d="M0 -46 C14 -62 14 -76 0 -92 C-14 -76 -14 -62 0 -46Z" stroke="currentColor" strokeWidth="1.2" transform={`rotate(${i * 30})`} />
      ))}
      {petals.map((_, i) => (
        <path key={`s${i}`} d="M0 -22 C7 -32 7 -40 0 -46 C-7 -40 -7 -32 0 -22Z" fill="currentColor" opacity=".5" transform={`rotate(${i * 30 + 15})`} />
      ))}
      <circle r="8" fill="currentColor" />
    </svg>
  );
}

/* Shows the whole photo at its natural shape (nothing is cropped) */
function Photo({ src, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="relative grid aspect-[4/3] w-full place-items-center bg-teal-deep">
        <Mandala className="absolute h-3/4 w-3/4 text-marigold/20" />
      </div>
    );
  }
  return (
    <img src={src} alt="Guru Vasishta Academy" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} className={className} />
  );
}

export default function Gallery() {
  const [current, setCurrent] = useState(null); // index of the open photo, or null

  const close = () => setCurrent(null);
  const next = () => setCurrent((c) => (c + 1) % photos.length);
  const prev = () => setCurrent((c) => (c - 1 + photos.length) % photos.length);

  // Keyboard: Esc closes, arrows move. Page scroll is locked while open.
  useEffect(() => {
    if (current === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  return (
    <>
      {/* ===== Page banner ===== */}
      <section className="relative overflow-hidden bg-teal-deep text-white">
        <Mandala className="pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 text-marigold/30" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-marigold">Gallery</p>
          <h1 className="mt-3 max-w-2xl text-4xl leading-tight md:text-5xl">
            Life at Guru Vasishta Academy, one moment at a time.
          </h1>
        </div>
      </section>

      {/* ===== Photo wall: straight white frames, staggered columns, full photos ===== */}
      <section className="overflow-hidden bg-teal-soft">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid grid-cols-2 items-start gap-x-6 gap-y-10 md:grid-cols-3 md:gap-x-8">
            {photos.map((src, i) => (
              <div
                key={src}
                className="group relative even:mt-8 md:even:mt-0 md:[&:nth-child(3n+2)]:mt-14"
              >
                {/* marigold corner behind the frame, alternating sides */}
                <span
                  className={`absolute h-2/3 w-2/3 bg-marigold transition-transform duration-300 ${
                    i % 2 === 0
                      ? "-bottom-3 -right-3 group-hover:translate-x-1 group-hover:translate-y-1"
                      : "-left-3 -top-3 group-hover:-translate-x-1 group-hover:-translate-y-1"
                  }`}
                  aria-hidden="true"
                />
                <button
                  onClick={() => setCurrent(i)}
                  aria-label={`Open photo ${i + 1}`}
                  className="relative block w-full cursor-zoom-in bg-white p-2 shadow-lg shadow-teal-deep/15 transition duration-300 group-hover:-translate-y-1 md:p-3"
                >
                  <Photo src={src} className="block h-auto w-full" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Lightbox: full photo plus thumbnail strip ===== */}
      {current !== null && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/95" role="dialog" aria-modal="true" aria-label={`Photo ${current + 1} of ${photos.length}`}>
          <div className="flex items-center justify-between px-4 py-3 text-white">
            <span className="text-sm text-white/70">{current + 1} / {photos.length}</span>
            <button onClick={close} aria-label="Close" className="rounded-full bg-white/10 p-2.5 hover:bg-white/20">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-16" onClick={close}>
            <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous photo" className="absolute left-2 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:left-5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <Photo key={photos[current]} src={photos[current]} className="max-h-full max-w-full object-contain" />
            <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next photo" className="absolute right-2 z-10 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:right-5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto px-4 py-3">
            {photos.map((src, i) => (
              <button
                key={src}
                onClick={() => setCurrent(i)}
                aria-label={`Show photo ${i + 1}`}
                className={`h-16 w-24 shrink-0 overflow-hidden border-2 transition ${i === current ? "border-marigold" : "border-transparent opacity-60 hover:opacity-100"}`}
              >
                <img src={src} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}