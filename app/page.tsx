import Link from "next/link";
import { Flow, Footer, LINKS, Nav, type Stage } from "./flow";

const HOW: Stage[] = [
  { name: "Ingest", detail: "Python, SQL, ETL, WebSocket and SSE event streams" },
  { name: "Warehouse", detail: "Snowflake, BigQuery, Databricks, PostgreSQL" },
  { name: "Analyse", detail: "Power BI, Looker, Holistics, Mixpanel" },
  { name: "Test", detail: "Product A/B tests, funnels and user behaviour" },
  { name: "Ship", detail: "AWS, Google Cloud, Cloudflare, React, Next.js" },
];

type Role = { when: string; role: string; org?: string; where: string; points: string[]; links?: string[] };

const RECORD: Role[] = [
  {
    when: "Oct 2026 to now", role: "Data Analyst", where: "Freelance, for a gaming client",
    points: [
      "Testing and analysing game levels with the level designers, and running A/B tests on them.",
      "Owning the retention, performance and level KPIs the team plans around.",
    ],
  },
  {
    when: "Jul 2025 to Oct 2026", role: "Lead Data and Tools Engineer", org: "Mindstorm Studios", where: "Lahore, onsite",
    points: [
      "Led the Data and Tools department at Pakistan's largest mobile game publisher, building OLAP warehouses on Snowflake and BigQuery that process millions of player events a day.",
      "Built full-funnel BI in Looker and Holistics: monetisation and player-behaviour dashboards adopted by product and leadership.",
      "Built internal CMS and automation tools (Retool, Slack bots, CI/CD pipelines) that cut manual reporting and support work for live operations and build creation.",
    ],
  },
  {
    when: "Jan 2024 to now", role: "Senior Web Developer", where: "Self-employed, freelance",
    points: [
      "OvalCreation.com and PointZeroStudio.com: two single-page portfolio sites, run alone from client calls and design to delivery.",
      "TechHardwareSolution.com: a multi-page WooCommerce store for a US client, built with a project manager and a web scraper, with SEO work and tailored Elementor templates.",
    ],
  },
  {
    when: "Jan 2023 to now", role: "Product Lead", org: "Evincible Solutions", where: "USA, remote, part-time",
    points: [
      "Architected and maintain a multi-tenant CRM end to end: Azure integrations, PHP automation, analytics setup and dashboards for observability, for enterprise clients in the Middle East, Pakistan, Canada and the USA.",
      "Grew from software engineering intern to product lead, running three products at once with a team of two, alongside full-time roles.",
    ],
  },
  {
    when: "Jan 2023 to Jun 2024", role: "Product Engineer", org: "Sitara Chemicals", where: "Islamabad, onsite",
    points: [
      "Led web development for Sitara Innovations, the company's digital arm, shipping enterprise web apps used across internal operations.",
      "Set product and brand direction directly with C-level executives, and owned delivery from requirements to deployment.",
    ],
    links: ["rajahs.com.pk", "farmers4u.pk", "sitarainnovations.com", "smartinnglobal.com"],
  },
];

const EDUCATION = [
  { when: "Apr 2026 to now", what: "MS Data Science and Business Analytics", where: "Asia Pacific University, Kuala Lumpur", note: "Majoring in data engineering." },
  { when: "2021 to 2025", what: "BS Computer Science", where: "FAST NUCES, Islamabad", note: "Databases, data visualisation, software engineering, generative AI." },
  {
    when: "Certificate", what: "Google Data Analytics", where: "Professional Certificate, Google", note: "View the credential on Coursera",
    href: "https://www.coursera.org/account/accomplishments/professional-cert/certificate/62ZOMBLN954B",
  },
];

