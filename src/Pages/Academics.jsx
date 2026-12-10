import { useState } from "react";
import { Link } from "react-router-dom";

/* ---------- sample content: replace with your real details ---------- */
const stages = [
  {
    id: "primary", level: "Primary", grades: "Classes 1–5",
    intro: "Children learn to love learning. Lessons are short, hands-on and full of stories, songs and activity.",
    subjects: ["English", "Malayalam", "Hindi", "Mathematics", "Environmental Studies", "Art and Craft", "Music", "Physical Education"],
    focus: ["Reading and writing confidently", "Number sense through games and objects", "Good habits, manners and teamwork"],
    assess: "Continuous observation, class activities and simple periodic tests. No exam pressure.",
  },
  {
    id: "middle", level: "Middle School", grades: "Classes 6–8",
    intro: "Students move to subject teachers, begin lab work and learn how to study independently.",
    subjects: ["English", "Malayalam", "Hindi", "Mathematics", "Science", "Social Science", "Computer Science", "Art", "Sports"],
    focus: ["Understanding concepts, not memorising", "Experiments and project work", "Reading, writing and speaking skills"],
    assess: "Unit tests, term exams and project assessments, with feedback shared with parents.",
  },
  {
    id: "secondary", level: "Secondary", grades: "Classes 9–10",
    intro: "A focused two years that build towards the board examinations, with steady support.",
    subjects: ["English", "Second Language", "Mathematics", "Physics", "Chemistry", "Biology", "Social Science", "IT"],
    focus: ["Board exam preparation from day one", "Weekly practice tests and revision", "Doubt-clearing and remedial classes"],
    assess: "Unit tests, model exams and pre-board examinations, with individual progress reviews.",
  },
  {
    id: "higher", level: "Higher Secondary", grades: "Classes 11–12",
    intro: "Students choose a stream and prepare for board exams, entrance tests and life after school.",
    subjects: ["Science (PCM / PCB)", "Commerce", "Humanities", "English", "Computer Science", "Entrance coaching"],
    focus: ["Stream-wise expert teachers", "Entrance exam coaching built into the timetable", "Career counselling and college guidance"],
    assess: "Monthly tests, model exams and mock entrance tests, with mentoring for each student.",
  },
];

const approach = [
  { t: "Small classes", d: "Teachers know each student and can help when someone falls behind.", i: "M16 11a3 3 0 100-6 3 3 0 000 6zM8 12a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M12 20c0-2.5 2-4.5 4.5-4.5S22 17.5 22 20" },
  { t: "Hands-on learning", d: "Labs, projects and field visits turn textbook ideas into experience.", i: "M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3" },
  { t: "Regular feedback", d: "Parents get clear progress reports and meet teachers every term.", i: "M4 5h16v12H8l-4 4V5z" },
  { t: "Extra support", d: "Doubt-clearing hours and remedial classes so no one is left behind.", i: "M12 21s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 11c0 5.5-7 10-7 10z" },
];

const beyond = ["Library hour", "Yoga", "Sports and athletics", "Music and dance", "Art and craft", "Science club", "Debate and quiz", "Computer club"];

const terms = [
  ["Term 1", "June to September", "Orientation, first unit tests and the half-yearly exams in September."],
  ["Term 2", "October to December", "Project work, annual sports and the second set of unit tests."],
  ["Term 3", "January to March", "Revision, final or board examinations and the annual results."],
];

const keyFacts = [
  ["Curriculum", "CBSE"],
  ["Medium", "English"],
  ["School hours", "8:30 am – 4:15 pm"],
  ["Working days", "Monday to Saturday"],
];

const streams = [
  { n: "Science", sub: "Physics, Chemistry, Mathematics or Biology", for: "Engineering, medicine, research, technology", c: "bg-teal-deep text-white" },
  { n: "Commerce", sub: "Accountancy, Business Studies, Economics, Mathematics", for: "CA, business, banking, management", c: "bg-marigold text-ink" },
  { n: "Humanities", sub: "History, Political Science, Sociology, Economics", for: "Law, civil services, teaching, journalism", c: "bg-teal-soft text-teal-deep" },
];

