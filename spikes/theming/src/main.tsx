import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/site.css';
import { App } from './App';

// index.html may have pointed the skin links at another file just before this
// runs; tell listeners (the token reference page) when those files arrive.
for (const id of ['theme-css', 'layout-css']) {
  const link = document.getElementById(id) as HTMLLinkElement | null;
  if (link && !link.sheet) {
    link.addEventListener('load', () => window.dispatchEvent(new Event('skinchange')), { once: true });
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
