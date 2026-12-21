import {
  siCloudflare, siDatabricks, siGithubactions, siGooglebigquery, siGooglecloud, siLooker, siMixpanel,
  siNextdotjs, siPandas, siPostgresql, siPython, siReact, siRetool, siSnowflake, siSupabase, siVercel,
} from "simple-icons";

/** Skills and tools. Logos are Simple Icons (CC0), drawn inline in one ink colour.
 *  Brands Simple Icons does not carry (their owners asked it not to) get a lettered tile instead. */

type Tool = { name: string; path?: string; letters?: string };
const icon = (i: { title: string; path: string }, name = i.title): Tool => ({ name, path: i.path });

const GROUPS: { head: string; tools: Tool[] }[] = [
  { head: "Languages and modelling", tools: [icon(siPython), { name: "SQL", letters: "SQL" }, icon(siPandas), { name: "dbt", letters: "dbt" }] },
  { head: "Warehouses and databases", tools: [icon(siSnowflake), icon(siGooglebigquery, "BigQuery"), icon(siDatabricks), icon(siPostgresql), icon(siSupabase)] },
  { head: "BI and product analytics", tools: [{ name: "Power BI", letters: "BI" }, icon(siLooker), { name: "Holistics", letters: "H" }, icon(siMixpanel)] },
  { head: "Cloud and delivery", tools: [{ name: "AWS", letters: "AWS" }, icon(siGooglecloud), icon(siCloudflare), icon(siVercel), icon(siGithubactions)] },
  { head: "Apps and internal tools", tools: [icon(siReact), icon(siNextdotjs), icon(siRetool)] },
];

export function Skills() {
  return (
    <div className="skills">
      {GROUPS.map((g) => (
        <div key={g.head} className="skill-row">
          <h3>{g.head}</h3>
          <ul className="tools">
            {g.tools.map((t) => (
              <li key={t.name} className="tool">
                {t.path ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={t.path} /></svg>
                ) : (
                  <span className="tool-letters" aria-hidden="true" data-len={t.letters!.length}>{t.letters}</span>
                )}
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
