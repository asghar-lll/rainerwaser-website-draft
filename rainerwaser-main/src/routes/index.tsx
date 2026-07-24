import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav, SiteFooter, WIKIPEDIA_URL, SCHOLAR_URL } from "../components/SiteNav";
import { Reveal } from "../components/Reveal";
import portrait from "../assets/waser-portrait.png.asset.json";
import lab from "../assets/waser-lab.png.asset.json";
import workstation from "../assets/waser-workstation.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prof. Dr. Rainer Waser — Memristive Devices & Electronic Materials" },
      { name: "description", content: "Official site of Prof. Dr. Rainer Waser, RWTH Aachen — pioneer of memristive switching and neuromorphic electronic materials." },
      { property: "og:title", content: "Prof. Dr. Rainer Waser" },
      { property: "og:description", content: "Distinguished Professor Emeritus, RWTH Aachen — memristive devices, redox switching, neuromorphic computing." },
      { property: "og:image", content: lab.url },
      { name: "twitter:image", content: lab.url },
    ],
  }),
  component: Home,
});

const highlights = [
  { k: "40+", v: "Years of research in electronic materials" },
  { k: "800+", v: "Peer-reviewed publications" },
  { k: "60,000+", v: "Citations on Google Scholar" },
  { k: "h-index 110+", v: "Sustained scientific impact" },
];

const themes = [
  {
    t: "Memristive Devices",
    d: "Discovering and modelling the redox-based nanoionic mechanisms that let a solid oxide switch its resistance — the foundation of ReRAM.",
  },
  {
    t: "Neuromorphic Computing",
    d: "Turning those switches into analog synapses so computation can happen inside memory itself, closing the gap to brain-inspired hardware.",
  },
  {
    t: "Ferroelectric Thin Films",
    d: "Decades of pioneering work on PZT, BST and related oxides for non-volatile memories and integrated microelectronics.",
  },
  {
    t: "Defect Chemistry",
    d: "Understanding how oxygen vacancies, ionic transport and interface reactions dictate the electrical behaviour of functional oxides.",
  },
];

