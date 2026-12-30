import type { State, Store } from './data';

// Yours. Start from the hypothesis in brief.md, not from Version A.
// Record a tap with track('code_reveal', 'b', code) and a copy with track('code_copy', 'b', code).
export function VersionB({ store, state }: { store: Store; state: State }) {
  return (
    <main className="b">
      <h1>{store.name}</h1>
      <p>Version B, state: {state}. Build me.</p>
    </main>
  );
}
