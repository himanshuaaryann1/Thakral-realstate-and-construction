// Full-width banner strip before the section
function ConstructionBanner() {
  return (
    <div style={{ position: 'relative', height: 260, overflow: 'hidden' }}>
      <img
        src="https://images.pexels.com/photos/5313711/pexels-photo-5313711.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=1600"
        alt="Construction steel beams and cranes"
        style={{
          width: '100%', height: '100%',
          objectFit: 'cover',
          transform: 'scale(1.05)',
        }}
      />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(10,20,50,0.82) 0%, rgba(10,20,50,0.6) 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: 12,
        textAlign: 'center', padding: '0 24px',
      }}>
        <div style={{
          fontFamily: 'Montserrat, sans-serif',
          fontWeight: 900, fontSize: 'clamp(1.4rem, 3vw, 2.4rem)',
          color: '#fff', letterSpacing: '0.02em',
        }}>
          "We Don't Just Build Structures — <span style={{ color: '#f39c12' }}>We Build Futures</span>"
        </div>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', letterSpacing: '0.1em' }}>
          — THAKRAL REALESTATE & CONSTRUCTION, PANIPAT · SINCE 1990
        </div>
      </div>
    </div>
  );
}

const reasons = [
  {
    icon: '🏆',
    title: '35+ Years Experience',
    desc: 'Three decades of construction expertise across residential, commercial and civil projects in Haryana.',
  },
  {
    icon: '👷',
    title: 'Skilled Workforce',
    desc: 'Trained engineers, experienced supervisors and skilled labourers — every project gets the right team.',
  },
  {
    icon: '🚧',
    title: 'Modern Equipment',
    desc: 'Fully equipped with modern machinery — excavators, concrete mixers, cranes and scaffolding systems.',
  },
  {
    icon: '🧱',
    title: 'Quality Materials',
    desc: 'We source only ISI-certified cement, TMT steel bars, quality bricks and branded fixtures.',
  },
  {
    icon: '📅',
    title: 'On-Time Delivery',
    desc: 'Strict project timelines with milestone tracking. We have never missed a handover deadline.',
  },
  {
    icon: '📊',
    title: 'Transparent Process',
    desc: 'Detailed quotations, regular progress reports, no hidden costs. Full financial transparency always.',
  },
];

export default function WhyChooseUs() {
  return (
    <>
      <ConstructionBanner />
      <WhyChooseUsContent />
    </>
  );
}

function WhyChooseUsContent() {
  return (
    <section id="why" style={{ background: '#fff', padding: '100px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 72, alignItems: 'center',
        }}>
          {/* Left: Image stack */}
          <div style={{ position: 'relative' }} className="fade-in">
            <img
              src="https://images.pexels.com/photos/34842258/pexels-photo-34842258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=650&w=900"
              alt="Construction worker with rebar"
              style={{
                width: '100%', height: 500,
                objectFit: 'cover', borderRadius: 8,
                boxShadow: '0 20px 50px rgba(0,0,0,0.12)',
              }}
            />
            {/* Overlay cards */}
            <div style={{
              position: 'absolute', top: 24, right: -24,
              background: '#fff',
              borderRadius: 8,
              padding: '18px 22px',
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
              display: 'flex', alignItems: 'center', gap: 12,
              border: '1px solid #e8eef8',
            }}>
              <div style={{
                width: 44, height: 44,
                background: '#1a3c6e',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem', flexShrink: 0,
              }}>🏗️</div>
              <div>
                <div style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 800, fontSize: '1.4rem',
                  color: '#1a3c6e',
                }}>500+</div>
                <div style={{ color: '#718096', fontSize: '0.72rem', fontWeight: 600 }}>
                  Projects Done
                </div>
              </div>
            </div>

            {/* Since badge */}
            <div style={{
              position: 'absolute', bottom: 24, left: -24,
              background: '#e67e22',
              borderRadius: 8, padding: '16px 22px',
              boxShadow: '0 8px 30px rgba(230,126,34,0.4)',
              color: '#fff',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 900, fontSize: '1.6rem',
              }}>1990</div>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em' }}>
                ESTABLISHED
              </div>
            </div>

            {/* Second small image */}
            <div style={{
              position: 'absolute', bottom: -20, right: 20,
              width: 160, height: 120,
              borderRadius: 6, overflow: 'hidden',
              boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
              border: '4px solid #fff',
            }}>
              <img
                src="https://images.pexels.com/photos/5125783/pexels-photo-5125783.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=200&w=250"
                alt="Machinery at construction"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>

          {/* Right: Reasons */}
          <div className="fade-up">
            <div className="section-label">Why Choose Us</div>
            <h2 style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
              color: '#0f2447',
              lineHeight: 1.15,
              marginBottom: 16,
            }}>
              What Makes<br />
              <span style={{ color: '#e67e22' }}>Thakral Different</span>
            </h2>
            <div style={{
              width: 60, height: 4,
              background: 'linear-gradient(to right, #1a3c6e, #e67e22)',
              borderRadius: 2, marginBottom: 32,
            }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {reasons.map((r) => (
                <div key={r.title} className="why-card">
                  <div style={{
                    fontSize: '1.5rem', flexShrink: 0,
                    width: 44, height: 44,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(26,60,110,0.08)',
                    borderRadius: 8, transition: 'background 0.3s',
                  }}>
                    {r.icon}
                  </div>
                  <div>
                    <h4 style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontWeight: 700, fontSize: '0.95rem',
                      color: '#1a3c6e', marginBottom: 4,
                      transition: 'color 0.3s',
                    }}>{r.title}</h4>
                    <p style={{
                      color: '#718096', fontSize: '0.85rem',
                      lineHeight: 1.6, transition: 'color 0.3s',
                    }}>{r.desc}</p>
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
