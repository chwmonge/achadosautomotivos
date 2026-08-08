@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

@theme {
  --color-bg: #121212;
  --color-bg-panel: #1a1a1a;
  --color-bg-card: #1e1e1c;
  --color-lime: #c6f135;
  --color-lime-dim: #a8d42c;
  --color-ink: #f5f5f0;
  --color-ink-muted: #9a9a93;
  --color-line: #2b2b28;

  --font-display: 'Bebas Neue', 'Inter', sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: var(--color-bg);
  color: var(--color-ink);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
}

::selection {
  background: var(--color-lime);
  color: #111;
}

a:focus-visible,
button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 2px solid var(--color-lime);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-track { background: var(--color-bg); }
::-webkit-scrollbar-thumb { background: var(--color-line); border-radius: 8px; }
::-webkit-scrollbar-thumb:hover { background: var(--color-lime-dim); }

.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

/* Utilitário para inputs do painel admin */
.input {
  width: 100%;
  border-radius: 0.5rem;
  background-color: var(--color-bg-card);
  padding: 0.65rem 1rem;
  font-size: 0.875rem;
  color: var(--color-ink);
  box-shadow: 0 0 0 1px var(--color-line);
}
.input:focus {
  outline: 2px solid var(--color-lime);
  outline-offset: 1px;
}
