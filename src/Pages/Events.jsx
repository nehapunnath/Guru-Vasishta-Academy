import { useState } from "react";
import { Link } from "react-router-dom";

/* ---------- sample content: replace with your real details ---------- */
const categories = ["All", "Cultural", "Academic", "Sports", "Parents"];

const events = [
  { day: "12", month: "Jan", title: "Annual Day", cat: "Cultural", time: "5:00 pm", place: "School auditorium", d: "Student performances, prize distribution and a display of the year's projects. Families are warmly invited." },
  { day: "26", month: "Jan", title: "Republic Day Celebration", cat: "Cultural", time: "8:30 am", place: "School ground", d: "Flag hoisting, march-past by students and a short cultural programme." },
  { day: "18", month: "Feb", title: "Science Exhibition", cat: "Academic", time: "10:00 am", place: "Science block", d: "Working models and experiments presented by students of classes 6 to 12." },
  { day: "05", month: "Mar", title: "Sports Day", cat: "Sports", time: "8:00 am", place: "School ground", d: "Track and field events and team games for every class, with house points." },
  { day: "20", month: "Mar", title: "Parent–Teacher Meeting", cat: "Parents", time: "9:30 am", place: "Classrooms", d: "Meet each subject teacher and discuss your child's progress for the term." },
  { day: "10", month: "Apr", title: "Inter-School Quiz", cat: "Academic", time: "11:00 am", place: "Main hall", d: "Teams from nearby schools compete in a general knowledge and science quiz." },
];

const catColour = {
  Cultural: "bg-[#fbf1da] text-[#7a4f00]",
  Academic: "bg-teal-soft text-teal-deep",
  Sports: "bg-[#e6f0e0] text-[#2f5a1f]",
  Parents: "bg-[#f1e8f5] text-[#5b2d73]",
};

const past = ["Annual Day", "Sports Day", "Science Fair", "Onam Celebration", "Children's Day", "Independence Day"];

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


export default function Events() {
  const [filter, setFilter] = useState("All");
  const [featured, ...rest] = events;
  const shown = (filter === "All" ? rest : events.filter((e) => e.cat === filter));
  const showFeatured = filter === "All";

  return (
    <>
      {/* ===== Page banner ===== */}
      <section className="relative overflow-hidden bg-teal-deep text-white">
        <Mandala className="pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 text-marigold/30" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-marigold">Events</p>
          <h1 className="mt-3 max-w-2xl text-4xl leading-tight md:text-5xl">
            Celebrations, competitions and moments to remember.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Dates are tentative. Please confirm with the school office before planning.
          </p>
        </div>
      </section>

      {/* ===== Featured event ===== */}
      {showFeatured && (
        <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-5">
          <div className="grid overflow-hidden border-t-4 border-marigold bg-white shadow-xl shadow-teal-deep/10 md:grid-cols-3">
            <div className="relative grid place-items-center bg-marigold p-8 text-ink">
              <Mandala className="absolute h-56 w-56 text-ink/10" />
              <div className="relative text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.2em]">Next event</p>
                <p className="mt-2 font-display text-7xl leading-none">{featured.day}</p>
                <p className="font-display text-2xl">{featured.month}</p>
              </div>
            </div>
            <div className="p-8 md:col-span-2">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${catColour[featured.cat]}`}>{featured.cat}</span>
              <h2 className="mt-3 text-3xl text-teal-deep">{featured.title}</h2>
              <p className="mt-3 leading-relaxed text-ink/80">{featured.d}</p>
              <p className="mt-4 text-sm font-semibold text-teal-deep">{featured.time} · {featured.place}</p>
            </div>
          </div>
        </section>
      )}

      {/* ===== Filter + list ===== */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Calendar">Upcoming events</SectionTitle>

        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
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

        {shown.length === 0 ? (
          <p className="mt-10 text-ink/70">No events in this category yet.</p>
        ) : (
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {shown.map((e) => (
              <li key={e.title} className="flex gap-5 border border-teal-deep/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-marigold hover:shadow-lg">
                <div className="grid h-20 w-20 shrink-0 place-items-center bg-teal-deep text-white">
                  <span className="font-display text-3xl leading-none">{e.day}</span>
                  <span className="-mt-4 text-sm">{e.month}</span>
                </div>
                <div>
                  <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${catColour[e.cat]}`}>{e.cat}</span>
                  <h3 className="mt-2 text-xl text-teal-deep">{e.title}</h3>
                  <p className="mt-1 text-ink/75">{e.d}</p>
                  <p className="mt-3 text-sm font-semibold text-[#9a6400]">{e.time} · {e.place}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ===== Past highlights ===== */}
      <section className="relative overflow-hidden bg-teal-deep">
        <Mandala className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] text-marigold/15" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <SectionTitle eyebrow="Memories" light>Past highlights</SectionTitle>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {past.map((p) => (
              <li key={p} className="relative grid aspect-[4/3] place-items-center overflow-hidden border border-white/15 bg-white/5">
                <Mandala className="absolute h-3/4 w-3/4 text-marigold/15" />
                <span className="relative font-display text-lg text-white">{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/60">Replace these tiles with photos from your past events.</p>
        </div>
      </section>

      {/* ===== Closing banner ===== */}
      <section className="relative overflow-hidden bg-marigold">
        <Mandala className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 text-ink/10" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-5 py-14 md:flex-row md:items-center">
          <h2 className="max-w-lg text-2xl text-ink md:text-3xl">Want to host or join an event at the Academy?</h2>
          <Link to="/contact" className="rounded bg-teal-deep px-7 py-3 font-semibold text-white! no-underline! transition hover:-translate-y-0.5 hover:bg-teal-deep/90">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}