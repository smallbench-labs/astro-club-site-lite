// Your club and team. Everything here is demo data for the fictional Wexcombe Sunday FC.
export const club = {
  name: 'Wexcombe Sunday FC',
  short: 'Wexcombe',
  initials: 'WS',
  founded: 2009,
  team: 'Sunday XI',
  league: 'Wenbury Sunday League Division Two',
  colours: { primary: '#1F3A5F', secondary: '#E3A72F' },
  locale: 'en-GB',
  season: '2026–27',
  /** Fixed "today" for the demo. Use null on a real site so the build date is used. */
  asOf: '2026-11-24' as string | null,
  ground: 'Wexcombe Park, Pitch 4',
  training: [{ day: 'Wednesday', time: '19:30–21:00', venue: 'Wexcombe Leisure Centre 3G' }],
  email: 'wexcombesundayfc@example.org',
  demo: true,
  themeCredit: { label: 'Astro Club Site Lite by Formchime', url: 'https://themes.formchime.com/' },
};
