import Link from "next/link";
import { Flow, Footer, LINKS, Nav, PROJECT_NAME, fmtCount, fmtDay, fundLensStats } from "../../flow";

export const revalidate = 3600;

const TITLE = `${PROJECT_NAME}: fund prices from inbox to warehouse`;
const LEAD = "A year of Al Meezan price emails, parsed, modelled, tested and served.";

export const metadata = {
  title: `${PROJECT_NAME} case study`,
  description: "How a year of Al Meezan price emails became a tested Postgres warehouse, a forecast and a web app.",
  openGraph: { title: TITLE, description: LEAD, type: "article" },
};

const ARCHITECTURE = [
  { name: "Inbox", detail: "Gmail over IMAP, read-only; each email kept whole" },
  { name: "Extract", detail: "Python, BeautifulSoup, pandas; strict checks" },
  { name: "Land", detail: "Neon Postgres raw layer, keyed by content hash" },
  { name: "Model", detail: "dbt: staging, SCD2 fund dimension, facts, tests" },
  { name: "Forecast", detail: "Quantile model, back-tested against no change" },
  { name: "Serve", detail: "Next.js on Vercel, sign-in optional" },
];

const CHALLENGES = [
  {
    head: "Three email layouts in one year", when: "Oct 2025, Sep 2026, Oct 2026",
    body: [
      "The parser was first built from PDF printouts, where categories are bold; the real emails put them on a purple band. Then the sheet changed twice without notice: in Sep 2026 the header lost \"Funds Category\", and in Oct 2026 dates became \"15 Jun 2009\" and sub-groups moved to grey bands.",
      "The parser rejects a sheet it cannot read instead of guessing. Each rejected email is stored whole with its reason, so the fix was: group the reasons, change the parser, replay every stored email, and check the result against saved PDF printouts.",
    ],
  },
  {
    head: "A failed run leaves a gap",
    body: [
      "Each run reads back to the last statement that loaded, not a fixed window. When a run fails, the next one fills the missing days with the parser as it is now.",
    ],
  },
  {
    head: "Funds renamed over time",
    body: [
      "A rename splits one fund's history in two. The fund dimension is a type 2 slowly changing dimension derived from the data itself, and an admin tool merges an old name into the fund it became. Merges never touch raw data and can be undone.",
    ],
  },
  {
    head: "Personal data at the source",
    body: [
      "The printouts carry a personal email address, so they never enter the repository. Visitors' portfolios stay in their own browser and are priced by the same views inside a transaction that is always rolled back.",
    ],
  },
];

const OPERATIONS = [
  ["Orchestration", "GitHub Actions on even dates at 10:00 Pakistan time, after the emails land; a button in the admin can start it on demand."],
  ["Safe re-runs", "Statements are keyed by a hash of their content, so loading the same email twice changes nothing."],
  ["Quality gate", "dbt tests run in the same job; a failed test stops bad numbers reaching the tables the site reads."],
  ["Alerts", "A Telegram message when a sheet is rejected or the data falls behind."],
  ["Honest forecast", "The model's error on unseen data is published next to a no-change baseline, whether or not it wins."],
  ["Access", "Google sign-in is optional; an admin role and a read-only guest role for showing the back office."],
];

