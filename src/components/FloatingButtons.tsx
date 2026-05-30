import { useState, useEffect } from 'react';

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div style={{
      position: 'fixed',
      bottom: 28, right: 24,
      display: 'flex', flexDirection: 'column', gap: 12,
      zIndex: 999,
    }}>
      {/* WhatsApp */}
      <a
        href="https://wa.me/917988224583?text=Hello%20Thakral%20Construction%2C%20I%20am%20interested%20in%20your%20construction%20services."
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        style={{
          width: 52, height: 52,
          background: '#25D366',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.5rem',
          boxShadow: '0 4px 20px rgba(37,211,102,0.5)',
          textDecoration: 'none',
          transition: 'transform 0.2s, box-shadow 0.2s',
          animation: 'waPulse 2s ease infinite',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.12)';
          e.currentTarget.style.boxShadow = '0 6px 28px rgba(37,211,102,0.7)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.5)';
        }}
      >
        💬
      </a>

      {/* Call */}
      <a
        href="tel:+917988224583"
        title="Call Now"
        style={{
          width: 52, height: 52,
          background: '#e67e22',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.3rem',
          boxShadow: '0 4px 20px rgba(230,126,34,0.5)',
          textDecoration: 'none',
          transition: 'transform 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.12)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
      >
        📞
      </a>

      {/* Scroll to top */}
      {showTop && (
        <button
          onClick={scrollToTop}
          title="Back to top"
          style={{
            width: 52, height: 52,
            background: '#1a3c6e',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem', color: '#fff',
            border: 'none', cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(26,60,110,0.5)',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.12)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          ↑
        </button>
      )}

      <style>{`
        @keyframes waPulse {
          0%, 100% { box-shadow: 0 4px 20px rgba(37,211,102,0.5); }
          50% { box-shadow: 0 4px 32px rgba(37,211,102,0.85); }
        }
      `}</style>
    </div>
  );
}
