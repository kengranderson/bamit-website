import { footer } from '../content/home';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__about">
          <Logo />
          <p>{footer.legal}</p>
        </div>
        <ul className="site-footer__links">
          {footer.primary.map((l) => (
            <li key={l}>
              <a href="#/">{l}</a>
            </li>
          ))}
        </ul>
        <ul className="site-footer__links">
          {footer.secondary.map((l) => (
            <li key={l}>
              <a href="#/">{l} ›</a>
            </li>
          ))}
        </ul>
      </div>
      <p className="site-footer__copyright">© BAMIT 2026, All Rights Reserved.</p>
    </footer>
  );
}
