import { createFileRoute } from "@tanstack/react-router";
import { SiteNav, SiteFooter, WIKIPEDIA_URL, SCHOLAR_URL } from "../components/SiteNav";
import { Reveal } from "../components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Prof. Dr. Rainer Waser" },
      { name: "description", content: "Contact information, institutional addresses and external profiles for Prof. Dr. Rainer Waser." },
      { property: "og:title", content: "Contact — Rainer Waser" },
      { property: "og:description", content: "Get in touch." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <section className="mx-auto max-w-4xl px-6 py-20">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Contact</p>
          <h1 className="mt-2 font-display text-4xl md:text-5xl">Get in touch</h1>
          <p className="mt-6 text-muted-foreground leading-relaxed max-w-2xl">
            For research collaborations, invited lectures, doctoral applications and press
            inquiries, please reach out via the institutional addresses below. Media and
            biographical questions are often best answered by the{" "}
            <a href={WIKIPEDIA_URL} target="_blank" rel="noreferrer" className="text-primary link-underline">Wikipedia article</a>{" "}
            or the{" "}
            <a href={SCHOLAR_URL} target="_blank" rel="noreferrer" className="text-primary link-underline">Google Scholar page</a>.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal delay={100}>
            <div className="glass rounded-xl p-6 hover:-translate-y-1 hover:border-primary/40 transition-all">
              <h2 className="font-display text-lg">RWTH Aachen University</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Institut für Werkstoffe der Elektrotechnik II (IWE II)<br />
                Sommerfeldstraße 24<br />
                52074 Aachen, Germany
              </p>
              <a href="https://www.iwe.rwth-aachen.de/" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-primary link-underline">
                Visit institute website ↗
              </a>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div className="glass rounded-xl p-6 hover:-translate-y-1 hover:border-primary/40 transition-all">
              <h2 className="font-display text-lg">Forschungszentrum Jülich</h2>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                Peter Grünberg Institute (PGI-7)<br />
                Wilhelm-Johnen-Straße<br />
                52428 Jülich, Germany
              </p>
              <a href="https://www.fz-juelich.de/en/pgi/pgi-7" target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-primary link-underline">
                Visit PGI-7 ↗
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="mt-8 glass rounded-xl p-6 animate-glow">
            <p className="text-sm text-muted-foreground">Email inquiries</p>
            <a href="mailto:waser@iwe.rwth-aachen.de" className="mt-1 block font-mono text-primary hover:underline text-lg">
              waser@iwe.rwth-aachen.de
            </a>
          </div>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href={SCHOLAR_URL} target="_blank" rel="noreferrer" className="glass rounded-xl p-5 hover:-translate-y-1 hover:border-primary/40 transition-all block">
              <div className="font-display text-lg">Google Scholar ↗</div>
              <p className="mt-1 text-sm text-muted-foreground">Complete, up-to-date list of publications with citation counts.</p>
            </a>
            <a href={WIKIPEDIA_URL} target="_blank" rel="noreferrer" className="glass rounded-xl p-5 hover:-translate-y-1 hover:border-primary/40 transition-all block">
              <div className="font-display text-lg">Wikipedia ↗</div>
              <p className="mt-1 text-sm text-muted-foreground">Biographical overview, awards and career summary.</p>
            </a>
          </div>
        </Reveal>
      </section>
      <SiteFooter />
    </div>
  );
}
