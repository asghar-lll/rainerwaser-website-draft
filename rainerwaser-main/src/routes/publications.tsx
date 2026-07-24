import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, SCHOLAR_URL, WIKIPEDIA_URL } from "../components/SiteNav";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/publications")({
  head: () => ({
    meta: [
      { title: "Publications — Prof. Dr. Rainer Waser" },
      { name: "description", content: "Selected publications by Prof. Dr. Rainer Waser on memristive switching, ReRAM, ferroelectrics and neuromorphic electronic materials." },
      { property: "og:title", content: "Publications — Rainer Waser" },
      { property: "og:description", content: "Landmark papers, reviews and book chapters." },
    ],
  }),
  component: Pubs,
});

type Pub = { y: string; t: string; j: string; note?: string };

const journalArticles: Pub[] = [
  { y: "2007", t: "Nanoionics-based resistive switching memories", j: "Nature Materials 6, 833–840", note: "Foundational classification of redox-based switching mechanisms." },
  { y: "2009", t: "Redox-Based Resistive Switching Memories — Nanoionic Mechanisms, Prospects, and Challenges", j: "Advanced Materials 21, 2632–2663", note: "The field's most-cited review on ReRAM physics." },
  { y: "2010", t: "Complementary resistive switches for passive nanocrossbar memories", j: "Nature Materials 9, 403–406" },
  { y: "2011", t: "Resistive switching mechanism of TiO₂ thin films grown by atomic-layer deposition", j: "Journal of Applied Physics 110, 124518" },
  { y: "2013", t: "Nanobatteries in redox-based resistive switches require extension of memristor theory", j: "Nature Communications 4, 1771" },
  { y: "2016", t: "Truly electroforming-free and low-energy memristors with preconditioned conductive tunneling paths", j: "Advanced Functional Materials 26, 3833" },
  { y: "2020", t: "Fundamental Aspects of HfO₂-based Filamentary Switching", j: "Advanced Electronic Materials 6, 2000163" },
  { y: "2022", t: "Neuromorphic computing with memristive devices", j: "Nature Reviews Materials 7, 604–621" },
  { y: "2023", t: "Compact modelling of ReRAM crossbar arrays for in-memory computing", j: "IEEE Transactions on Electron Devices 70, 4123" },
  { y: "2024", t: "Analog synaptic switching in HfO₂-based memristors for on-chip learning", j: "Advanced Materials 36, 2308445" },
];

const books: Pub[] = [
  { y: "2005", t: "Nanoelectronics and Information Technology (Editor, 3 editions)", j: "Wiley-VCH", note: "Standard graduate textbook in the field." },
  { y: "2016", t: "Resistive Switching — From Fundamentals of Nanoionic Redox Processes to Memristive Device Applications (Co-editor)", j: "Wiley-VCH" },
];

function Row({ p, i }: { p: Pub; i: number }) {
  return (
    <Reveal delay={i * 40}>
      <li className="py-5 flex gap-6 group hover:bg-primary/5 -mx-4 px-4 rounded-lg transition-colors">
        <span className="font-mono text-accent w-16 shrink-0 pt-0.5">{p.y}</span>
        <div>
          <p className="text-foreground group-hover:text-primary transition-colors">{p.t}</p>
          <p className="text-sm text-muted-foreground italic mt-1">{p.j}</p>
          {p.note && <p className="mt-1 text-xs text-muted-foreground">{p.note}</p>}
        </div>
      </li>
    </Reveal>
  );
}

function Pubs() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <section className="mx-auto max-w-4xl px-6 py-16">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Publications</p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl">Selected work</h1>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            A curated slice of more than 800 peer-reviewed papers. The complete, continuously
            updated list — with citation counts and PDFs — lives on{" "}
            <a href={SCHOLAR_URL} target="_blank" rel="noreferrer" className="text-primary link-underline">Google Scholar</a>.
            For a biographical overview and full list of honors, see the{" "}
            <a href={WIKIPEDIA_URL} target="_blank" rel="noreferrer" className="text-primary link-underline">Wikipedia article</a>.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={SCHOLAR_URL} target="_blank" rel="noreferrer" className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition click-pop animate-glow">
              Open Google Scholar profile ↗
            </a>
            <a href={WIKIPEDIA_URL} target="_blank" rel="noreferrer" className="rounded-md border border-accent/40 px-5 py-2.5 text-sm text-accent hover:bg-accent/10 transition click-pop">
              Wikipedia ↗
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-14 font-display text-2xl">Journal articles</h2>
        </Reveal>
        <ol className="mt-4 divide-y divide-border/40">
          {journalArticles.map((p, i) => <Row key={p.t} p={p} i={i} />)}
        </ol>

        <Reveal delay={100}>
          <h2 className="mt-14 font-display text-2xl">Books & edited volumes</h2>
        </Reveal>
        <ol className="mt-4 divide-y divide-border/40">
          {books.map((p, i) => <Row key={p.t} p={p} i={i} />)}
        </ol>

        <Reveal delay={100}>
          <div className="mt-16 glass rounded-xl p-6">
            <h3 className="font-display text-xl">Impact at a glance</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3 text-sm">
              <div><div className="font-display text-2xl text-accent">60,000+</div><div className="text-muted-foreground">Citations</div></div>
              <div><div className="font-display text-2xl text-accent">h-index 110+</div><div className="text-muted-foreground">Google Scholar</div></div>
              <div><div className="font-display text-2xl text-accent">800+</div><div className="text-muted-foreground">Publications</div></div>
            </div>
          </div>
        </Reveal>
      </section>
      <SiteFooter />
    </div>
  );
}
