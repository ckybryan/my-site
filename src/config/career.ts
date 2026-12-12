// Career clocks. Every "years of experience" figure on the site reads from here, so the number
// rolls over on its own instead of waiting for someone to notice a stale hardcoded 8.

export const CAREER_START = { year: 2017, month: 11 } as const; // first day at GoBolt, as a frontend intern

/**
 * Whole years completed in the industry.
 *
 * Joined November 2017, so December 2026 reads 9 years and 1 month, which this reports as 9. The
 * in-progress year is not counted: saying 10 in the tenth year overstates the record, and the figure
 * has to survive being read against the dates on the roadmap. Rolls to 10 in November 2027.
 */
export function careerYears(now: Date = new Date()): number {
  const months =
    (now.getFullYear() - CAREER_START.year) * 12 + (now.getMonth() + 1 - CAREER_START.month);
  return Math.max(0, Math.floor(months / 12));
}
