// Keeps events on this computer, so you can read them back like a tiny analytics tool.
export type Row = { event: string; version: string; code?: string; ts: string };

export function track(event: string, version: string, code?: string) {
  const rows: Row[] = JSON.parse(localStorage.getItem('events') ?? '[]');
  rows.push({ event, version, code, ts: new Date().toISOString() });
  localStorage.setItem('events', JSON.stringify(rows));
  console.table(rows.slice(-5));
}
