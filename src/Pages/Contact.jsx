/* ---------- sample content: replace with your real details ---------- */
const info = [
  { t: "Visit us", l: ["Guru Vasishta Academy", "Begur Hubili, Begur Post, 75/3, Vittasandra Main Rd, Vittasandra, Karnataka 560114"], i: "M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z" },
  { t: "Call us", l: ["+91 987654321", "+91 987654321"], href: "tel:+910000000000", i: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" },
  { t: "Email us", l: ["info@guruvasishta.edu", "admissions@guruvasishta.edu"], href: "mailto:info@guruvasishta.edu", i: "M3 6h18v12H3zM3 7l9 6 9-6" },
  { t: "Office hours", l: ["Mon – Sat: 9:00 am – 5:30 pm", "Sunday: Closed"], i: "M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z" },
];

// Address used for the map below
const mapQuery = "Kozhikode, Kerala, India";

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


const howToReach = [
  ["By bus", "Replace with the nearest bus stop and the routes that stop there."],
  ["By car", "Replace with parking details and a nearby landmark to look for."],
  ["Visiting hours", "Guests are welcome Monday to Saturday during office hours."],
];

export default function Contact() {
  return (
    <>
      {/* ===== Page banner ===== */}
      <section className="relative overflow-hidden bg-teal-deep text-white">
        <Mandala className="pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 text-marigold/30" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-marigold">Contact</p>
          <h1 className="mt-3 max-w-2xl text-4xl leading-tight md:text-5xl">We would love to hear from you.</h1>
          <p className="mt-5 max-w-xl text-lg text-white/80">
            Questions about admission, fees or a campus visit? Call, email or drop in during office hours.
          </p>
          {/* <div className="mt-8 flex flex-wrap gap-4">
            <a href="tel:+910000000000" className="rounded bg-marigold px-7 py-3 font-semibold text-ink! no-underline! shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-amber-400!">
              Call the office
            </a>
            <a href="mailto:info@guruvasishta.edu" className="rounded border border-white/40 px-7 py-3 font-semibold text-white! no-underline! transition hover:bg-white/10">
              Send an email
            </a>
          </div> */}
        </div>
      </section>

      {/* ===== Info cards ===== */}
      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-5">
        <div className="grid gap-px border-t-4 border-marigold bg-teal-deep/10 shadow-xl shadow-teal-deep/10 sm:grid-cols-2 lg:grid-cols-4">
          {info.map((c) => (
            <div key={c.t} className="bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-teal-soft text-teal-deep">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={c.i} /></svg>
              </span>
              <h2 className="mt-4 text-xl text-teal-deep">{c.t}</h2>
              <div className="mt-2 space-y-1 text-sm text-ink/75">
                {c.l.map((x) =>
                  c.href ? (
                    <a key={x} href={c.href.replace(/[^:]*$/, x.replace(/\s/g, ""))} className="block break-words text-ink/75! no-underline! hover:text-teal-deep!">{x}</a>
                  ) : (
                    <p key={x}>{x}</p>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Map and directions ===== */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SectionTitle eyebrow="Find us">How to reach us</SectionTitle>
          {/* <ul className="mt-8 space-y-5">
            {howToReach.map(([t, d]) => (
              <li key={t} className="flex gap-4">
                <span className="mt-2 h-2.5 w-2.5 shrink-0 rotate-45 bg-marigold" />
                <p className="text-ink/80"><span className="font-semibold text-teal-deep">{t}.</span> {d}</p>
              </li>
            ))}
          </ul> */}
          <p className="mt-6 border-l-4 border-marigold bg-white p-4 text-sm text-ink/75">
            Please call ahead if you would like a guided tour of the campus.
          </p>
        </div>

        <div className="lg:col-span-3">
          <div className="overflow-hidden border-b-4 border-marigold bg-white shadow-sm">
            <iframe
              title="Map showing the school location"
              src={`https://www.google.com/maps`}
              className="h-96 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ===== Closing banner ===== */}
      <section className="relative overflow-hidden bg-marigold">
        <Mandala className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 text-ink/10" />
        <div className="relative mx-auto max-w-4xl px-5 py-14 text-center">
          <h2 className="text-2xl text-ink md:text-3xl">Admissions are open. We look forward to meeting you.</h2>
        </div>
      </section>
    </>
  );
}