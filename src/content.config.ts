import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const hex = z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
const fixtures = defineCollection({
  loader: file('src/content/fixtures.yaml'),
  schema: z.object({
    date: z.coerce.date(), kickoff: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).optional(),
    opponent: z.string(), initials: z.string().max(3), colours: z.tuple([hex, hex]),
    venue: z.enum(['H', 'A']), competition: z.string().default('League'),
    status: z.enum(['scheduled', 'played', 'postponed']).default('scheduled'),
    us: z.number().int().nonnegative().optional(), them: z.number().int().nonnegative().optional(),
  }).refine((f) => f.status !== 'played' || (f.us != null && f.them != null), { message: 'played fixtures need both us and them scores' }),
});
const table = defineCollection({
  loader: file('src/content/table.yaml'),
  schema: z.object({ team: z.string(), p: z.number(), w: z.number(), d: z.number(), l: z.number(), gd: z.number(), pts: z.number(), us: z.boolean().default(false) }),
});
export const collections = { fixtures, table };