export default async function FundLensCaseStudy() {
  const stats = await fundLensStats();
  const first = fmtDay(stats?.firstStatement ?? null);
  const latest = fmtDay(stats?.lastStatement ?? null);

  return (
    <>
      <Nav />
      <main>
        <section className="study-hero">
          <div className="container">
            <Link href="/#work" className="back link">Rayyan Zia, work</Link>
            <div className="hero-copy">
              <h1>{TITLE}</h1>
              <p className="lede">{LEAD}</p>
              <div className="actions">
                <a className="btn btn-primary" href={LINKS.fundlens}>Open {PROJECT_NAME}</a>
                <a className="btn btn-quiet" href={LINKS.repo} target="_blank" rel="noopener noreferrer">Source on GitHub</a>
              </div>
            </div>
          </div>
        </section>

        {stats && (
          <section className="reveal" aria-label="Live figures">
            <div className="container">
              <div className="facts">
                <div className="reading-cell"><span className="figure num">{fmtCount(stats.emailsLoaded)}</span><span>price emails parsed</span></div>
                <div className="reading-cell"><span className="figure num">{fmtCount(stats.priceRows)}</span><span>price rows landed</span></div>
                <div className="reading-cell"><span className="figure num">{first ?? "–"}</span><span>first statement</span></div>
                <div className="reading-cell"><span className="figure num">{latest ?? "–"}</span><span>latest statement</span></div>
              </div>
            </div>
          </section>
        )}

        <section className="section reveal" aria-labelledby="why-head">
          <div className="container">
            <div className="section-head">
              <h2 id="why-head">The only feed is an email</h2>
            </div>
            <div className="prose">
              <p>
                Al Meezan publishes its fund prices once a day, as an HTML email. There is no API and no history to
                download, and I invest in these funds, so I wanted to see what my money was doing between statements.
              </p>
              <p>
                <strong>The goal:</strong> treat that email as a production data source. Land it untouched, model it
                properly, test it on every run, and put a product on top that anyone can use without an account.
              </p>
            </div>
          </div>
        </section>

        <section className="section reveal" aria-labelledby="arch-head">
          <div className="container">
            <div className="section-head">
              <h2 id="arch-head">Architecture: ELT in six stages</h2>
              <p>Extract and load first, transform inside the warehouse.</p>
            </div>
            <Flow wide label={`${PROJECT_NAME} architecture, stage by stage`} stages={ARCHITECTURE}
              head={<><strong>One GitHub Actions job runs every stage</strong><span className="reading">ingest, dbt build, forecast, alerts</span></>} />
          </div>
        </section>

        <section className="section reveal" aria-labelledby="hard-head">
          <div className="container">
            <div className="section-head">
              <h2 id="hard-head">What went wrong, and the fix</h2>
            </div>
            <div className="rows">
              {CHALLENGES.map((c) => (
                <div key={c.head} className="row">
                  <div><h3>{c.head}</h3>{c.when && <span className="when">{c.when}</span>}</div>
                  <div>{c.body.map((b) => <p key={b.slice(0, 24)}>{b}</p>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section reveal" aria-labelledby="model-head">
          <div className="container">
            <div className="section-head">
              <h2 id="model-head">The data model</h2>
              <p>The landing table copies the sheet as printed. dbt splits it into one table of funds and one of prices.</p>
            </div>
            <div className="layers">
              <div className="layer">
                <span className="kind">Raw, never edited</span>
                <h3>Land</h3>
                <ul>
                  <li><code>raw.statements</code>one row per email, original bytes and arrival time</li>
                  <li><code>raw.nav_quotes</code>each row exactly as printed, the audit trail</li>
                </ul>
              </div>
              <div className="layer">
                <span className="kind">Staging, a view</span>
                <h3>Clean</h3>
                <ul>
                  <li><code>stg_nav_quotes</code>typed, renamed funds mapped to one key, one row per fund per date</li>
                </ul>
              </div>
              <div className="layer">
                <span className="kind">Marts, tables</span>
                <h3>Serve</h3>
                <ul>
                  <li><code>dim_fund</code>one row per fund version, with valid-from and valid-to dates</li>
                  <li><code>fct_nav</code>fund, date, NAV, buy and sell price, daily return</li>
                  <li><code>fct_nav_daily</code>the calendar filled forward, for charts</li>
                </ul>
              </div>
            </div>
            <div className="prose" style={{ marginTop: "var(--space-lg)" }}>
              <p>
                A fund&apos;s name depends on the fund, not the date, so it lives once in <code>dim_fund</code> rather than
                on every price row: normalisation, and in warehouse terms a star schema.
              </p>
            </div>
          </div>
        </section>

        <section className="section reveal" aria-labelledby="ops-head">
          <div className="container">
            <div className="section-head">
              <h2 id="ops-head">Running it without a laptop</h2>
            </div>
            <div className="rows">
              {OPERATIONS.map(([k, v]) => (
                <div key={k} className="row"><h3>{k}</h3><p>{v}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section reveal" aria-labelledby="next-head">
          <div className="container">
            <div className="section-head">
              <h2 id="next-head">Next: five years, every fund house</h2>
            </div>
            <div className="prose">
              <p>
                MUFAP publishes daily prices for every Pakistani fund house with history back to at least 2021, and its
                figures match the emails to four decimals. Backfilling from it, keyed by MUFAP&apos;s fixed fund IDs,
                brings in UBL, ABL, HBL and the rest, and makes renames a non-event.
              </p>
            </div>
            <div className="actions" style={{ marginTop: "var(--space-xl)" }}>
              <a className="btn btn-primary" href={LINKS.fundlens}>Open {PROJECT_NAME}</a>
              <Link className="btn btn-quiet" href="/#contact">Talk to me about it</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
