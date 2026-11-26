// Your club and team. Everything here is demo data for the fictional Corrandale Sunday FC.
export const club = {
  name: 'Corrandale Sunday FC',
  short: 'Corrandale',
  initials: 'CS',
  founded: 2009,
  team: 'Sunday XI',
  league: 'Wenbury Sunday League Division Two',
  colours: { primary: '#1F3A5F', secondary: '#E3A72F' },
  locale: 'en-GB',
  season: '2026–27',
  /** Fixed "today" for the demo. Use null on a real site so the build date is used. */
  asOf: '2026-11-24' as string | null,
  ground: 'Corrandale Park, Pitch 4',
  /** Shown under "Where we play". The demo address and postcode are fictional. */
  address: ['Corrandale Park, Pitch 4', 'Park Road', 'Corrandale', 'CD4 2PR'],
  mapUrl: 'https://example.org/map/corrandale-park' as string | null,
  /** League table: copy it from the league website and set the date you copied it. */
  tableAsOf: '2026-11-22',
  tableUrl: 'https://example.org/league/sunday-div-two' as string | null,
  /** A few sentences about the team. */
  about: [
    'Corrandale Sunday FC started in 2009 when the five-a-side team from the leisure centre wanted proper eleven-a-side football. We have played in the Wenbury Sunday League ever since, mostly in Division Two.',
    'We are a friendly, mixed-ability side: most of us work Saturdays, a few of us played at a higher level years ago, and everyone gets a game. Subs are £10 a month and £5 on match days, which covers the pitch, the referee and the league.',
  ],
  /** "Play for us" block. */
  join: 'New players are welcome at any point in the season. Come to Wednesday training first; email us so we know to expect you. Over-18s only (league rules).',
  training: [{ day: 'Wednesday', time: '19:30–21:00', venue: 'Corrandale Leisure Centre 3G' }],
  email: 'corrandalesundayfc@example.org',
  demo: true,
  themeCredit: { label: 'Astro Club Site Lite by Formchime', url: 'https://themes.formchime.com/' },
};
