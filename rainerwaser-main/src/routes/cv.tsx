import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, WIKIPEDIA_URL, SCHOLAR_URL } from "../components/SiteNav";
import { Reveal } from "../components/Reveal";
import portrait from "../assets/waser-portrait.png.asset.json";

export const Route = createFileRoute("/cv")({
  head: () => ({
    meta: [
      { title: "CV — Prof. Dr. Rainer Waser" },
      { name: "description", content: "Career timeline, appointments and honors of Prof. Dr. Rainer Waser — from TU Darmstadt to RWTH Aachen and Forschungszentrum Jülich." },
      { property: "og:title", content: "CV — Rainer Waser" },
      { property: "og:description", content: "Career, appointments and honors." },
      { property: "og:image", content: portrait.url },
      { name: "twitter:image", content: portrait.url },
    ],
  }),
  component: CV,
});

const timeline = [
  { y: "1955", t: "Born in Germany" },
  { y: "1979", t: "Diploma in Chemistry, TU Darmstadt" },
  { y: "1984", t: "Ph.D. (Dr. rer. nat.) in Physical Chemistry, TU Darmstadt" },
  { y: "1984–1992", t: "Research Scientist, Philips Research Laboratories, Aachen — ferroelectric thin films for non-volatile memory" },
  { y: "1992", t: "Full Professor and Chair of Electronic Materials, RWTH Aachen University (Institute IWE II)" },
  { y: "2002", t: "Director, Institute of Electronic Materials (IWE II), RWTH Aachen" },
  { y: "2003", t: "Founding Director, Peter Grünberg Institute (PGI-7), Forschungszentrum Jülich" },
  { y: "2007", t: "Landmark Nature Materials review establishing the classification of nanoionic resistive switching" },
  { y: "2008–2020", t: "Speaker of DFG Collaborative Research Centre SFB 917 “Nanoswitches”" },
  { y: "2014", t: "Gottfried Wilhelm Leibniz Prize, German Research Foundation (DFG) — Germany's most prestigious science award" },
  { y: "2015", t: "Elected member, acatech — German National Academy of Science and Engineering" },
  { y: "2020", t: "IEEE Cledo Brunetti Award for pioneering contributions to memristive devices" },
  { y: "2025", t: "Distinguished Professor Emeritus, RWTH Aachen — continues research and mentoring at PGI-7" },
];

const honors = [
  "Leibniz Prize, DFG (2014)",
  "IEEE Cledo Brunetti Award (2020)",
  "Member of acatech (2015)",
  "Fellow, Materials Research Society",
  "Honorary Professor, Forschungszentrum Jülich",
  "Coordinator, EU FP7/H2020 programmes on emerging non-volatile memory",
];

const teaching = [
  { c: "Electronic Materials I / II", d: "Undergraduate core course covering semiconductors, dielectrics, ferroelectrics and functional oxides." },
  { c: "Nanoelectronics", d: "Graduate seminar on quantum-confined devices, tunnel junctions and memristive elements." },
  { c: "Resistive Switching & Neuromorphic Devices", d: "Advanced seminar for master's and doctoral candidates working at IWE II / PGI-7." },
];

function CV() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <Reveal>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <img src={portrait.url} alt="Prof. Waser portrait" className="w-44 rounded-xl border border-border/40 shadow-lg hover:scale-105 transition-transform duration-500" />
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-accent">Curriculum Vitae</p>
              <h1 className="mt-2 font-display text-4xl md:text-5xl">A career in electronic materials</h1>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                RWTH Aachen University · Forschungszentrum Jülich. Cross-referenced with the{" "}
                <a href={WIKIPEDIA_URL} target="_blank" rel="noreferrer" className="text-primary link-underline">Wikipedia biography</a>{" "}
                and{" "}
                <a href={SCHOLAR_URL} target="_blank" rel="noreferrer" className="text-primary link-underline">Google Scholar record</a>.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-14 font-display text-2xl">Timeline</h2>
        </Reveal>
        <ol className="mt-6 relative border-l border-border/50 pl-6 space-y-6">
          {timeline.map((e, i) => (
            <Reveal key={e.y + e.t} delay={i * 40}>
              <li className="relative">
                <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-accent shadow-[0_0_0_4px_var(--navy-deep)] group-hover:scale-125 transition-transform" />
                <div className="font-mono text-sm text-accent">{e.y}</div>
                <div className="text-foreground mt-1 leading-relaxed">{e.t}</div>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={100}>
          <h2 className="mt-16 font-display text-2xl">Honors & memberships</h2>
        </Reveal>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {honors.map((h, i) => (
            <Reveal key={h} delay={i * 50}>
              <div className="glass rounded-lg p-4 text-sm text-foreground hover:-translate-y-0.5 hover:border-primary/40 transition-all">
                {h}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <h2 className="mt-16 font-display text-2xl">Teaching</h2>
        </Reveal>
        <div className="mt-6 space-y-4">
          {teaching.map((t, i) => (
            <Reveal key={t.c} delay={i * 60}>
              <div className="glass rounded-xl p-5">
                <div className="font-display text-lg">{t.c}</div>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{t.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}
