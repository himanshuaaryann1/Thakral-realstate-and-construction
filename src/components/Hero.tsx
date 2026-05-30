import { useEffect, useRef, useState } from 'react';

const HERO_IMAGES = [
  'https://images.pexels.com/photos/32826199/pexels-photo-32826199.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  'https://images.pexels.com/photos/37687676/pexels-photo-37687676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  'https://images.pexels.com/photos/9372231/pexels-photo-9372231.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
  'https://images.pexels.com/photos/5505131/pexels-photo-5505131.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600',
];

const stats = [
  { value: '500+', label: 'Projects Completed' },
  { value: '35+', label: 'Years Experience' },
  { value: '1000+', label: 'Happy Clients' },
  { value: '50+', label: 'Expert Team' },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      {/* Slideshow BG */}
      {HERO_IMAGES.map((img, i) => (
        <div
          key={img}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: i === current ? 1 : 0,
            transition: 'opacity 1.5s ease',
            zIndex: 0,
          }}
        />
      ))}

      {/* Overlay */}
      <div className="hero-overlay" style={{ zIndex: 1 }} />

      {/* Diagonal accent */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 2,
        height: 80,
        background: 'linear-gradient(to bottom right, transparent 49.5%, #fff 50%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 3,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 24px',
        maxWidth: 1280,
        margin: '0 auto',
        paddingTop: 80,
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(230,126,34,0.9)', color: '#fff',
          padding: '6px 16px', borderRadius: 3,
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 700, fontSize: '0.68rem',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          marginBottom: 20, width: 'fit-content'
        }}>
          🏗️ Est. 1990 · Panipat, Haryana
        </div>

        {/* Main Headline */}
        <h1 style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 900,
          fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
          color: '#fff',
          lineHeight: 1.05,
          letterSpacing: '-0.01em',
          marginBottom: 16,
          maxWidth: 720,
        }}>
          BUILDING TRUST<br />
          <span style={{ color: '#f39c12' }}>SINCE 1990</span>
        </h1>

        {/* Subheadline */}
        <p style={{
          color: 'rgba(255,255,255,0.85)',
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          fontFamily: 'Open Sans, sans-serif',
          fontWeight: 400,
          maxWidth: 580,
          lineHeight: 1.6,
          marginBottom: 36,
        }}>
          Professional Construction &amp; Real Estate Solutions Across Haryana — From Foundation to Finish, We Build Your Dreams.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 60 }}>
          <button
            onClick={() => scrollToSection('#contact')}
            style={{
              background: '#e67e22', color: '#fff',
              border: 'none', padding: '16px 36px',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700, fontSize: '0.88rem',
              letterSpacing: '0.06em', textTransform: 'uppercase',
              borderRadius: 4, cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#d35400')}
            onMouseLeave={e => (e.currentTarget.style.background = '#e67e22')}
          >
            Get Free Estimate
          </button>
          <button
            onClick={() => scrollToSection('#projects')}
            style={{
              background: 'transparent', color: '#fff',
              border: '2px solid rgba(255,255,255,0.5)',
              padding: '16px 36px',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700, fontSize: '0.88rem',
              letterSpacing: '0.06em', textTransform: 'uppercase',
              borderRadius: 4, cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
              e.currentTarget.style.borderColor = '#fff';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)';
            }}
          >
            View Our Projects
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: 12, maxWidth: 600,
        }}>
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 900,
                fontSize: '1.9rem',
                color: '#f39c12',
                lineHeight: 1,
              }}>
                {s.value}
              </div>
              <div style={{
                color: 'rgba(255,255,255,0.75)',
                fontSize: '0.72rem',
                marginTop: 4,
                fontWeight: 600,
                letterSpacing: '0.03em',
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide dots */}
      <div style={{
        position: 'absolute', bottom: 110, right: 40, zIndex: 4,
        display: 'flex', gap: 8,
      }}>
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: i === current ? 28 : 8,
              height: 8,
              borderRadius: 4,
              background: i === current ? '#f39c12' : 'rgba(255,255,255,0.4)',
              border: 'none', cursor: 'pointer',
              transition: 'all 0.3s',
              padding: 0,
            }}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 90, left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 4,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
      }}>
        <span style={{
          color: 'rgba(255,255,255,0.5)', fontSize: '0.65rem',
          letterSpacing: '0.15em', textTransform: 'uppercase',
          fontFamily: 'Montserrat, sans-serif',
        }}>Scroll</span>
        <div style={{
          width: 2, height: 30,
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)',
          animation: 'scrollPulse 1.5s ease infinite',
        }} />
        <style>{`
          @keyframes scrollPulse {
            0%, 100% { opacity: 0.3; transform: scaleY(0.8); }
            50% { opacity: 1; transform: scaleY(1); }
          }
        `}</style>
      </div>
    </section>
  );
}
