import { useState } from 'react';

export default function Home() {
  const [score, setScore] = useState(0);
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#0f172a', color: '#f8fafc', fontFamily: 'sans-serif' }}>
      <div style={{ textAlign: 'center', padding: 24, borderRadius: 16, background: '#1e293b' }}>
        <h1>Next.js Static Export Demo</h1>
        <p>output: &apos;export&apos; → out/（含 _next/static 静态资源）</p>
        <button onClick={() => setScore((s) => s + 1)} style={{ padding: '8px 18px', borderRadius: 8, border: 0, background: '#38bdf8', color: '#082f49', fontWeight: 700, cursor: 'pointer' }}>
          Score: {score}
        </button>
      </div>
    </main>
  );
}
