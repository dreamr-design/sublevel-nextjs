export default function Footer({ site, year }) {
  return (
<>
<footer className="site-footer">
    <div className="wrap footer__grid">
      <div className="footer__blurb">
        <a className="logo" href="/" aria-label="Sublevel Audio, home">
          <svg className="logo__mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" /><path d="M12 1.5a10.5 10.5 0 0 1 0 21 6 10.5 0 0 0 0-21z" /></svg>{' '}
          <span>sublevel</span>
        </a>
        <p>A label and collective of club producers making royalty-free sample packs and DJ tools. Recorded in Rotterdam and Montréal, after dark.</p>
      </div>
      <div className="footer__col">
        <p className="footer__head">Sounds</p>
        <a href="/#packs">New packs</a>{' '}
        <a href="/#packs">Genres</a>{' '}
        <a href="/pricing/">Single packs</a>
      </div>
      <div className="footer__col">
        <p className="footer__head">Booth</p>
        <a href="/#tools">Camelot wheel</a>{' '}
        <a href="/#tools">Key finder</a>{' '}
        <a href="/#tools">Stem splitter</a>
      </div>
      <div className="footer__col">
        <p className="footer__head">Company</p>
        <a href="/about/">About</a>{' '}
        <a href="/pricing/">Pricing</a>{' '}
        <a href="/pricing/#faq">Licence</a>{' '}
        <a href="/blog/">Blog</a>{' '}
        <a href="/contact/">Contact</a>
      </div>
    </div>
    <div className="wrap footer__base">
      <p>© {year} Sublevel Audio B.V. All sounds royalty-free.</p>
      <p className="mono">Made after dark · 51.92° N</p>
    </div>
    <p className="theme-credit">Free theme by <a href="https://dreamr-design.github.io/dreamr-web" rel="noopener">Dreamr</a>. Built with <a href="https://chatsy.ai" rel="noopener">Chatsy AI chat</a> and <a href="https://slapform.com" rel="noopener">Slapform forms</a>.</p>
  </footer>
{site.chatsy_agent_id && (<>
<script src="https://cdn.jsdelivr.net/npm/chatsy@latest/dist/chatsy.min.js" data-agent-id={site.chatsy_agent_id} data-button-background-color="#ff5a3c" data-button-text-color="#000000"></script>
</>)}{' '}
{site.slapform_form_id && (<>
<script src="https://cdn.jsdelivr.net/npm/slapform@latest/dist/slapform.min.js" defer></script>
</>)}

</>
  );
}
