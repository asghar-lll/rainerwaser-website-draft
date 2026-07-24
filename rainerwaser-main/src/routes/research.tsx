import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, WIKIPEDIA_URL } from "../components/SiteNav";
import { Reveal } from "../components/Reveal";
import workstation from "../assets/waser-workstation.png.asset.json";
import lab from "../assets/waser-lab.png.asset.json";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research — Prof. Dr. Rainer Waser" },
      { name: "description", content: "Research on memristive devices, redox-based resistive switching, neuromorphic computing and ferroelectric thin films at RWTH Aachen and Forschungszentrum Jülich." },
      { property: "og:title", content: "Research — Rainer Waser" },
      { property: "og:description", content: "Memristive devices, redox switching, neuromorphic hardware." },
      { property: "og:image", content: workstation.url },
      { name: "twitter:image", content: workstation.url },
    ],
  }),
  component: Research,
});

const areas = [
  {
    title: "Redox-based Memristive Devices (ReRAM)",
    body: "The group's flagship line: understanding how a nanometre-thin oxide film can switch its resistance by many orders of magnitude when a voltage is applied. Waser and collaborators established the classification of valence-change (VCM), electrochemical-metallization (ECM) and thermochemical (TCM) mechanisms — a taxonomy now standard across the field.",
    link: { label: "Read: Nanoionic mechanisms (Wikipedia)", href: "https://en.wikipedia.org/wiki/Resistive_random-access_memory" },
  },
  {
    title: "Neuromorphic & In-Memory Computing",
    body: "Once a device can hold an analog conductance state, it becomes a synapse. Waser's group builds crossbar arrays where matrix–vector multiplications happen physically inside memory, eliminating the von-Neumann bottleneck for AI workloads.",
    link: { label: "Read: Neuromorphic engineering", href: "https://en.wikipedia.org/wiki/Neuromorphic_engineering" },
  },
  {
    title: "Ferroelectric Thin Films",
    body: "Growth and integration of PZT, BST, HfO₂-based and related complex oxides for ferroelectric memories and tunnel junctions — the foundation on which later memristive work was built.",
    link: { label: "Read: Ferroelectricity", href: "https://en.wikipedia.org/wiki/Ferroelectricity" },
  },
  {
    title: "Defect Chemistry & Ionic Transport",
    body: "Point defects, oxygen vacancies and grain boundaries dictate what an oxide film actually does. Decades of careful electrochemical work in the group turned these microscopic details into predictive device models.",
    link: { label: "Read: Crystallographic defect", href: "https://en.wikipedia.org/wiki/Crystallographic_defect" },
  },
  {
    title: "Complementary Resistive Switches (CRS)",
    body: "Waser co-invented the CRS concept — pairing two anti-serial memristors so that passive crossbar arrays can be built without sneak-path currents, a key step towards ultra-dense non-volatile storage.",
    link: { label: "Read: Memristor", href: "https://en.wikipedia.org/wiki/Memristor" },
  },
  {
    title: "Neuromorphic Materials & Devices Programme",
    body: "Coordination of large-scale collaborative research — DFG collaborative research centres, ERC projects and the European Neuromorphic Materials Initiative — connecting materials science, device physics and computer architecture.",
    link: { label: "About PGI-7, Jülich", href: "https://www.fz-juelich.de/en/pgi/pgi-7" },
  },
];

function Research() {
  return (
    <div className="min-h-screen">
      <SiteNav />

      <section className="relative mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Research</p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl leading-tight">
            Materials that remember, compute, and learn
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground leading-relaxed">
            The Waser group asks a deceptively simple question: how can an inorganic material
            store information the way biology does — locally, analog, and without a separate
            memory bus? Answering it requires linking crystal chemistry to circuit design,
            and it is the through-line of the last four decades of the group's work.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-border/40 shadow-xl group">
            <img src={workstation.url} alt="Prof. Waser presenting ECM-CRS fast switching results" className="w-full transition-transform duration-[1200ms] group-hover:scale-[1.03]" />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="grid gap-5 md:grid-cols-2">
          {areas.map((a, i) => (
            <Reveal key={a.title} delay={i * 80}>
              <article className="glass rounded-xl p-6 h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                <h2 className="font-display text-xl text-foreground">{a.title}</h2>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{a.body}</p>
                <a href={a.link.href} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-primary link-underline">
                  {a.link.label} ↗
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20">
        <Reveal>
          <h2 className="font-display text-3xl">Why this work matters</h2>
          <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed text-[1.03rem]">
            <p>
              Modern computing spends most of its energy shuttling data between memory and
              processor. Memristive devices collapse that distance: the same physical cell
              stores a weight <em>and</em> performs the multiplication. For AI inference at
              the edge — think hearing aids, satellites, implantable sensors — this is not
              an incremental improvement but a change in what is feasible.
            </p>
            <p>
              Getting there requires materials that switch millions of times without
              drifting, arrays that can be built with existing CMOS fabs, and models
              accurate enough for circuit designers to trust. The Waser group has worked
              on all three simultaneously, and its taxonomy of switching mechanisms is now
              the language the field uses to describe itself. See the{" "}
              <a href={WIKIPEDIA_URL} target="_blank" rel="noreferrer" className="text-primary link-underline">Wikipedia biography</a>{" "}
              for a broader overview.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-border/40 shadow-xl">
            <img src={lab.url} alt="Deposition lab at RWTH Aachen" className="w-full" />
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </div>
  );
}
