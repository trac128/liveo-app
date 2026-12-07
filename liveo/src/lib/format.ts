/** Indian digit grouping: 1234567 -> 12,34,567 */
export function formatINR(amount: number): string {
  const negative = amount < 0;
  const rounded = Math.round(Math.abs(amount));
  const s = String(rounded);
  let out = s;
  if (s.length > 3) {
    const last3 = s.slice(-3);
    const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    out = `${rest},${last3}`;
  }
  return `${negative ? '-' : ''}₹${out}`;
}

/** 950 -> "950", 1200 -> "1.2K", 15400 -> "15.4K", 2300000 -> "2.3M" */
export function formatCount(n: number): string {
  if (n < 1000) return String(n);
  const trim = (v: number) => (Math.round(v * 10) / 10).toString();
  if (n < 1_000_000) return `${trim(n / 1000)}K`;
  return `${trim(n / 1_000_000)}M`;
}

export function formatStartsIn(minutes: number): string {
  if (minutes < 1) return 'Starting now';
  if (minutes < 60) return `In ${Math.round(minutes)} min`;
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  if (h >= 24) return `In ${Math.floor(h / 24)}d`;
  return m ? `In ${h}h ${m}m` : `In ${h}h`;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
}
