import { Link } from "react-router-dom";

/* ---------- sample content: replace with your real details ---------- */
const stats = [
  ["1–12", "Classes taught"],
  ["25", "Students per class (max)"],
  ["40+", "Teachers and mentors"],
  ["15", "Clubs and activities"],
];

const highlights = [
  { t: "Small classes", d: "Every student is known by name, so no one gets lost in the back row.", i: "M16 11a3 3 0 100-6 3 3 0 000 6zM8 12a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-2.5 2-4.5 4.5-4.5S22 17.5 22 20" },
  { t: "Experienced teachers", d: "Mentors who explain patiently and follow each child's progress.", i: "M3 9l9-5 9 5-9 5-9-5zM7 11.5V16c0 1.5 2.5 3 5 3s5-1.5 5-3v-4.5" },
  { t: "Whole-child growth", d: "Academics, arts, sport and values taught side by side.", i: "M12 21s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 11c0 5.5-7 10-7 10z" },
];

const stages = [
  { level: "Primary", grades: "Classes 1–5", d: "Reading, number sense, art and play-based projects.", c: "bg-marigold" },
  { level: "Middle School", grades: "Classes 6–8", d: "Core subjects, three languages and lab work.", c: "bg-teal-deep" },
  { level: "Secondary", grades: "Classes 9–10", d: "Board exam preparation with regular doubt-clearing.", c: "bg-marigold" },
  { level: "Higher Secondary", grades: "Classes 11–12", d: "Science, Commerce and Humanities with entrance coaching.", c: "bg-teal-deep" },
];

const values = ["Respect", "Discipline", "Curiosity", "Service"];

const admissionSteps = [
  ["Enquire", "Send a message or visit the office."],
  ["Meet us", "Tour the campus and talk to a teacher."],
  ["Assessment", "A friendly conversation and short activity for the child."],
  ["Enrol", "Submit documents and complete the fee formalities."],
];

const news = [
  { day: "12", month: "Jan", title: "Annual Day", d: "Performances, awards and project display." },
  { day: "18", month: "Feb", title: "Science Exhibition", d: "Working models by classes 6–12." },
  { day: "05", month: "Mar", title: "Sports Day", d: "Track, field and team games." },
];

const voices = [
  { q: "My daughter now asks questions at home instead of waiting to be told. That change came from her teachers.", n: "Parent, Class 6" },
  { q: "The teachers stayed back after school to help me before my boards. I never felt I was a burden.", n: "Former student, Class 10" },
  { q: "Discipline here comes with kindness. Our son looks forward to school every morning.", n: "Parent, Class 3" },
];

