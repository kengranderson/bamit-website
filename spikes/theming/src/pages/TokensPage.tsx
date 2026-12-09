import { useEffect, useState } from 'react';
import { contrast, over, parseRgb } from '../lib/contrast';
import { currentSkin, themes } from '../skins';

// Every color role a theme file must define, grouped the way the pages use them.
const groups: { title: string; roles: string[] }[] = [
  { title: 'Page and text', roles: ['page', 'surface', 'surface-alt', 'border', 'text', 'text-muted', 'heading', 'link', 'link-hover', 'focus'] },
  { title: 'Action', roles: ['action', 'action-hover', 'on-action'] },
  { title: 'Header (chrome)', roles: ['chrome', 'on-chrome', 'chrome-accent'] },
  { title: 'Hero', roles: ['hero-overlay', 'on-hero'] },
  { title: 'Footer (inverse)', roles: ['inverse', 'on-inverse', 'on-inverse-muted', 'inverse-border'] },
];

// The pairs that must stay readable (WCAG AA: 4.5 for text, 3 for focus rings).
const pairs: { fg: string; bg: string; min: number; use: string }[] = [
  { fg: 'text', bg: 'page', min: 4.5, use: 'Body text' },
  { fg: 'text-muted', bg: 'page', min: 4.5, use: 'Captions' },
  { fg: 'heading', bg: 'page', min: 4.5, use: 'Headings' },
  { fg: 'link', bg: 'page', min: 4.5, use: 'Links' },
  { fg: 'text', bg: 'surface', min: 4.5, use: 'Text on cards' },
  { fg: 'text', bg: 'surface-alt', min: 4.5, use: 'Text on bands' },
  { fg: 'on-action', bg: 'action', min: 4.5, use: 'Button label' },
  { fg: 'on-chrome', bg: 'chrome', min: 4.5, use: 'Header links' },
  { fg: 'on-inverse', bg: 'inverse', min: 4.5, use: 'Footer text' },
  { fg: 'on-inverse-muted', bg: 'inverse', min: 4.5, use: 'Footer links' },
  { fg: 'focus', bg: 'page', min: 3, use: 'Focus ring' },
];

function readColor(role: string): string {
  const probe = document.createElement('span');
  probe.style.color = `var(--color-${role})`;
  document.body.appendChild(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value;
}

function useSkinVersion(): number {
  const [n, setN] = useState(0);
  useEffect(() => {
    const bump = () => setN((x) => x + 1);
    window.addEventListener('skinchange', bump);
    // On first load the theme file can arrive after this page renders:
    // re-read once the variables exist.
    let frame = 0;
    let tries = 0;
    const waitForTheme = () => {
      const ready = getComputedStyle(document.documentElement).getPropertyValue('--color-page').trim() !== '';
      if (ready) bump();
      else if (tries++ < 300) frame = requestAnimationFrame(waitForTheme);
    };
    frame = requestAnimationFrame(waitForTheme);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('skinchange', bump);
    };
  }, []);
  return n;
}

export function TokensPage() {
  useSkinVersion();
  const themeId = currentSkin('theme');
  const theme = themes.find((t) => t.id === themeId);
  const page = parseRgb(readColor('page')) ?? [255, 255, 255, 1];

  return (
    <section className="section tokens">
      <div className="wide-column">
        <h1 className="label">Token reference</h1>
        <p className="statement">{theme ? theme.name : themeId}</p>
        <p>{theme?.note}</p>
        <p>
          Everything on this site is styled with the CSS variables below. A theme file sets them; the pages only read
          them. Switch the theme in the panel and watch every value change.
        </p>

        <div className="sample-row">
          <a className="button" href="#/tokens">
            Join BAMIT
          </a>
          <a className="button button--quiet" href="#/tokens">
            Donate
          </a>
          <a href="#/tokens">A text link ›</a>
        </div>

        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="token-group">{g.title}</h2>
            <ul className="swatches">
              {g.roles.map((role) => (
                <li key={role} className="swatch">
                  <span className="swatch__chip" style={{ background: `var(--color-${role})` }} />
                  <code>--color-{role}</code>
                  <span className="swatch__value">{readColor(role)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <h2 className="token-group">Contrast checks</h2>
        <table className="contrast-table">
          <thead>
            <tr>
              <th scope="col">Use</th>
              <th scope="col">Pair</th>
              <th scope="col">Ratio</th>
              <th scope="col">Needs</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((p) => {
              const bgRaw = parseRgb(readColor(p.bg));
              const fgRaw = parseRgb(readColor(p.fg));
              if (!bgRaw || !fgRaw) return null;
              const bg = over(bgRaw, page);
              const ratio = contrast(over(fgRaw, bg), bg);
              const ok = ratio >= p.min;
              return (
                <tr key={p.use}>
                  <td>{p.use}</td>
                  <td>
                    <span className="pair-sample" style={{ color: `var(--color-${p.fg})`, background: `var(--color-${p.bg})` }}>
                      Aa
                    </span>{' '}
                    <code>{p.fg}</code> on <code>{p.bg}</code>
                  </td>
                  <td>{ratio.toFixed(2)}</td>
                  <td>{p.min}</td>
                  <td>{ok ? 'Pass' : 'Fail'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
