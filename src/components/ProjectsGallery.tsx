const galleryItems = [
  {
    img: 'https://images.pexels.com/photos/19995510/pexels-photo-19995510.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000',
    label: 'High-Rise Project', sub: 'Delhi NCR', tall: true,
  },
  {
    img: 'https://images.pexels.com/photos/10055550/pexels-photo-10055550.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700',
    label: 'Brickwork & Masonry', sub: 'Panipat',
  },
  {
    img: 'https://images.pexels.com/photos/35132517/pexels-photo-35132517.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700',
    label: 'Residential Complex', sub: 'Haryana',
  },
  {
    img: 'https://images.pexels.com/photos/9964624/pexels-photo-9964624.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=1000',
    label: 'Rebar & Foundation Work', sub: 'Karnal', wide: true,
  },
  {
    img: 'https://images.pexels.com/photos/14546539/pexels-photo-14546539.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700',
    label: 'Excavation Work', sub: 'Panipat',
  },
  {
    img: 'https://images.pexels.com/photos/14143739/pexels-photo-14143739.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=700',
    label: 'Commercial Tower', sub: 'Kurukshetra', tall: true,
  },
  {
    img: 'https://images.pexels.com/photos/15576553/pexels-photo-15576553.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700',
    label: 'Block Wall Construction', sub: 'Ambala',
  },
  {
    img: 'https://images.pexels.com/photos/10932215/pexels-photo-10932215.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700',
    label: 'Steel Foundation', sub: 'Panipat',
  },
  {
    img: 'https://images.pexels.com/photos/8961006/pexels-photo-8961006.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=1000',
    label: 'Site Engineering', sub: 'Rohtak', wide: true,
  },
];

export default function ProjectsGallery() {
  return (
    <section id="projects" style={{ background: '#0a1432', padding: '100px 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }} className="fade-up">
          <div className="section-label" style={{ justifyContent: 'center', color: '#f39c12' }}>
            <span style={{ background: '#f39c12' }} />
            Our Work
          </div>
          <h2 style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
            color: '#fff',
            lineHeight: 1.15,
            marginBottom: 14,
          }}>
            Projects That Define Us
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.6)', maxWidth: 560, margin: '0 auto',
            fontSize: '0.95rem', lineHeight: 1.7,
          }}>
            Every project is a testament to our craftsmanship, attention to detail, and commitment to delivering beyond expectations.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid fade-up">
          {galleryItems.map((item, idx) => (
            <div
              key={idx}
              className={`masonry-item${item.tall ? ' tall' : ''}${item.wide ? ' wide' : ''}`}
            >
              <img src={item.img} alt={item.label} loading="lazy" />
              <div className="masonry-overlay">
                <div style={{ opacity: 0, transform: 'translateY(10px)', transition: 'all 0.3s' }}
                  className="gallery-caption">
                  <div style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 700, fontSize: '0.9rem',
                    color: '#fff',
                  }}>{item.label}</div>
                  <div style={{ color: '#f39c12', fontSize: '0.75rem', fontWeight: 600 }}>
                    📍 {item.sub}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <style>{`
          .masonry-item:hover .gallery-caption {
            opacity: 1 !important;
            transform: translateY(0) !important;
          }
        `}</style>

        {/* Stats banner */}
        <div style={{
          marginTop: 56,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 2,
          borderRadius: 8, overflow: 'hidden',
          background: '#0f2447',
        }} className="fade-up">
          {[
            { num: '500+', label: 'Total Projects', icon: '🏗️' },
            { num: '35+', label: 'Years Active', icon: '📅' },
            { num: 'Haryana', label: 'Across State', icon: '📍' },
            { num: '100%', label: 'Client Satisfaction', icon: '⭐' },
          ].map((item) => (
            <div key={item.label} style={{
              padding: '28px 24px',
              textAlign: 'center',
              background: 'rgba(255,255,255,0.03)',
              borderRight: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: 6 }}>{item.icon}</div>
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 900, fontSize: '1.8rem',
                color: '#f39c12',
              }}>{item.num}</div>
              <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem', fontWeight: 600 }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