const facilities = [
  { t: "Science labs", d: "Separate Physics, Chemistry and Biology labs with equipment for every group.", i: "M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3" },
  { t: "Computer lab", d: "Modern systems and internet, with coding and digital skills from middle school.", i: "M3 5h18v11H3zM8 20h8M12 16v4" },
  { t: "Library", d: "Thousands of books, magazines and a quiet reading room for every age.", i: "M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5zM4 19a2 2 0 012-2h13" },
  { t: "Smart classrooms", d: "Projectors and digital content that make hard topics easier to see.", i: "M3 4h18v12H3zM8 20h8M12 16v4" },
];

const support = [
  ["Doubt-clearing hours", "Teachers stay back twice a week so no question goes unanswered."],
  ["Remedial classes", "Extra practice in small groups for students who need more time."],
  ["Advanced programmes", "Olympiads, quizzes and projects for students who want to go further."],
  ["Counselling", "A counsellor is available for study stress, subject choices and careers."],
];

const faqs = [
  ["Which board does the school follow?", "Replace this with your board (State, CBSE or ICSE) and the exam pattern for each stage."],
  ["What is the age for admission to Class 1?", "Replace with your age rule, for example 5 years 10 months as of 1 June."],
  ["How often are parents updated on progress?", "Parents receive a progress report after every term and can meet teachers at the scheduled meetings."],
  ["Are there extra classes for entrance exams?", "Yes, entrance coaching is built into the Class 11 and 12 timetable and is included in the fee. Replace with your policy."],
  ["Can a student change stream after Class 11 begins?", "Changes are possible within the first month, subject to seat availability and the principal's approval."],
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


export default function Academic() {
  const [active, setActive] = useState("primary");
  const stage = stages.find((s) => s.id === active);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* ===== Page banner ===== */}
      <section className="relative overflow-hidden bg-teal-deep text-white">
        <Mandala className="pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 text-marigold/30" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-marigold">Academic</p>
          <h1 className="mt-3 max-w-2xl text-4xl leading-tight md:text-5xl">
            A clear path from the first classroom to college.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Four stages, one steady approach: strong basics, patient teaching and regular feedback.
          </p>
        </div>
      </section>

      {/* ===== Key facts ===== */}
      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-5">
        <dl className="grid grid-cols-2 divide-teal-deep/10 border-t-4 border-marigold bg-white shadow-xl shadow-teal-deep/10 md:grid-cols-4 md:divide-x">
          {keyFacts.map(([k, v]) => (
            <div key={k} className="p-6 text-center">
              <dt className="text-sm uppercase tracking-widest text-ink/55">{k}</dt>
              <dd className="mt-1 font-display text-xl text-teal-deep">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ===== Stages with tabs ===== */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Classes 1 to 12">Our programmes</SectionTitle>

        <div className="mt-10 flex flex-wrap gap-3" role="tablist">
          {stages.map((s) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={active === s.id}
              onClick={() => setActive(s.id)}
              className={`rounded-full border px-5 py-2 font-semibold transition ${
                active === s.id
                  ? "border-teal-deep bg-teal-deep text-white"
                  : "border-teal-deep/30 bg-white text-teal-deep hover:border-marigold"
              }`}
            >
              {s.level} <span className="text-sm font-normal opacity-70">· {s.grades}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-5" role="tabpanel">
          <div className="relative overflow-hidden bg-teal-deep p-8 text-white md:col-span-2">
            <Mandala className="absolute -bottom-16 -right-16 h-56 w-56 text-marigold/20" />
            <p className="relative font-display text-marigold">{stage.grades}</p>
            <h3 className="relative mt-1 text-3xl">{stage.level}</h3>
            <p className="relative mt-4 leading-relaxed text-white/85">{stage.intro}</p>
          </div>

          <div className="space-y-6 bg-white p-8 shadow-sm md:col-span-3">
            <div>
              <h4 className="font-display text-xl text-teal-deep">Subjects</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {stage.subjects.map((x) => (
                  <li key={x} className="rounded-full bg-teal-soft px-4 py-1 text-sm text-teal-deep">{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-xl text-teal-deep">What we focus on</h4>
              <ul className="mt-3 space-y-2">
                {stage.focus.map((x) => (
                  <li key={x} className="flex gap-3 text-ink/80">
                    <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-marigold" />{x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-l-4 border-marigold bg-mist p-4">
              <h4 className="font-display text-lg text-teal-deep">How we assess</h4>
              <p className="mt-1 text-ink/80">{stage.assess}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Higher secondary streams ===== */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle eyebrow="Classes 11 and 12">Choose your stream</SectionTitle>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {streams.map((x) => (
              <div key={x.n} className="overflow-hidden shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`${x.c} px-6 py-5`}>
                  <h3 className="text-2xl">{x.n}</h3>
                </div>
                <div className="space-y-4 bg-mist p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-ink/55">Subjects</p>
                    <p className="mt-1 text-ink/80">{x.sub}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-ink/55">Leads to</p>
                    <p className="mt-1 text-ink/80">{x.for}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Teaching approach ===== */}
      <section className="bg-teal-soft">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle eyebrow="How we teach" center>Our approach</SectionTitle>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a) => (
              <div key={a.t} className="group bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-soft text-teal-deep transition group-hover:bg-marigold group-hover:text-ink">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={a.i} /></svg>
                </span>
                <h3 className="mt-5 text-xl text-teal-deep">{a.t}</h3>
                <p className="mt-2 text-ink/75">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Facilities and support ===== */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Learning spaces">Facilities that support learning</SectionTitle>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f) => (
            <div key={f.t} className="border-b-4 border-marigold bg-white p-6 shadow-sm">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-teal-deep text-marigold">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={f.i} /></svg>
              </span>
              <h3 className="mt-4 text-xl text-teal-deep">{f.t}</h3>
              <p className="mt-2 text-ink/75">{f.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-[#fbf1da] p-8 md:p-10">
          <h3 className="text-2xl text-teal-deep">Support for every learner</h3>
          <ul className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
            {support.map(([t, d]) => (
              <li key={t} className="flex gap-4">
                <span className="mt-2 h-2.5 w-2.5 shrink-0 rotate-45 bg-marigold" />
                <p className="text-ink/80"><span className="font-semibold text-teal-deep">{t}.</span> {d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Academic year ===== */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionTitle eyebrow="Through the year">The academic year</SectionTitle>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {terms.map(([t, m, d], i) => (
            <div key={t} className="relative overflow-hidden border-t-4 border-marigold bg-white p-7 shadow-sm">
              <span className="absolute -right-1 -top-3 font-display text-8xl text-teal-deep/5">{i + 1}</span>
              <h3 className="relative text-2xl text-teal-deep">{t}</h3>
              <p className="relative text-sm font-semibold text-[#9a6400]">{m}</p>
              <p className="relative mt-3 text-ink/75">{d}</p>
            </div>
          ))}
        </div>
      </div>
      </section>

      {/* ===== Beyond the classroom ===== */}
      <section className="relative overflow-hidden bg-teal-deep">
        <Mandala className="pointer-events-none absolute -left-32 -top-32 h-[26rem] w-[26rem] text-marigold/15" />
        <div className="relative mx-auto max-w-6xl px-5 py-20">
          <SectionTitle eyebrow="More than marks" light>Beyond the classroom</SectionTitle>
          <p className="mt-6 max-w-2xl text-white/80">
            Clubs and activities run through the week, so students build skills and friendships that exams don't measure.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {beyond.map((b) => (
              <li key={b} className="border border-white/20 px-4 py-5 text-center font-display text-lg text-white transition hover:border-marigold hover:text-marigold">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="mx-auto max-w-3xl px-5 py-20">
        <SectionTitle eyebrow="Good to know" center>Frequently asked questions</SectionTitle>
        <div className="mt-10 divide-y divide-teal-deep/10 border-y border-teal-deep/10 bg-white">
          {faqs.map(([q, a], i) => (
            <div key={q}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                aria-expanded={openFaq === i}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-lg text-teal-deep"
              >
                {q}
                <span className={`text-2xl text-marigold transition-transform ${openFaq === i ? "rotate-45" : ""}`}>+</span>
              </button>
              {openFaq === i && <p className="px-5 pb-5 text-ink/75">{a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ===== Closing banner ===== */}
      <section className="relative overflow-hidden bg-marigold">
        <Mandala className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 text-ink/10" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-5 py-14 md:flex-row md:items-center">
          <h2 className="max-w-lg text-2xl text-ink md:text-3xl">Have a question about admission or the curriculum?</h2>
          <Link to="/contact" className="rounded bg-teal-deep px-7 py-3 font-semibold text-white! no-underline! transition hover:-translate-y-0.5 hover:bg-teal-deep/90">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}