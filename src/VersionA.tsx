import { useState } from 'react';
import type { State, Store } from './data';
import { track } from './track';

// The page as it is today. Tear it down, but don't change it. It's your comparison.
export function VersionA({ store, state }: { store: Store; state: State }) {
  const [shown, setShown] = useState<string | null>(null);
  if (state === 'loading') return <main className="a"><p>Loading...</p></main>;
  if (state === 'error') return <main className="a"><p>Error 500</p></main>;
  return (
    <main className="a">
      <p className="ad">SIGN UP FOR OUR NEWSLETTER AND NEVER MISS A DEAL AGAIN</p>
      <h1>{store.name} Coupons, Promo Codes, Discounts and Deals</h1>
      <p>Welcome to our {store.name} page! We have all the best {store.name} coupons. Save big today with {store.name} promo codes and more.</p>
      <p>{store.codes.length} offers available</p>
      {store.codes.map((c) => (
        <div className="row" key={c.id}>
          <div><b>{c.deal}</b><br /><small>Verified. Terms apply. {c.worked}/{c.tried}</small></div>
          <button onClick={() => { setShown(c.id); track('code_reveal', 'a', c.code); }}>{shown === c.id ? c.code : 'Get Deal'}</button>
        </div>
      ))}
    </main>
  );
}
