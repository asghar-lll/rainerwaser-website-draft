import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Home" },
  { to: "/research", label: "Research" },
  { to: "/publications", label: "Publications" },
  { to: "/cv", label: "CV" },
  { to: "/contact", label: "Contact" },
] as const;

export const WIKIPEDIA_URL = "https://en.wikipedia.org/wiki/Rainer_Waser";
export const SCHOLAR_URL =
  "https://scholar.google.com/citations?user=t2at5H8AAAAJ";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 glass">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-lg tracking-tight click-pop">
          R. Waser
        </Link>
        <ul className="flex flex-wrap items-center gap-1 text-sm">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                activeProps={{ className: "bg-primary/15 text-primary" }}
                className="rounded-md px-3 py-1.5 text-muted-foreground transition-all hover:text-foreground hover:-translate-y-0.5 click-pop inline-block"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="ml-2 hidden sm:block">
            <a
              href={SCHOLAR_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-accent/40 px-3 py-1.5 text-accent hover:bg-accent/10 transition click-pop"
            >
              Google Scholar ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/40 mt-24">
      <div className="mx-auto max-w-6xl px-6 py-10 grid gap-6 md:grid-cols-3 text-sm text-muted-foreground">
        <div>
          <div className="font-display text-foreground text-base">Prof. Dr. Rainer Waser</div>
          <p className="mt-2 leading-relaxed">
            Distinguished Professor Emeritus of Electronic Materials, RWTH Aachen
            University · Peter Grünberg Institute (PGI-7), Forschungszentrum Jülich.
          </p>
        </div>
        <div>
          <div className="text-foreground font-medium">External profiles</div>
          <ul className="mt-2 space-y-1.5">
            <li><a className="link-underline hover:text-foreground" href={WIKIPEDIA_URL} target="_blank" rel="noreferrer">Wikipedia — Rainer Waser</a></li>
            <li><a className="link-underline hover:text-foreground" href={SCHOLAR_URL} target="_blank" rel="noreferrer">Google Scholar profile</a></li>
            <li><a className="link-underline hover:text-foreground" href="https://www.iwe.rwth-aachen.de/" target="_blank" rel="noreferrer">Institute IWE II, RWTH Aachen</a></li>
            <li><a className="link-underline hover:text-foreground" href="https://www.fz-juelich.de/en/pgi/pgi-7" target="_blank" rel="noreferrer">PGI-7, Forschungszentrum Jülich</a></li>
          </ul>
        </div>
        <div>
          <div className="text-foreground font-medium">Site</div>
          <ul className="mt-2 space-y-1.5">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="link-underline hover:text-foreground">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border/40 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Prof. Dr. Rainer Waser · All rights reserved
      </div>
    </footer>
  );
}