function Home() {
  return (
    <div className="min-h-screen">
      <SiteNav />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-radial opacity-90" />
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-float" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.2fr_1fr] md:items-center">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.25em] text-accent">Distinguished Professor Emeritus</p>
            <h1 className="mt-4 font-display text-5xl md:text-6xl leading-[1.05] text-balance">
              Prof. Dr. <span className="text-shimmer">Rainer Waser</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
              Four decades reshaping how matter remembers — from ferroelectric thin films at
              Philips Research to the redox-based memristive devices that now underpin
              in-memory and neuromorphic computing. Based at{" "}
              <a href="https://www.rwth-aachen.de/" target="_blank" rel="noreferrer" className="text-primary link-underline">RWTH Aachen</a>{" "}
              and the{" "}
              <a href="https://www.fz-juelich.de/en" target="_blank" rel="noreferrer" className="text-primary link-underline">Forschungszentrum Jülich</a>.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/research" className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition click-pop animate-glow">
                Explore research →
              </Link>
              <Link to="/publications" className="rounded-md border border-border px-5 py-2.5 text-sm hover:bg-accent/10 transition click-pop">
                Publications
              </Link>
              <a href={SCHOLAR_URL} target="_blank" rel="noreferrer" className="rounded-md border border-accent/40 px-5 py-2.5 text-sm text-accent hover:bg-accent/10 transition click-pop">
                Google Scholar ↗
              </a>
              <a href={WIKIPEDIA_URL} target="_blank" rel="noreferrer" className="rounded-md border border-border px-5 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/10 transition click-pop">
                Wikipedia ↗
              </a>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative animate-float">
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-accent/40 to-primary/40 blur-3xl" />
              <img
                src={portrait.url}
                alt="Portrait of Prof. Dr. Rainer Waser"
                className="relative rounded-2xl border border-border/40 shadow-2xl w-full max-w-sm mx-auto object-cover hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-4">
          {highlights.map((s, i) => (
            <Reveal key={s.v} delay={i * 100}>
              <div className="glass rounded-xl p-6 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="font-display text-3xl text-accent">{s.k}</div>
                <div className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.v}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BIOGRAPHY */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">About</p>
          <h2 className="mt-2 font-display text-4xl">A life spent listening to matter</h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-8 space-y-5 text-muted-foreground leading-relaxed text-[1.03rem]">
            <p>
              Rainer Waser was born in 1955 and trained as a physical chemist at TU Darmstadt,
              earning his diploma in 1979 and his doctorate in 1984. His early career at Philips
              Research Laboratories in Aachen (1984–1992) placed him at the frontier of
              ferroelectric memories at a moment when the semiconductor industry was searching
              for a viable non-volatile technology.
            </p>
            <p>
              In 1992 he was appointed Chair of Electronic Materials at{" "}
              <a className="text-primary link-underline" href="https://www.rwth-aachen.de/" target="_blank" rel="noreferrer">RWTH Aachen University</a>,
              and in 2003 became founding director of what is today the Peter Grünberg
              Institute (PGI-7) at Forschungszentrum Jülich. Under his leadership the two
              institutions grew into one of Europe's most influential centres for functional
              oxides, resistive switching and neuromorphic devices.
            </p>
            <p>
              Waser is best known for showing that resistive switching in transition-metal
              oxides is a controllable nanoionic redox process — reframing what had been an
              engineering curiosity as a tractable physical phenomenon and opening the door
              to ReRAM, complementary resistive switches, and the crossbar arrays now used
              in analog in-memory computing. His 2007 paper in{" "}
              <em>Nature Materials</em> and 2009 review in <em>Advanced Materials</em> are
              among the most cited works in the field.
            </p>
            <p>
              He has supervised more than 100 doctoral students, coordinated large European
              research programmes, and received the Leibniz Prize of the German Research
              Foundation in 2014. Read the biographical overview on{" "}
              <a className="text-primary link-underline" href={WIKIPEDIA_URL} target="_blank" rel="noreferrer">Wikipedia</a>{" "}
              or browse his indexed papers on{" "}
              <a className="text-primary link-underline" href={SCHOLAR_URL} target="_blank" rel="noreferrer">Google Scholar</a>.
            </p>
          </div>
        </Reveal>
      </section>

      {/* RESEARCH THEMES */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Research themes</p>
          <h2 className="mt-2 font-display text-4xl">Four intertwined lines of work</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {themes.map((t, i) => (
            <Reveal key={t.t} delay={i * 80}>
              <article className="glass rounded-xl p-6 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 h-full">
                <h3 className="font-display text-xl text-foreground">{t.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t.d}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LAB IMAGE */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-border/40 shadow-xl group">
            <img src={lab.url} alt="Prof. Waser in the deposition laboratory" className="w-full transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground text-center italic">
            Inside the thin-film deposition lab at RWTH Aachen — where oxide layers only a few
            atoms thick are engineered into working memristive devices.
          </p>
        </Reveal>
      </section>

      {/* PRESENTATION IMAGE + CTA */}
      <section className="mx-auto max-w-6xl px-6 py-16 grid gap-10 md:grid-cols-2 md:items-center">
        <Reveal>
          <img src={workstation.url} alt="Prof. Waser presenting ECM-CRS fast switching results" className="rounded-2xl border border-border/40 shadow-xl w-full" />
        </Reveal>
        <Reveal delay={100}>
          <h2 className="font-display text-3xl md:text-4xl">From equation to fab line</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            A hallmark of the group is bridging fundamental science with device engineering:
            atomistic simulations feed compact models, models drive CMOS-integrated test
            chips, and measurements loop back to refine the physics. The result is a rare
            end-to-end pipeline for emerging non-volatile electronics.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/cv" className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition click-pop">
              See full CV
            </Link>
            <Link to="/contact" className="rounded-md border border-border px-5 py-2.5 text-sm hover:bg-accent/10 transition click-pop">
              Contact
            </Link>
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </div>
  );
}
