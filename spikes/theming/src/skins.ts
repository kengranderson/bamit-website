// The list the dropdowns show. Adding a skin = drop a CSS file in
// public/themes/ (or public/layouts/) and add one line here.

export interface Skin {
  id: string;
  name: string;
  note: string;
}

export const themes: Skin[] = [
  { id: 'bamit-classic', name: 'BAMIT Classic', note: 'The current public.bamit.org look, copied as closely as possible (baseline).' },
  { id: 'bamit-refresh', name: 'BAMIT Refresh', note: 'Same identity, with a solid header and text that passes WCAG AA everywhere.' },
  { id: 'blackfacts', name: 'BlackFacts', note: 'The BlackFacts everyday palette: cream, ink, red, gold and green.' },
  { id: 'cardinal', name: 'Cardinal & Gray', note: 'Deep cardinal red with warm grays.' },
  { id: 'midnight', name: 'Midnight', note: 'A dark theme: the same pages with light text on near-black.' },
  { id: 'harbor', name: 'Harbor', note: 'Navy and sky blue.' },
  { id: 'forest', name: 'Forest', note: 'Deep green and gold on cream.' },
  { id: 'sunrise', name: 'Sunrise', note: 'Warm orange with a light header.' },
  { id: 'plum', name: 'Plum', note: 'Purple and gold.' },
  { id: 'slate', name: 'Slate', note: 'Black and white minimal, with grayscale photos.' },
  { id: 'sandstone', name: 'Sandstone', note: 'Terracotta and sand.' },
  { id: 'high-contrast', name: 'High Contrast', note: 'Maximum contrast and a highly legible font.' },
];

export const layouts: Skin[] = [
  { id: 'classic', name: 'Classic spacing', note: 'Measurements copied from the current site.' },
  { id: 'clean', name: 'Clean', note: 'More air, cards, a fluid type scale and a solid sticky header.' },
  { id: 'compact', name: 'Compact (tight mobile)', note: 'Small header, tight rhythm, two-up grids on phones.' },
];

export type SkinKind = 'theme' | 'layout';

/** Swap one stylesheet. This is the entire theming mechanism. */
export function applySkin(kind: SkinKind, id: string): void {
  const link = document.getElementById(`${kind}-css`);
  if (!link) return;
  // Tell listeners (the token reference page) once the new file has loaded.
  link.addEventListener('load', () => window.dispatchEvent(new Event('skinchange')), { once: true });
  link.setAttribute('href', `${kind}s/${id}.css`);
  try {
    localStorage.setItem(`bamit-${kind}`, id);
  } catch {
    /* private mode: ignore */
  }
  const url = new URL(location.href);
  url.searchParams.set(kind, id);
  history.replaceState(null, '', url);
}

export function currentSkin(kind: SkinKind): string {
  const href = document.getElementById(`${kind}-css`)?.getAttribute('href') ?? '';
  return href.replace(/^.*\//, '').replace(/\.css$/, '');
}
