'use client';

import { useCurrent } from '@/components/current';

export default function Header() {
  const current = useCurrent();
  return (
<>
<a className="skip" href="#main">Skip to content</a>
  <header className="site-header">
    <div className="wrap header__inner">
      <a className="logo" href="/" aria-label="Sublevel Audio, home">
        <svg className="logo__mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" /><path d="M12 1.5a10.5 10.5 0 0 1 0 21 6 10.5 0 0 0 0-21z" /></svg>{' '}
        <span>sublevel</span>
      </a>{' '}
      <button className="menu-btn" type="button" aria-controls="nav" aria-expanded="false"><span className="sr-only">Menu</span><span className="menu-btn__bars" aria-hidden="true"></span></button>
      <nav className="nav" id="nav" aria-label="Main">
        <ul>
          <li><a href="/" {...current("/")}>Sounds</a></li>
          <li><a href="/#tools">DJ tools</a></li>
          <li><a href="/pricing/" {...current("/pricing/")}>Pricing</a></li>
          <li><a href="/about/" {...current("/about/")}>About</a></li>
          <li><a href="/blog/" {...current("/blog/")}>Blog</a></li>
          <li><a href="/contact/" {...current("/contact/")}>Contact</a></li>
          <li className="nav__cta"><a href="/pricing/" {...current("/pricing/")}>Start with 100 free credits</a></li>
        </ul>
      </nav>
      <a className="btn btn--primary btn--small header__cta" href="/pricing/">Start free</a>
    </div>
  </header>
</>
  );
}