/* Direct image URLs. Better: save photos in public/images and use "/images/classroom.jpg" */
const gallery = [
  { alt: "Classroom", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPiS3KonLn0MihrcJHOPF_epFtBwD4upzxB9p2b8MI3g&s=10" },
  { alt: "Library", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8Cp3wmLXBY0UbW-nUDAN0v1cApYBNxqxE7ztyqeh7NW09wzq2RYqGO77p&s=10" },
  { alt: "Sports ground", src: "https://www.theheadteacher.com/uploads/article/pic%28a%29_iStock-181045564.jpg" },
  { alt: "Science lab", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStltNLg-bQKQvjaMHFiKAOKK3ndW7v2h9VqFsLPIzwcg&s=10" },
  { alt: "Art room", src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIKF8pZjelhRPpQxvaBaDJ9Dvcm5vSiXvjJ_MItzk3TQ&s=10" },
  { alt: "Assembly", src: "https://www.zebarschool.com/wp-content/uploads/2019/09/IMG_9057.jpg" },
];
// Tailwind needs full class names, so the tilts are written out here
const tilts = ["-rotate-3", "rotate-2", "rotate-3", "-rotate-2", "rotate-2", "-rotate-3"];

/* ---------- decorations ---------- */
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

function Icon({ d }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/* Section heading: small label, title, and a little lotus divider */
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

const textLink = "font-semibold text-teal-deep underline decoration-marigold decoration-2 underline-offset-4 hover:decoration-teal-deep";

export default function Home() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden bg-teal-deep text-white">
        <Mandala className="pointer-events-none absolute -right-32 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 animate-[spin_120s_linear_infinite] text-marigold/25 motion-reduce:animate-none md:-right-10 md:h-[42rem] md:w-[42rem] md:text-marigold/40" />
        <div className="relative mx-auto max-w-6xl px-5 pb-32 pt-20 md:pb-40 md:pt-28">
          <p className="mb-5 inline-block rounded-full border border-marigold/50 px-4 py-1 text-sm tracking-wide text-marigold">
            Admissions open · Classes 1–12
          </p>
          <h1 className="max-w-2xl text-4xl leading-tight md:text-6xl">
            Where good teachers shape{" "}
            <span className="relative inline-block text-marigold">
              thoughtful
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 10" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <path d="M2 6c25-6 50 4 75 0s50-5 75 0 33 2 46-1" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            , capable people.
          </h1>
          <p className="mt-7 max-w-xl text-lg text-white/80">
            Guru Vasishta Academy teaches with care, builds strong foundations and
            helps every student find their own path.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/contact" className="rounded bg-marigold px-7 py-3 font-semibold text-ink shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-amber-400">
              Apply for admission
            </Link>
            <Link to="/academic" className="rounded border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white/10">
              See our programmes
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Stats strip ===== */}
      <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-5">
        <dl className="grid grid-cols-2 divide-teal-deep/10 border-t-4 border-marigold bg-white shadow-xl shadow-teal-deep/10 md:grid-cols-4 md:divide-x">
          {stats.map(([n, l]) => (
            <div key={l} className="p-6 text-center">
              <dt className="font-display text-4xl text-teal-deep">{n}</dt>
              <dd className="mt-1 text-sm text-ink/65">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ===== Why us ===== */}
      <section className="mt-20 bg-teal-soft">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle eyebrow="Our promise">Why families choose us</SectionTitle>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map((h, i) => (
              <div key={h.t} className={`group relative overflow-hidden bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${i === 1 ? "md:mt-6" : ""}`}>
                <span className="absolute -right-2 -top-4 font-display text-8xl text-teal-deep/5">{i + 1}</span>
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-teal-soft text-teal-deep transition group-hover:bg-marigold group-hover:text-ink">
                  <Icon d={h.i} />
                </span>
                <h3 className="relative mt-5 text-xl text-teal-deep">{h.t}</h3>
                <p className="relative mt-2 leading-relaxed text-ink/75">{h.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Principal's message ===== */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-5">
          <div className="relative md:col-span-2">
            <div className="absolute -bottom-4 -right-4 h-full w-full bg-marigold" />
            <div className="relative grid aspect-[4/5] place-items-center bg-teal-deep">
              <span className="text-center font-display text-lg text-white">Principal's photo</span>
            </div>
          </div>
          <div className="md:col-span-3">
            <SectionTitle eyebrow="Leadership">A word from the Principal</SectionTitle>
            {/* <p className="relative mt-6 pl-12 font-display text-xl leading-relaxed text-teal-deep">
              <span className="absolute left-0 top-[-0.4em] text-7xl leading-none text-marigold">“</span>
              A school should be a place where a child is both challenged and cared for.
            </p> */}
            {/* <p className="mt-5 leading-relaxed text-ink/80">
              Our teachers hold high standards, and they also listen. We measure our
              success by the confidence and character our students carry out of the
              gate, as much as by their marks.
            </p> */}
            {/* <p className="mt-5 font-semibold text-teal-deep">The Principal, Guru Vasishta Academy</p> */}
          </div>
        </div>
      </section>

      {/* ===== Programmes ===== */}
      {/* <section className="bg-[#fbf1da]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionTitle eyebrow="Classes 1 to 12">Our programmes</SectionTitle>
            <Link to="/academic" className={textLink}>All programme details</Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((s, i) => (
              <div key={s.level} className="relative overflow-hidden bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`${s.c} relative px-5 py-4 ${s.c === "bg-teal-deep" ? "text-white" : "text-ink"}`}>
                  <span className="absolute right-3 top-0 font-display text-5xl opacity-20">0{i + 1}</span>
                  <h3 className="text-xl">{s.level}</h3>
                  <p className="text-sm opacity-80">{s.grades}</p>
                </div>
                <p className="p-5 text-ink/75">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ===== Values ribbon ===== */}
      {/* <section className="bg-marigold text-ink">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-6 font-display text-2xl">
          {values.map((v, i) => (
            <span key={v} className="flex items-center gap-8">
              {v}
              {i < values.length - 1 && <span className="text-teal-deep">✦</span>}
            </span>
          ))}
        </div>
      </section> */}

      {/* ===== Campus gallery: tilted photo frames ===== */}
      {/* <section className="overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle eyebrow="Gallery" center>Life on campus</SectionTitle>
          <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
            {gallery.map((g, i) => (
              <figure
                key={g.alt}
                className={`bg-white p-2 pb-3 shadow-lg shadow-teal-deep/15 transition duration-300 hover:z-10 hover:rotate-0 hover:scale-105 md:p-3 md:pb-4 ${tilts[i]}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-teal-deep">
                  <img src={g.src} alt={g.alt} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                </div>
                <figcaption className="mt-3 text-center font-display text-lg text-teal-deep">{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section> */}

      {/* ===== Admission steps ===== */}
      {/* <section className="bg-teal-soft">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle eyebrow="Joining us">How admission works</SectionTitle>
          <ol className="relative mt-12 grid gap-6 md:grid-cols-4">
            <span className="absolute left-[12%] right-[12%] top-11 hidden border-t-2 border-dashed border-marigold md:block" aria-hidden="true" />
            {admissionSteps.map(([t, d], i) => (
              <li key={t} className="relative bg-white p-6 pt-5">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-marigold font-display text-xl text-ink ring-4 ring-white">{i + 1}</span>
                <h3 className="mt-4 text-xl text-teal-deep">{t}</h3>
                <p className="mt-1 text-ink/75">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section> */}

      {/* ===== Voices ===== */}
      {/* <section className="relative overflow-hidden bg-teal-deep">
        <Mandala className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] text-marigold/15" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <SectionTitle eyebrow="Kind words" light>What parents and students say</SectionTitle>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {voices.map((v, i) => (
              <figure key={v.n} className={`relative border-b-4 border-marigold bg-white p-7 pt-12 shadow-sm ${i === 1 ? "md:-translate-y-4" : ""}`}>
                <span className="absolute left-6 top-2 font-display text-6xl leading-none text-marigold">“</span>
                <blockquote className="leading-relaxed text-ink/80">{v.q}</blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-teal-deep">{v.n}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section> */}

      {/* ===== Upcoming events ===== */}
      {/* <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <SectionTitle eyebrow="Calendar">Coming up</SectionTitle>
            <Link to="/events" className={textLink}>All events</Link>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {news.map((e) => (
              <li key={e.title} className="flex gap-4 border border-teal-deep/10 bg-mist p-5 transition hover:border-marigold hover:shadow-md">
                <div className="grid h-16 w-16 shrink-0 place-items-center bg-teal-deep text-white">
                  <span className="font-display text-2xl leading-none">{e.day}</span>
                  <span className="-mt-3 text-xs">{e.month}</span>
                </div>
                <div>
                  <h3 className="text-lg text-teal-deep">{e.title}</h3>
                  <p className="text-sm text-ink/75">{e.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section> */}

      {/* ===== Final banner ===== */}
      {/* <section className="relative overflow-hidden bg-marigold">
        <Mandala className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 text-ink/10" />
        <Mandala className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 text-ink/10" />
        <div className="relative mx-auto max-w-4xl px-5 py-14 text-center">
          <h2 className="text-2xl text-ink md:text-3xl">Admissions are open. Visit the campus and meet our teachers.</h2>
        </div>
      </section> */}
    </>
  );
}