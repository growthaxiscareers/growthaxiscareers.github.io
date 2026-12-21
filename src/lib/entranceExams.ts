// Entrance Exams and Admissions 2027 (11 Dec 2026, FPC-234). Data in src/data/entrance-exams-2027.json: one row per
// entrance exam or university admission cycle for Class 12 students entering in 2027. Each date carries its own
// official link. A date the organiser calls tentative, or one not yet confirmed on the organiser's page, is shown in
// the table with a "Not confirmed yet" mark and never reaches the Deadlines page (decision 48). Rows with their own
// `post` keep their dates in that post, so they are stored once.
import { z } from 'astro/zod';
import raw from '../data/entrance-exams-2027.json';
import type { KeyDate } from './content';

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const streamLabel = {
  engineering: 'Engineering',
  science: 'Science',
  law: 'Law',
  design: 'Design',
  management: 'Management',
  'liberal-arts': 'Liberal arts and multi-subject',
} as const;
export type Stream = keyof typeof streamLabel;

export const statusLabel: Record<string, string> = {
  open: 'Applications open',
  upcoming: 'Applications not open yet',
  closed: 'Applications closed',
  tba: 'Dates to be announced',
  check: 'Check the official page',
};

const row = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(3), // exam or admission cycle
  org: z.string().min(2), // who runs it
  stream: z.enum(Object.keys(streamLabel) as [Stream, ...Stream[]]),
  for: z.string().min(5).max(200), // programmes it leads to
  dates: z
    .array(
      z.object({
        date: dateString, // IST; a range is stored as its first day with the range in the label
        label: z.string().min(5).max(120),
        note: z.string().max(180).optional(),
        tentative: z.boolean().default(false), // true: organiser calls it tentative, or it is not on the organiser's page
        url: z.string().url().optional(), // the official page or notice this date was read on; defaults to the row's url
        elsewhere: z.boolean().default(false), // already on the Deadlines page through another post; shown here only
      }),
    )
    .default([]),
  not_yet: z.array(z.string().min(5).max(160)).default([]), // "Registration dates: not announced yet"
  status: z.enum(['open', 'upcoming', 'closed', 'tba', 'check']),
  how: z.string().min(5).max(220),
  summary: z.string().min(30).max(240),
  url: z.string().url(),
  post: z.string().optional(), // our own guide; its dates live there
  note: z.string().max(240).optional(),
  checked: dateString,
  sources: z.array(z.object({ label: z.string().min(3), url: z.string().url(), publisher: z.string().min(2), year: z.string() })).min(1),
});

export type EntranceRow = z.infer<typeof row>;
export const entranceRows: EntranceRow[] = z.array(row).parse(raw);

{
  const seen = new Set<string>();
  for (const r of entranceRows) {
    if (seen.has(r.id)) throw new Error(`[entrance-exams] duplicate id "${r.id}"`);
    seen.add(r.id);
    const sorted = [...r.dates].sort((a, b) => a.date.localeCompare(b.date));
    if (sorted.some((d, i) => d !== r.dates[i])) throw new Error(`[entrance-exams] "${r.id}": list dates in date order`);
  }
}

/** Confirmed dates from rows without their own post, for the post's Key dates box and the Deadlines page. */
export function entranceKeyDates(): KeyDate[] {
  const out: KeyDate[] = [];
  for (const r of entranceRows) {
    if (r.post) continue;
    for (const d of r.dates) {
      if (d.tentative || d.elsewhere) continue;
      out.push({ date: d.date, label: `${r.name}: ${d.label}`, note: d.note, url: d.url ?? r.url });
    }
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}