const PROJECTS = [
  { name: "Semafore", site: "semafore.co", href: "https://semafore.co", what: "Multi-tenant SaaS with four-tier Postgres row-level security and 157 automated tests.", stack: "SolidJS, Supabase, PostgreSQL" },
  { name: "MenuViz", site: "menuviz.app", href: "https://menuviz.app", what: "Edge-routed AR menus in nearly a dozen restaurants, with per-scan QR analytics.", stack: "Next.js, Cloudflare Workers and KV" },
  { name: "FundLens", site: "/work/fundlens", href: "/work/fundlens", what: "A year of fund price emails turned into a tested warehouse, forecasts and an app.", stack: "Python, dbt, PostgreSQL, Next.js", internal: true },
  { name: "FlexingBuddy", site: "flexingbuddy.com", href: "https://flexingbuddy.com", what: "Live shift availability streamed to 130+ drivers across 800+ delivery shifts.", stack: "WebSockets, Server-Sent Events" },
  { name: "LondonLutonTaxi", site: "londonlutontaxi.com", href: "https://londonlutontaxi.com", what: "Geofenced live tracking for 150+ airport transfers and a multi-state Stripe flow.", stack: "WebSockets, SSE, Stripe" },
  { name: "Accoutre", site: "accoutre.io", href: "https://accoutre.io", what: "Pipeline analytics routing 2,000+ proposals and contracts from bid to QA.", stack: "Ingestion pipeline, BI dashboards" },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-copy">
              <h1>I build the systems behind the dashboard.</h1>
              <p className="lede">Data engineer and freelance analyst, focused on product A/B testing.</p>
              <div className="actions">
                <a className="btn btn-primary" href={LINKS.email}>Email me</a>
                <a className="btn btn-quiet" href={LINKS.vcard} download>Save contact</a>
              </div>
            </div>
            <Flow
              label="How I work with data, stage by stage"
              stages={HOW}
              head={<><strong>Where I work, end to end</strong><span className="reading">3+ years</span></>}
              foot={<><span>Now: freelance analyst, MS at APU.</span><Link className="link" href="/#experience">Experience</Link></>}
            />
          </div>
        </section>

        <section id="experience" className="sheet" aria-labelledby="exp-head">
          <div className="container reveal">
            <div className="section-head">
              <h2 id="exp-head">Experience</h2>
              <p>Gaming, enterprise CRM and the web, since 2023.</p>
            </div>
            <ol className="trail">
              {RECORD.map((r) => (
                <li key={r.role} className="trail-row">
                  <span className="trail-when">{r.when}</span>
                  <div>
                    <h3>{r.role}{r.org && <>, <span className="org">{r.org}</span></>}</h3>
                    <span className="where">{r.where}</span>
                    <ul className="points">
                      {r.points.map((pt) => <li key={pt}>{pt}</li>)}
                    </ul>
                    {r.links && (
                      <p className="worked-on">
                        Worked on{" "}
                        {r.links.map((l, i) => (
                          <span key={l}>
                            <a className="link" href={`https://${l}`} target="_blank" rel="noopener noreferrer">{l}</a>
                            {i < r.links!.length - 1 ? ", " : "."}
                          </span>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section reveal" aria-labelledby="edu-head">
          <div className="container">
            <div className="section-head">
              <h2 id="edu-head">Education</h2>
            </div>
            <div className="panels">
              {EDUCATION.map((e) => {
                const body = (
                  <>
                    <span className="site">{e.when}</span>
                    <h3>{e.what}</h3>
                    <p>{e.where}</p>
                    <span className="stack">{e.note}</span>
                  </>
                );
                return e.href ? (
                  <a key={e.what} className="panel" href={e.href} target="_blank" rel="noopener noreferrer">{body}</a>
                ) : (
                  <div key={e.what} className="panel">{body}</div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="work" className="section reveal" aria-labelledby="work-head">
          <div className="container">
            <div className="section-head">
              <h2 id="work-head">Things I have built</h2>
              <p>Live products, plus one data platform written up in full.</p>
            </div>
            <div className="panels">
              {PROJECTS.map((p) =>
                p.internal ? (
                  <Link key={p.name} className="panel" href={p.href}>
                    <span className="site">{p.site}</span>
                    <h3>{p.name}, a case study</h3>
                    <p>{p.what}</p>
                    <span className="stack">{p.stack}</span>
                  </Link>
                ) : (
                  <a key={p.name} className="panel" href={p.href} target="_blank" rel="noopener noreferrer">
                    <span className="site">{p.site}</span>
                    <h3>{p.name}</h3>
                    <p>{p.what}</p>
                    <span className="stack">{p.stack}</span>
                  </a>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="contact" className="section reveal">
          <div className="container">
            <div className="contact">
              <div>
                <h2>Have data that should be a decision?</h2>
                <p>Analysis, A/B tests, pipelines and warehouses. Based in Islamabad, happy to talk.</p>
              </div>
              <div className="actions">
                <a className="btn btn-primary" href={LINKS.email}>Email me</a>
                <a className="btn btn-quiet" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="btn btn-quiet" href={LINKS.vcard} download>Save contact</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
