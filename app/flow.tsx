import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Mark } from "./mark";

export type Stage = { name: string; detail: string };

/** The site's one recurring motif: stages on a track, with packets of work moving through them.
 *  Pure CSS: no script, and under reduced motion the packets are hidden and the stages stay. */
export function Flow({
  stages, head, foot, wide = false, className = "", label,
}: {
  stages: Stage[]; head?: ReactNode; foot?: ReactNode; wide?: boolean; className?: string; label: string;
}) {
  const n = stages.length;
  return (
    <figure className={`flow ${wide ? "flow-wide" : ""} ${className}`} style={{ "--n": n } as CSSProperties} aria-label={label}>
      {head && <figcaption className="flow-head">{head}</figcaption>}
      <div className="flow-body">
        <div className="flow-track" aria-hidden="true">
          <span className="flow-packet" />
          <span className="flow-packet" style={{ "--d": "calc(var(--dur-flow) / -3)", "--c": "var(--color-accent-light)" } as CSSProperties} />
          <span className="flow-packet" style={{ "--d": "calc(var(--dur-flow) / -1.5)", "--c": "var(--color-accent-deep)" } as CSSProperties} />
        </div>
        <ol className="flow-stages">
          {stages.map((s, i) => (
            <li key={s.name} className="flow-stage" style={{ "--i": i } as CSSProperties}>
              <span className="flow-node" aria-hidden="true">{i + 1}</span>
              <div>
                <b>{s.name}</b>
                <span>{s.detail}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {foot && <div className="flow-foot">{foot}</div>}
    </figure>
  );
}

export type FundLensStats = {
  emailsLoaded: number; priceRows: number; funds: number;
  firstStatement: string | null; lastStatement: string | null;
};

/** Live figures from FundLens's public stats endpoint. The page still renders if it is unreachable. */
export async function fundLensStats(): Promise<FundLensStats | null> {
  try {
    const res = await fetch(`${LINKS.fundlens}/api/stats`, { next: { revalidate: 3600 } });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export const fmtCount = (n: number) => new Intl.NumberFormat("en").format(n);
export const fmtDay = (d: string | Date | null) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : null;

export function Nav() {
  return (
    <header className="nav">
      <div className="container">
        <Link href="/" className="wordmark"><Mark className="mark mark-nav" />Rayyan Zia</Link>
        <nav className="nav-links" aria-label="Sections">
          <Link href="/#experience">Experience</Link>
          <Link href="/#work">Work</Link>
          <Link href="/#skills" className="hide-s">Skills</Link>
          <Link href="/#contact" className="hide-s">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

/** The fund tracker's name and address live here only. It is being renamed from FundLens to InvestOptics. */
export const PROJECT_NAME = "FundLens";

export const LINKS = {
  email: "mailto:rayyanzia2944@gmail.com",
  linkedin: "https://www.linkedin.com/in/rayyanzia",
  github: "https://github.com/RndmRyan",
  repo: "https://github.com/RndmRyan/Mutual-Funds-Tracker",
  fundlens: "https://fundlens-pk.vercel.app",
  vcard: "/rayyan-zia.vcf",
};

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span className="footer-id"><Mark className="mark mark-footer" />Rayyan M. Zia, Islamabad</span>
        <span>
          <a href={LINKS.email}>Email</a>
          <a href={LINKS.linkedin}>LinkedIn</a>
          <a href={LINKS.github}>GitHub</a>
        </span>
      </div>
    </footer>
  );
}
