const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Homeowner, Panipat',
    location: 'Constructed 3BHK House',
    text: 'Thakral Construction built our dream home in Panipat. From the foundation to the final finishing, every step was handled professionally. The quality of brickwork and concrete work is outstanding. Our house was delivered exactly on schedule. Highly recommended for anyone building in Haryana.',
    rating: 5,
    avatar: '🧑‍💼',
  },
  {
    name: 'Sunil Kapoor',
    role: 'Business Owner, Karnal',
    location: 'Commercial Complex',
    text: 'I gave Thakral the contract for our 5-story commercial building in Karnal. Their team was extremely professional — the structural work, electrical fittings, and finishing were all top-notch. Cost was transparent with no surprises. Will definitely work with them again for our next project.',
    rating: 5,
    avatar: '👨‍🔧',
  },
  {
    name: 'Priyanka Verma',
    role: 'Property Investor, Delhi',
    location: 'Plot Development, Panipat',
    text: 'I had purchased land in Panipat and was looking for a reliable builder. Someone recommended Thakral and I am so glad they did. The team came for site inspection, gave a detailed estimate, and completed the construction within budget. The quality of materials they use is top class.',
    rating: 5,
    avatar: '👩‍💼',
  },
  {
    name: 'Harpal Singh',
    role: 'Farmer-Turned-Developer',
    location: 'Residential Colony, Rohtak',
    text: 'Thakral Realestate helped us develop a small residential colony on our ancestral land. They handled everything — layout planning, approvals, construction and sales support. A truly end-to-end solution. The trust and transparency in dealing is what makes them the best in the region.',
    rating: 5,
    avatar: '👨‍🌾',
  },
];

export default function Testimonials() {
  return (
    <section style={{ background: '#fff', padding: '100px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }} className="fade-up">
          <div className="section-label" style={{ justifyContent: 'center' }}>Client Stories</div>
          <h2 style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
            color: '#0f2447',
            lineHeight: 1.15,
            marginBottom: 14,
          }}>
            What Our Clients Say
          </h2>
          <p style={{
            color: '#718096', maxWidth: 560, margin: '0 auto',
            fontSize: '0.95rem', lineHeight: 1.7,
          }}>
            Real words from real people who trusted Thakral to build their homes, businesses and investments.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {testimonials.map((t, idx) => (
            <div key={idx} className="testimonial-card fade-up">
              {/* Stars */}
              <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} style={{ color: '#f39c12', fontSize: '1rem' }}>★</span>
                ))}
              </div>

              {/* Quote */}
              <p style={{
                color: '#374151', fontSize: '0.9rem',
                lineHeight: 1.75, marginBottom: 20,
                fontStyle: 'italic',
              }}>
                "{t.text}"
              </p>

              {/* Divider */}
              <div style={{ height: 1, background: '#e8eef8', marginBottom: 16 }} />

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 48, height: 48,
                  background: 'linear-gradient(135deg, #1a3c6e, #2563eb)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  flexShrink: 0,
                }}>
                  {t.avatar}
                </div>
                <div>
                  <div style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 700, fontSize: '0.95rem',
                    color: '#1a3c6e',
                  }}>{t.name}</div>
                  <div style={{ color: '#718096', fontSize: '0.78rem' }}>{t.role}</div>
                  <div style={{
                    color: '#e67e22', fontSize: '0.72rem',
                    fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4,
                  }}>
                    📍 {t.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Marquee Trust Strip */}
        <div style={{ marginTop: 60, overflow: 'hidden' }} className="fade-up">
          <div style={{
            background: '#f0f4f8',
            padding: '20px 0',
            borderRadius: 8,
          }}>
            <div className="marquee-track">
              {[
                '🏠 500+ Homes Built',
                '🏢 Commercial Projects',
                '35+ Years of Trust',
                '📍 Panipat · Karnal · Rohtak · Ambala · Kurukshetra',
                '🧱 Quality First. Always.',
                '✅ Zero Compromise on Safety',
                '📞 Call: +91 79882 24583',
                '🏠 500+ Homes Built',
                '🏢 Commercial Projects',
                '35+ Years of Trust',
                '📍 Panipat · Karnal · Rohtak · Ambala · Kurukshetra',
                '🧱 Quality First. Always.',
                '✅ Zero Compromise on Safety',
                '📞 Call: +91 79882 24583',
              ].map((item, i) => (
                <span key={i} style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  color: '#4a5568',
                  whiteSpace: 'nowrap',
                  padding: '0 20px',
                  borderRight: '1px solid #d1d5db',
                }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
