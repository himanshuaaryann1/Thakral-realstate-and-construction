import { useState } from 'react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Us', href: '#why' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ scrolled }: { scrolled: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : 'top'}`}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Shield Icon */}
            <div style={{
              width: 42, height: 42,
              background: 'linear-gradient(135deg, #e67e22, #f39c12)',
              borderRadius: 6,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 900, fontSize: '1.1rem', color: '#fff',
              letterSpacing: '-1px',
              flexShrink: 0
            }}>
              T
            </div>
            <div>
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 800,
                fontSize: '1rem',
                color: '#fff',
                letterSpacing: '0.04em',
                lineHeight: 1.1
              }}>
                THAKRAL
              </div>
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 500,
                fontSize: '0.6rem',
                color: 'rgba(255,255,255,0.7)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase'
              }}>
                Realestate & Construction
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                style={{
                  color: 'rgba(255,255,255,0.88)',
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: '0.78rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  padding: '4px 0',
                  borderBottom: '2px solid transparent',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = '#f39c12';
                  (e.target as HTMLElement).style.borderBottomColor = '#f39c12';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = 'rgba(255,255,255,0.88)';
                  (e.target as HTMLElement).style.borderBottomColor = 'transparent';
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+917988224583"
              style={{
                background: '#e67e22',
                color: '#fff',
                padding: '10px 20px',
                borderRadius: 4,
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700,
                fontSize: '0.78rem',
                letterSpacing: '0.05em',
                textDecoration: 'none',
                transition: 'background 0.2s',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.background = '#d35400')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.background = '#e67e22')}
            >
              📞 +91 79882 24583
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 8,
              color: '#fff',
              fontSize: '1.5rem'
            }}
            className="hamburger-btn"
            aria-label="Toggle menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{
            background: 'rgba(10,20,50,0.98)',
            padding: '16px 0 24px',
            borderTop: '1px solid rgba(255,255,255,0.1)'
          }}>
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollTo(e, link.href)}
                style={{
                  display: 'block',
                  color: '#fff',
                  padding: '12px 24px',
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.05)'
                }}
              >
                {link.label}
              </a>
            ))}
            <div style={{ padding: '16px 24px 0' }}>
              <a
                href="tel:+917988224583"
                style={{
                  display: 'block',
                  background: '#e67e22',
                  color: '#fff',
                  padding: '12px 20px',
                  borderRadius: 4,
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  textAlign: 'center'
                }}
              >
                📞 +91 79882 24583
              </a>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
