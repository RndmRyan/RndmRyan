<!-- InvestOptics links: change these two lines when the new domain is live. -->
[investoptics]: https://fundlens-pk.vercel.app
[investoptics-repo]: https://github.com/RndmRyan/Mutual-Funds-Tracker

# Rayyan M. Zia

**I build the systems behind the dashboard.** Data engineer and freelance data analyst, focused on product A/B testing.
Based in Islamabad.

[Portfolio](https://rayyanzia.vercel.app) · [LinkedIn](https://www.linkedin.com/in/rayyanzia) · [Email](mailto:rayyanzia2944@gmail.com)

## Featured project: InvestOptics

**[InvestOptics][investoptics]**, a mutual fund tracker for Pakistan. A year of Al Meezan daily price emails, turned into a tested Postgres warehouse, a forecast and a web app.

- **Ingest:** Gmail over IMAP, read-only. Python and BeautifulSoup parse each email and reject any sheet they cannot read, instead of guessing.
- **Model:** dbt on Neon Postgres: raw, staging and marts, a type 2 slowly changing fund dimension, and tests on every run.
- **Forecast:** a quantile model, back-tested against a no-change baseline, with its error published whether or not it wins.
- **Serve:** Next.js on Vercel. Sign-in is optional, and visitors' portfolios stay in their own browser.
- **Run:** one GitHub Actions job runs ingest, dbt build, forecast and Telegram alerts.

[Open the app][investoptics] · [Source][investoptics-repo] · [Case study](https://rayyanzia.vercel.app/work/fundlens)

## Now

- **Data Analyst**, freelance for a gaming client (Oct 2026 to now). Testing and analysing game levels with the level designers, running A/B tests on them, and owning the retention, performance and level KPIs.
- **MS Data Science and Business Analytics**, Asia Pacific University, Kuala Lumpur (Apr 2026 to now), majoring in data engineering.
- **Product Lead**, Evincible Solutions (USA, remote, part-time, Jan 2023 to now). A multi-tenant CRM for enterprise clients, end to end.
- **Senior Web Developer**, freelance (Jan 2024 to now).

## Experience

| When | Role | What |
| --- | --- | --- |
| Jul 2025 to Oct 2026 | Lead Data and Tools Engineer, Mindstorm Studios | Led the Data and Tools department at Pakistan's largest mobile game publisher. OLAP warehouses on Snowflake and BigQuery for millions of player events a day; full-funnel BI in Looker and Holistics; internal tools on Retool, Slack bots and CI/CD. |
| Jan 2023 to now | Product Lead, Evincible Solutions | Architected and maintain a multi-tenant CRM: Azure integrations, PHP automation, analytics and observability dashboards. Grew from intern to product lead, running three products with a team of two. |
| Jan 2023 to Jun 2024 | Product Engineer, Sitara Chemicals | Led web development for Sitara Innovations, shipping enterprise web apps used across internal operations, with direction set with C-level executives. |
| Jan 2024 to now | Senior Web Developer, freelance | Portfolio sites and a WooCommerce store, from client calls and design to delivery. |

## Skills and tools

- **Languages and modelling:** Python, SQL, pandas, dbt
- **Warehouses and databases:** Snowflake, BigQuery, Databricks, PostgreSQL, Supabase
- **BI and product analytics:** Power BI, Looker, Holistics, Mixpanel, A/B testing, funnels
- **Cloud and delivery:** AWS, Google Cloud, Cloudflare, Vercel, GitHub Actions
- **Apps and internal tools:** React, Next.js, Retool

## Other things I have built

- [Semafore](https://semafore.co): multi-tenant SaaS with four-tier Postgres row-level security and 157 automated tests.
- [MenuViz](https://menuviz.app): edge-routed AR menus in nearly a dozen restaurants, with per-scan QR analytics.
- [FlexingBuddy](https://flexingbuddy.com): live shift availability streamed to 130+ drivers across 800+ delivery shifts.
- [LondonLutonTaxi](https://londonlutontaxi.com): geofenced live tracking for 150+ airport transfers and a multi-state Stripe flow.
- [Accoutre](https://accoutre.io): pipeline analytics routing 2,000+ proposals and contracts from bid to QA.

## Education and certification

- **MS Data Science and Business Analytics**, Asia Pacific University, Kuala Lumpur, 2026 to now
- **BS Computer Science**, FAST NUCES, Islamabad, 2021 to 2025
- **Google Data Analytics Professional Certificate**, Google, on Coursera ([credential](https://www.coursera.org/account/accomplishments/professional-cert/certificate/62ZOMBLN954B))

---

More at **[rayyanzia.vercel.app](https://rayyanzia.vercel.app)**.
