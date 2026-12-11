import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

/* ---------- add your photos here ----------
   src: a direct image URL, or a file in public/images (e.g. "/images/library.jpg").
   Leave src empty to show a placeholder tile. */
const categories = ["All", "Campus", "Events", "Sports", "Classroom"];

const photos = [
  { alt: "School building", cat: "Campus", src: "https://t4.ftcdn.net/jpg/15/12/04/11/360_F_1512041110_c0NFJDcHLmUJiwfDowzcKUgsPALmbjdD.jpg" },
  { alt: "Annual Day performance", cat: "Events", src: "https://img.magnific.com/free-vector/silhouettes-people-dancing-confetti-background_1048-6420.jpg?semt=ais_hybrid&w=740&q=80" },
  { alt: "Football match", cat: "Sports", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsLgg6YqscNNv-b74xb2vuGB-Q9rfU-Oyn1od-72TVcD5WwwfmMiwpV3I&s=10" },
  { alt: "Science lab session", cat: "Classroom", src: "https://thumbs.dreamstime.com/b/girl-student-scientist-mixing-colored-liquids-chemistry-material-school-science-lab-little-girl-researcher-learning-244414103.jpg" },
  { alt: "Library reading hour", cat: "Campus", src: "https://www.genesisglobalschool.edu.in/cbse/wp-content/uploads/sites/2/2025/01/Library-scaled.jpg" },
  { alt: "Republic Day parade", cat: "Events", src: "https://images.assettype.com/nationalherald/2022-01/1d7c2122-4f85-4a57-a018-24a3f20e158d/Memories_of_Republic_Day_Laddus__school_competitions__jhankis.jpg" },
  { alt: "Athletics meet", cat: "Sports", src: "https://static.vecteezy.com/system/resources/thumbnails/084/637/261/small/two-active-young-boys-running-fast-on-a-red-outdoor-athletic-track-photo.jpg" },
  { alt: "Art class", cat: "Classroom", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQd2MIqQvIxz9EV9-9IDQvcXoajM8HudfOCU8e5tRyZZg&s=10" },
  { alt: "Morning assembly", cat: "Campus", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyMIJdsfbiaemvwEMzNthtsGAfPHLKYqPI4liLeOdWiw&s=10" },
  { alt: "Science exhibition", cat: "Events", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqFBOkliO5iy2MW_kcnGcHCq-_Y1n9FpmxWp8CwsrXA9vzh7M0p3RFLGA&s=10" },
  { alt: "Yoga session", cat: "Sports", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSISZSHYYYKsy-qx3Xdjet7qc97o0qcfS3U5XIO5sdXwg&s=10" },
  { alt: "Computer lab", cat: "Classroom", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_2roR_ERBpg5N_aqFhMg7HdrFq2QV6U4s-nQbQfR79rFEpY_lFSEo-s72&s=10" },
];
// Varying heights give the grid a collage look
const heights = ["aspect-[4/5]", "aspect-square", "aspect-[4/3]", "aspect-[3/4]"];

/* ---------- decorations (kept in this file) ---------- */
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

function SectionTitle({ eyebrow, children, light = false, center = false }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className={`text-sm font-semibold uppercase tracking-[0.2em] ${light ? "text-marigold" : "text-[#9a6400]"}`}>{eyebrow}</p>
      <h2 className={`mt-2 text-3xl md:text-4xl ${light ? "text-white" : "text-teal-deep"}`}>{children}</h2>
      <div className={`mt-4 flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className="h-px w-12 bg-marigold" />
        <Mandala className="h-6 w-6 text-marigold" />
        <span className="h-px w-12 bg-marigold" />
      </div>
    </div>
  );
}


function Tile({ photo, className = "" }) {
  const [failed, setFailed] = useState(false);
  if (photo.src && !failed) {
    return (
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }
  return (
    <div className="relative grid h-full w-full place-items-center bg-teal-deep">
      <Mandala className="absolute h-3/4 w-3/4 text-marigold/20" />
      <span className="relative px-3 text-center font-display text-white">{photo.alt}</span>
    </div>
  );
}

export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [current, setCurrent] = useState(null); // index in the filtered list, or null

  const shown = filter === "All" ? photos : photos.filter((p) => p.cat === filter);

  const close = () => setCurrent(null);
  const next = () => setCurrent((c) => (c + 1) % shown.length);
  const prev = () => setCurrent((c) => (c - 1 + shown.length) % shown.length);

  // Keyboard: Esc closes, arrows move
  useEffect(() => {
    if (current === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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

      {/* ===== Filters and grid ===== */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => { setFilter(c); setCurrent(null); }}
              aria-pressed={filter === c}
              className={`rounded-full border px-5 py-2 font-semibold transition ${
                filter === c
                  ? "border-teal-deep bg-teal-deep text-white"
                  : "border-teal-deep/30 bg-white text-teal-deep hover:border-marigold"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-2 gap-4 md:columns-3 lg:columns-4">
          {shown.map((p, i) => (
            <button
              key={p.alt}
              onClick={() => setCurrent(i)}
              className={`group relative mb-4 block w-full break-inside-avoid overflow-hidden bg-teal-deep shadow-sm ${heights[i % heights.length]}`}
              aria-label={`Open photo: ${p.alt}`}
            >
              <Tile photo={p} className="transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/75 to-transparent px-3 pb-3 pt-8 text-left text-sm text-white transition group-hover:translate-y-0">
                {p.alt}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ===== Lightbox ===== */}
      {current !== null && shown[current] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={shown[current].alt}
          onClick={close}
        >
          <button onClick={close} aria-label="Close" className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous photo" className="absolute left-2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:left-6">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <figure className="max-h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto aspect-[4/3] max-h-[75vh] w-full overflow-hidden bg-teal-deep">
              <Tile photo={shown[current]} className="!object-contain" />
            </div>
            <figcaption className="mt-3 text-center text-white">
              {shown[current].alt} <span className="text-white/50">· {current + 1} of {shown.length}</span>
            </figcaption>
          </figure>
          <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next photo" className="absolute right-2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 md:right-6">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}

      
    </>
  );
}