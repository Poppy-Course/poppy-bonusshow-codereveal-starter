import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { storeFor, type State } from './data';
import { track } from './track';
import { VersionA } from './VersionA';
import { VersionB } from './VersionB';
import './style.css';

const STATES: State[] = ['ready', 'loading', 'empty', 'expired', 'error', 'long'];
const params = new URLSearchParams(location.search);
const version = params.get('v') === 'b' ? 'b' : 'a'; // the feature flag
const state = STATES.find((s) => s === params.get('state')) ?? 'ready';
const link = (key: string, value: string) => {
  const next = new URLSearchParams(location.search);
  next.set(key, value);
  return '?' + next;
};

function App() {
  const [gray, setGray] = useState(false);
  const [peek, setPeek] = useState<'off' | 'showing' | 'hidden'>('off');
  useEffect(() => {
    if (peek !== 'showing') return;
    const t = setTimeout(() => setPeek('hidden'), 3000);
    return () => clearTimeout(t);
  }, [peek]);
  const Page = version === 'b' ? VersionB : VersionA;
  return (
    <>
      <nav className="bench" aria-label="Workbench">
        <span>Version {['a', 'b'].map((v) => <a key={v} href={link('v', v)} aria-current={v === version || undefined}>{v.toUpperCase()}</a>)}</span>
        <span>State {STATES.map((s) => <a key={s} href={link('state', s)} aria-current={s === state || undefined}>{s}</a>)}</span>
        <span><button onClick={() => setGray(!gray)}>{gray ? 'Color' : 'Grayscale'}</button> <button onClick={() => setPeek('showing')}>3 second test</button></span>
      </nav>
      {peek === 'hidden'
        ? <div className="quiz"><h2>Time's up.</h2><p>What was this page for? What would you tap? Say it out loud.</p><button onClick={() => setPeek('off')}>Show it again</button></div>
        : <div style={{ filter: gray ? 'grayscale(1)' : 'none' }}><Page store={storeFor(state)} state={state} /></div>}
    </>
  );
}

track('page_view', version);
createRoot(document.getElementById('root')!).render(<App />);
