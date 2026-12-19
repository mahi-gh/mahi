export interface CertificateItem {
  id: string;
  title: string;
  provider: string;
  thumbLabel: string;
  category: 'CodeChef' | 'MongoDB' | 'Saylor' | 'NPTEL' | 'Others' | string;
  date: string; // ISO YYYY-MM-DD
  displayDate: string;
  certId: string | null;
  note?: string;
  file: string;
  type: 'pdf' | 'image';
}

/**
 * Distributes certificates so matching completion dates are spaced as far apart
 * as mathematically possible (greedy max-count-first scheduling with cooldown).
 *
 * Guarantees:
 * - Preserves every certificate without duplication or deletion.
 * - Never alters original completion dates.
 * - Never places two certificates with the same date consecutively whenever an
 *   alternative ordering exists.
 */
export function distributeCertificatesByDate<T extends { date: string; title: string }>(
  items: T[]
): T[] {
  if (items.length <= 1) return [...items];

  // Group items by date key (fallback to 'unknown' if empty)
  const buckets = new Map<string, T[]>();
  for (const item of items) {
    const key = item.date || 'unknown';
    const group = buckets.get(key);
    if (group) {
      group.push(item);
    } else {
      buckets.set(key, [item]);
    }
  }

  // Deterministic order inside each bucket (alphabetical by title)
  for (const [, group] of buckets) {
    group.sort((a, b) => a.title.localeCompare(b.title));
  }

  const result: T[] = [];
  let lastDate: string | null = null;

  // At each step, pick the date bucket with the MOST remaining items that is NOT equal to lastDate.
  // Break ties by preferring different dates earlier (so sparse dates are woven cleanly across the dense bucket).
  // Only fall back to lastDate if mathematically unavoidable (it's the only bucket left).
  while (result.length < items.length) {
    const remainingKeys = Array.from(buckets.entries()).filter(([, g]) => g.length > 0);
    if (remainingKeys.length === 0) break;

    const candidates = remainingKeys.filter(([key]) => key !== lastDate);

    let chosenKey: string;
    let chosenGroup: T[];

    if (candidates.length > 0) {
      // Check if any bucket is "critical" (dominant remaining count).
      // Sort descending by remaining count, then deterministically by date descending (newest first feel).
      candidates.sort((a, b) => {
        if (b[1].length !== a[1].length) return b[1].length - a[1].length;
        return b[0].localeCompare(a[0]);
      });
      [chosenKey, chosenGroup] = candidates[0];
    } else {
      // Mathematically unavoidable duplicate date (only one date bucket remains)
      [chosenKey, chosenGroup] = remainingKeys[0];
    }

    const nextItem = chosenGroup.shift()!;
    result.push(nextItem);
    lastDate = chosenKey;
  }

  return result;
}

/** Count how many adjacent pairs share the exact same completion date (for diagnostics/tests). */
export function countAdjacentSameDate<T extends { date: string }>(items: T[]): number {
  let count = 0;
  for (let i = 1; i < items.length; i++) {
    if (items[i].date && items[i].date === items[i - 1].date) {
      count++;
    }
  }
  return count;
}
