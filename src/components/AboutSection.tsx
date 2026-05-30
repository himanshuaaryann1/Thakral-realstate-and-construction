const highlights = [
  { icon: '🏗️', text: 'Over 500 residential & commercial projects delivered' },
  { icon: '👷', text: 'Skilled workforce of 50+ engineers and labourers' },
  { icon: '✅', text: 'ISO-standard quality materials and practices' },
  { icon: '📍', text: 'Serving Panipat, Karnal, Kurukshetra & all of Haryana' },
];

export default function AboutSection() {
  return (
    <section id="about" style={{ background: '#fff', padding: '100px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 64, alignItems: 'center',
        }}>
          {/* Image Column */}
          <div style={{ position: 'relative' }} className="fade-in">
            <img
              src="https://images.pexels.com/photos/30592257/pexels-photo-30592257.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=900"
              alt="Construction workers at building site"
              style={{
                width: '100%', height: 520,
                objectFit: 'cover', borderRadius: 8,
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              }}
            />
            {/* Floating badge */}
            <div style={{
              position: 'absolute',
              bottom: -24, right: -24,
              background: '#1a3c6e',
              color: '#fff',
              padding: '28px 32px',
              borderRadius: 8,
              boxShadow: '0 8px 30px rgba(26,60,110,0.35)',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 900,
                fontSize: '2.8rem',
                color: '#f39c12',
                lineHeight: 1,
              }}>35+</div>
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 600,
                fontSize: '0.78rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginTop: 4,
              }}>Years of<br />Excellence</div>
            </div>
            {/* Top accent image */}
            <div style={{
              position: 'absolute',
              top: -20, left: -20,
              width: 140, height: 140,
              borderRadius: 6,
              overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
              border: '4px solid #fff',
            }}>
              <img
                src="https://images.pexels.com/photos/14546924/pexels-photo-14546924.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=200"
                alt="Foundation construction"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Text Column */}
          <div className="fade-up">
            <div className="section-label">Who We Are</div>
            <h2 style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
              color: '#0f2447',
              lineHeight: 1.15,
              marginBottom: 20,
            }}>
              Three Decades of<br />
              <span style={{ color: '#e67e22' }}>Building Haryana</span>
            </h2>

            <div style={{
              width: 60, height: 4,
              background: 'linear-gradient(to right, #1a3c6e, #e67e22)',
              borderRadius: 2, marginBottom: 24,
            }} />

            <p style={{
              color: '#4a5568', fontSize: '1rem',
              lineHeight: 1.8, marginBottom: 16,
            }}>
              Thakral Realestate &amp; Construction was founded in <strong style={{ color: '#1a3c6e' }}>1990 in Panipat, Haryana</strong> with a single mission — to build structures that stand the test of time. What started as a small masonry team has grown into one of the most trusted construction companies across Haryana.
            </p>
            <p style={{
              color: '#4a5568', fontSize: '1rem',
              lineHeight: 1.8, marginBottom: 32,
            }}>
              We have built homes for hundreds of families, raised commercial complexes, developed townships, and laid foundations for institutions. Our workmanship speaks for itself — <strong style={{ color: '#1a3c6e' }}>every brick we lay carries our reputation</strong>.
            </p>

            {/* Highlights */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 36 }}>
              {highlights.map((h) => (
                <div key={h.text} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                  <span style={{ fontSize: '1.2rem', flexShrink: 0, marginTop: 1 }}>{h.icon}</span>
                  <span style={{ color: '#374151', fontSize: '0.95rem', lineHeight: 1.5 }}>{h.text}</span>
                </div>
              ))}
            </div>

            {/* Trust bar */}
            <div style={{
              background: '#f8f9fc',
              borderRadius: 8,
              padding: '20px 24px',
              display: 'flex', gap: 32, flexWrap: 'wrap',
              borderLeft: '4px solid #1a3c6e',
            }}>
              {[
                { num: '500+', label: 'Projects' },
                { num: '1000+', label: 'Happy Clients' },
                { num: '50+', label: 'Team Members' },
              ].map((item) => (
                <div key={item.label} style={{ textAlign: 'center' }}>
                  <div style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 900, fontSize: '1.6rem',
                    color: '#1a3c6e',
                  }}>{item.num}</div>
                  <div style={{ color: '#718096', fontSize: '0.78rem', fontWeight: 600 }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
