// Fernwood Supply is made up. So are these codes.
export type Code = { id: string; code: string; deal: string; testedMinutesAgo: number | null; worked: number; tried: number };
export type State = 'ready' | 'loading' | 'empty' | 'expired' | 'error' | 'long';
export type Store = { name: string; codes: Code[] };

const codes: Code[] = [
  { id: 'a', code: 'FERN15', deal: '15% off everything', testedMinutesAgo: 12, worked: 46, tried: 50 },
  { id: 'b', code: 'SHIPMOSS', deal: 'Free shipping over $40', testedMinutesAgo: 95, worked: 31, tried: 38 },
  { id: 'c', code: 'TROWEL20', deal: '20% off hand tools', testedMinutesAgo: 2880, worked: 3, tried: 22 },
];

export function storeFor(state: State): Store {
  if (state === 'empty') return { name: 'Fernwood Supply', codes: [] };
  if (state === 'expired') return { name: 'Fernwood Supply', codes: codes.map((c) => ({ ...c, testedMinutesAgo: null, worked: 0 })) };
  if (state === 'long') return { name: 'The Greater Fernwood Garden, Tool & Houseplant Supply Company of Pasadena', codes: [{ ...codes[0], id: 'z', code: 'WELCOMEBACKGARDENERS2026', deal: '15% off everything except seeds, soil, gift cards, clearance and anything already on sale' }, ...codes] };
  return { name: 'Fernwood Supply', codes };
}
