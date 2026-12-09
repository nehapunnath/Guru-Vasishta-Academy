import { Link } from "react-router-dom";

/* ---------- sample content: replace with your real details ---------- */
const values = [
  { t: "Respect", d: "For teachers, for classmates and for the learning itself.", i: "M12 21s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 11c0 5.5-7 10-7 10z" },
  { t: "Discipline", d: "Steady daily effort matters more than occasional brilliance.", i: "M5 21V4M5 5h12l-2 4 2 4H5" },
  { t: "Curiosity", d: "Questions are welcome in every classroom.", i: "M9 9a3 3 0 115 2c-1 1-2 1.5-2 3M12 18h.01M12 3a9 9 0 100 18 9 9 0 000-18z" },
  { t: "Service", d: "Students learn to use what they know for the good of others.", i: "M12 20s-8-5-8-11a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11z" },
];

const journey = [
  ["2005", "The Academy opens", "A small school begins with a few classrooms and a handful of teachers."],
  ["2012", "Higher Secondary added", "Classes 11 and 12 start, with Science, Commerce and Humanities streams."],
  ["2018", "New science and computer labs", "Hands-on learning becomes part of every week's timetable."],
  ["Today", "A growing school family", "Hundreds of students, one close community."],
];

const team = [
  { n: "Principal", r: "Leads the Academy" },
  { n: "Vice Principal", r: "Academics and discipline" },
  { n: "Head of Primary", r: "Classes 1–5" },
  { n: "Head of Secondary", r: "Classes 6–12" },
];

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

/* Small label, title and a lotus divider */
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

export default function About() {
  return (
    <>
      {/* ===== Page banner ===== */}
      <section className="relative overflow-hidden bg-teal-deep text-white">
        <Mandala className="pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 text-marigold/30" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-marigold">About us</p>
          <h1 className="mt-3 max-w-2xl text-4xl leading-tight md:text-5xl">
            A school built on the old idea that a good teacher changes a life.
          </h1>
        </div>
      </section>

      {/* ===== Our story ===== */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Our story">Why “Guru Vasishta”?</SectionTitle>
          <p className="mt-6 leading-relaxed text-ink/80">
            Sage Vasishta is remembered as the great teacher of Rama. He did not only
            teach knowledge. He taught patience, duty and how to treat others. That is
            the kind of teaching we want in every classroom here.
          </p>
          <p className="mt-4 leading-relaxed text-ink/80">
            Guru Vasishta Academy brings together modern teaching methods and the best of
            traditional values, so that students leave confident in their subjects and
            grounded in who they are.
          </p>
        </div>
        <div className="relative">
          <div className="absolute -bottom-4 -left-4 h-full w-full bg-marigold" />
          <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-teal-deep">
            {/* <Mandala className="absolute h-4/5 w-4/5 text-marigold/20" /> */}
            <span className="relative font-display text-lg text-white">Campus photo</span>
          </div>
        </div>
      </section>

      {/* ===== Mission and vision ===== */}
      <section className="bg-teal-soft">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-20 md:grid-cols-2">
          <div className="relative overflow-hidden bg-teal-deep p-9 text-white">
            <Mandala className="absolute -right-10 -top-10 h-44 w-44 text-marigold/20" />
            <h2 className="relative text-2xl text-marigold">Our mission</h2>
            <p className="relative mt-4 text-lg leading-relaxed text-white/90">
              To give every student an excellent education and the character to use it well.
            </p>
          </div>
          <div className="relative overflow-hidden border-t-4 border-marigold bg-white p-9">
            <h2 className="text-2xl text-teal-deep">Our vision</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">
              A community of lifelong learners who lead with honesty and compassion.
            </p>
          </div>
        </div>
      </section>

      {/* ===== Values ===== */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="What guides us" center>Our values</SectionTitle>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.t} className="group bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-soft text-teal-deep transition group-hover:bg-marigold group-hover:text-ink">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={v.i} />
                </svg>
              </span>
              <h3 className="mt-5 text-xl text-teal-deep">{v.t}</h3>
              <p className="mt-2 text-ink/75">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Our journey ===== */}
      {/* <section className="relative overflow-hidden bg-teal-deep">
        <Mandala className="pointer-events-none absolute -left-32 -top-32 h-[26rem] w-[26rem] text-marigold/15" />
        <div className="relative mx-auto max-w-4xl px-5 py-20">
          <SectionTitle eyebrow="Since the beginning" light>Our journey</SectionTitle>
          <ol className="mt-12 border-l-2 border-marigold/50 pl-8">
            {journey.map(([y, t, d]) => (
              <li key={y} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[2.55rem] top-1 h-4 w-4 rounded-full border-4 border-teal-deep bg-marigold" />
                <p className="font-display text-xl text-marigold">{y}</p>
                <h3 className="mt-1 text-xl text-white">{t}</h3>
                <p className="mt-1 text-white/75">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section> */}

      {/* ===== Leadership ===== */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="The people" center>Meet our leadership</SectionTitle>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.n} className="bg-white text-center shadow-sm">
              <div className="relative grid aspect-square place-items-center overflow-hidden bg-teal-soft">
                {/* <Mandala className="absolute h-3/4 w-3/4 text-teal-deep/10" /> */}
                <span className="relative text-sm text-teal-deep/60">Photo</span>
              </div>
              <div className="border-t-4 border-marigold p-5">
                <h3 className="text-lg text-teal-deep">{m.n}</h3>
                <p className="text-sm text-ink/65">{m.r}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Closing banner ===== */}
      <section className="relative overflow-hidden bg-marigold">
        {/* <Mandala className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 text-ink/10" /> */}
        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-5 py-14 md:flex-row md:items-center">
          <h2 className="max-w-lg text-2xl text-ink md:text-3xl">Want to see the Academy for yourself?</h2>
          <Link to="/contact" className="rounded bg-teal-deep px-7 py-3 font-semibold text-white! no-underline! transition hover:-translate-y-0.5 hover:bg-teal-deep/90">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}