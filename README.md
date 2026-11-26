**[Full version US$39](https://themes.formchime.com/themes/club-site/)**

![Astro Club Site Lite home page](shots/home.png)

# Astro Club Site Lite

A free, MIT-licensed Astro theme for one amateur team — a Sunday side, a five-a-side team, a veterans' XI: the next match with both crests, the season's fixtures and results, the league table copied from your league's website, training times, a short “about” and how to join. Set like the pocket fixture card a club prints each season — your two club colours as a stripe, ruled tables, Sofia Sans Extra Condensed for names and scores, Atkinson Hyperlegible Next for text. Static, no JavaScript, Lighthouse 100 on the demo (mobile, local preview).

> **Demo content.** *Corrandale Sunday FC*, the Wenbury Sunday League, every opponent, the ground, the postcode and every result are fictional; the names were checked against real clubs and places. The contact address uses `example.org`. Replace it all before you publish.

## Install
```bash
nvm use        # Node 22
npm install
npm run dev    # http://localhost:4321
npm test       # colour-contrast helpers (node --test)
npm run build  # ./dist
```

## Make it your team
1. **`src/club.config.ts`** — club name, short name, initials (on the crest), founded, team name, league, two colours (`primary` for the stripe, panel and links; `secondary` for accents), season, ground, address, map link, training, about text, join text, email, `asOf` (`null` on a real site so the build date is used), `demo: false`.
2. **`src/content/fixtures.yaml`** — one line per match:
   ```yaml
   - { id: f08, date: 2026-11-29, kickoff: "10:30", opponent: Sedgewold, initials: SW, colours: ["#B3202C", "#FFFFFF"], venue: A }
   - { id: f07, date: 2026-11-22, kickoff: "10:30", opponent: Saxon Green, initials: SG, colours: ["#3C5A2A", "#F5F6F2"], venue: H, status: played, us: 2, them: 2 }
   ```
   `venue` is `H` or `A`; `status` is `scheduled` (default), `played` (needs `us` and `them`) or `postponed`. The opponent's crest is drawn from its initials and colours.
3. **`src/content/table.yaml`** — copy the table from your league's website after each round, mark your row with `us: true`, and set `tableAsOf` (and `tableUrl`) in the config. Lite does not calculate the table.
4. Set `site` in `astro.config.mjs`.

The page carries schema.org `SportsTeam` markup (league, ground, email). That is correct markup, not a promise of a Google rich result. No cookies, no analytics, no third-party requests; fonts are served from your site.

## Lite and the full theme
| | Lite (this repo, MIT) | Club Site (paid, US$39) |
|---|---|---|
| Teams | One team, one page | Every team in the club — first team, women, veterans, junior age groups — each with its own page |
| Fixtures | YAML | YAML **or CSV** from a spreadsheet; six statuses (postponed, abandoned, walkover, void …); a page per match with report |
| Checks | Schema only | The build stops on a misspelled team, a missing score, an impossible date, the same team twice on one day — with file, line and field |
| League table | Copied by hand | Calculated from results (points rules, deductions, promotion/relegation lines) or a snapshot with the official link |
| Calendars | — | `.ics` per team, whole club and match, with time zones that survive the clock changes |
| Print | — | A4 season card and four pocket cards per sheet for every team |
| This weekend | — | Every team's matches on one board, pitch-inspection notice that expires itself |
| Join | Email link | Age-group calculator, fees table, payment link out |
| Club pages | About | Committee, honours board, documents, safeguarding, volunteer roles, sponsors by tier, ground with plan, news and RSS, contact, privacy, credits |
| Crests | Shield | Shield, roundel, quartered, plus kit swatches (stripes, hoops, halves, sash …) |
| Children's privacy | — | Junior teams never show names (enforced at build), roles not names for coaches |
| Structured data | `SportsTeam` | `SportsOrganization`, `SportsTeam`, `SportsEvent`, `NewsArticle` |
| Editing | Files | Files, or in the browser with the included Pages CMS config |

The full theme: https://themes.formchime.com/

## Deploy
`npm run build` → `dist` (Node 22). Cloudflare Pages (preset Astro, `NODE_VERSION=22`; `public/_headers` sets security headers), Netlify, Vercel, GitHub Pages or any static host. The next match and the fixture split depend on today's date, so rebuild after each match (or weekly with a deploy hook).

## License
MIT — see `LICENSE`. Theme by Formchime / Smallbench Labs. Fonts under the SIL Open Font License.
