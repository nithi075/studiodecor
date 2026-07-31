import './Footer.css';

const navItems = [
  { label: 'Studio', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const socials = ['Instagram', 'Pinterest', 'Behance', 'LinkedIn'];

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <span className="footer__logo-text">Studio</span>
              <span className="footer__logo-sub">Decor</span>
            </a>
            <p className="footer__tagline">
              An interior design studio crafting homes with quiet
              confidence and lasting warmth.
            </p>
            <div className="footer__socials">
              {socials.map((s) => (
                <a key={s} href="#home" className="footer__social">{s}</a>
              ))}
            </div>
          </div>

          <nav className="footer__nav">
            <span className="footer__col-label">Explore</span>
            <ul className="footer__links">
              {navItems.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__contact">
            <span className="footer__col-label">Studio</span>
            <p>14 Heritage Lane<br />Colaba, Mumbai 400005</p>
            <p className="footer__email">studio@maison-interiors.in</p>
            <p>+91 98200 14563</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Maison Interiors. All rights reserved.</p>
          <div className="footer__legal">
            <a href="#home">Privacy</a>
            <a href="#home">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
