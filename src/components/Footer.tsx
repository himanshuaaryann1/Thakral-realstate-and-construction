const footerLinks = {
  'Services': [
    'Residential Construction',
    'Commercial Construction',
    'Property Development',
    'Renovation & Remodelling',
    'Civil & Structural Work',
    'Project Management',
  ],
  'Areas We Serve': [
    'Panipat',
    'Karnal',
    'Kurukshetra',
    'Ambala',
    'Rohtak',
    'Sonipat',
    'Delhi NCR',
  ],
  'Company': [
    'About Us',
    'Our Projects',
    'Why Choose Us',
    'Testimonials',
    'Contact Us',
  ],
};

export default function Footer() {
  return (
    <footer style={{ background: '#060e22', color: '#fff' }}>
      {/* Top strip */}
      <div style={{
        background: '#1a3c6e',
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
        flexWrap: 'wrap',
        textAlign: 'center',
      }}>
        <span style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 700, fontSize: '0.95rem',
          color: 'rgba(255,255,255,0.85)',
        }}>
          Building Haryana Since 1990 — Get a Free Estimate Today
        </span>
        <a
          href="tel:+917988224583"
          style={{
            background: '#e67e22', color: '#fff',
            padding: '10px 24px', borderRadius: 4,
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 700, fontSize: '0.9rem',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          📞 +91 79882 24583
        </a>
      </div>

      {/* Main footer */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '64px 24px 40px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 48, marginBottom: 48,
        }}>
          {/* Brand */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{
                width: 46, height: 46,
                background: 'linear-gradient(135deg, #e67e22, #f39c12)',
                borderRadius: 6,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 900, fontSize: '1.2rem', color: '#fff',
              }}>T</div>
              <div>
                <div style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 800, fontSize: '1rem', color: '#fff',
                  letterSpacing: '0.06em',
                }}>THAKRAL</div>
                <div style={{
                  fontSize: '0.62rem', color: 'rgba(255,255,255,0.5)',
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                }}>Realestate & Construction</div>
              </div>
            </div>
            <p style={{
              color: 'rgba(255,255,255,0.5)',
              fontSize: '0.85rem', lineHeight: 1.75,
              marginBottom: 20,
            }}>
              Building trust and quality structures across Haryana since 1990. From foundations to finishes — we build your vision.
            </p>
            {/* Certifications / badges */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Est. 1990', 'ISO Standards', '500+ Projects', 'Haryana Reg.'].map((badge) => (
                <span key={badge} style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 3, padding: '4px 10px',
                  fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)',
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600, letterSpacing: '0.05em',
                }}>
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700, fontSize: '0.8rem',
                color: '#f39c12', letterSpacing: '0.15em',
                textTransform: 'uppercase', marginBottom: 18,
              }}>
                {section}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        color: 'rgba(255,255,255,0.5)',
                        fontSize: '0.85rem',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                        display: 'flex', alignItems: 'center', gap: 6,
                      }}
                      onMouseEnter={e => ((e.target as HTMLElement).style.color = '#fff')}
                      onMouseLeave={e => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.5)')}
                    >
                      <span style={{ color: '#1a3c6e', fontSize: '0.6rem' }}>▶</span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact quick */}
          <div>
            <h4 style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700, fontSize: '0.8rem',
              color: '#f39c12', letterSpacing: '0.15em',
              textTransform: 'uppercase', marginBottom: 18,
            }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ flexShrink: 0 }}>📍</span>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                  Panipat, Haryana – 132103
                </span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span>📞</span>
                <a href="tel:+917988224583" style={{
                  color: '#f39c12', fontSize: '0.9rem',
                  fontWeight: 600, textDecoration: 'none',
                }}>+91 79882 24583</a>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span>🕐</span>
                <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem' }}>
                  Mon–Sat: 9AM–7PM
                </span>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/917988224583?text=Hello%20Thakral%20Construction%2C%20I%20am%20interested%20in%20your%20construction%20services."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: '#25D366',
                color: '#fff', padding: '12px 18px',
                borderRadius: 6, textDecoration: 'none',
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700, fontSize: '0.85rem',
                marginTop: 20, transition: 'background 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#128C7E')}
              onMouseLeave={e => (e.currentTarget.style.background = '#25D366')}
            >
              <span style={{ fontSize: '1.2rem' }}>💬</span>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 24 }} />

        {/* Bottom */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 12,
        }}>
          <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} Thakral Realestate & Construction, Panipat. All rights reserved.
          </div>
          <div style={{
            color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem',
            display: 'flex', gap: 16,
          }}>
            <span>Privacy Policy</span>
            <span>|</span>
            <span>Terms of Service</span>
            <span>|</span>
            <span>Sitemap</span>
          </div>
        </div>

        {/* Built with pride */}
        <div style={{
          marginTop: 16,
          color: 'rgba(255,255,255,0.18)',
          fontSize: '0.72rem',
          textAlign: 'center',
          fontStyle: 'italic',
        }}>
          "Every brick tells a story of trust — Thakral Realestate & Construction, Panipat, Haryana"
        </div>
      </div>
    </footer>
  );
}
