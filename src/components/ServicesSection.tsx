const services = [
  {
    title: 'Residential Construction',
    desc: 'From individual homes to multi-storey apartments — we build quality homes for families across Haryana.',
    icon: '🏠',
    img: 'https://images.pexels.com/photos/15458299/pexels-photo-15458299.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
  },
  {
    title: 'Commercial Construction',
    desc: 'Offices, showrooms, shopping complexes, warehouses — built to international standards on time.',
    icon: '🏢',
    img: 'https://images.pexels.com/photos/5505119/pexels-photo-5505119.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
  },
  {
    title: 'Property Development',
    desc: 'Plot layouts, township planning, land acquisition and real estate investment consultation.',
    icon: '🗺️',
    img: 'https://images.pexels.com/photos/14486702/pexels-photo-14486702.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
  },
  {
    title: 'Renovation & Remodelling',
    desc: 'Interior renovation, structural modifications, flooring, painting — complete home upgrades.',
    icon: '🔨',
    img: 'https://images.pexels.com/photos/30592258/pexels-photo-30592258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
  },
  {
    title: 'Civil & Structural Work',
    desc: 'Foundation work, RCC structures, retaining walls, drainage and civil engineering projects.',
    icon: '⚙️',
    img: 'https://images.pexels.com/photos/32141080/pexels-photo-32141080.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
  },
  {
    title: 'Project Management',
    desc: 'End-to-end project supervision, contractor management, timeline and budget control.',
    icon: '📋',
    img: 'https://images.pexels.com/photos/9405517/pexels-photo-9405517.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" style={{
      background: 'linear-gradient(180deg, #f0f4f8 0%, #fff 100%)',
      padding: '100px 24px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }} className="fade-up">
          <div className="section-label" style={{ justifyContent: 'center' }}>What We Build</div>
          <h2 style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
            color: '#0f2447',
            lineHeight: 1.15,
            marginBottom: 16,
          }}>
            Our Construction Services
          </h2>
          <p style={{
            color: '#718096', maxWidth: 600, margin: '0 auto',
            fontSize: '1rem', lineHeight: 1.7,
          }}>
            From laying the first brick to handing over the keys — we handle every phase of construction with precision and care.
          </p>
        </div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {services.map((service, idx) => (
            <div
              key={service.title}
              className="service-card fade-up"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <img src={service.img} alt={service.title} loading="lazy" />
              <div className="service-overlay">
                <div className="service-icon">{service.icon}</div>
                <h3 style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.15rem',
                  color: '#fff',
                  marginBottom: 8,
                }}>
                  {service.title}
                </h3>
                <p style={{
                  color: 'rgba(255,255,255,0.75)',
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                  maxHeight: 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.4s ease, opacity 0.4s ease',
                  opacity: 0,
                }}
                  className="service-desc"
                >
                  {service.desc}
                </p>
              </div>
              <style>{`
                .service-card:hover .service-desc {
                  max-height: 100px !important;
                  opacity: 1 !important;
                }
              `}</style>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{
          marginTop: 56, textAlign: 'center', display: 'flex',
          alignItems: 'center', justifyContent: 'center', gap: 20,
          flexWrap: 'wrap',
        }} className="fade-up">
          <div style={{
            background: '#1a3c6e', borderRadius: 8,
            padding: '32px 48px', color: '#fff',
            display: 'flex', alignItems: 'center',
            gap: 40, flexWrap: 'wrap', justifyContent: 'center', width: '100%',
          }}>
            <div>
              <div style={{
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 800, fontSize: '1.4rem',
              }}>Ready to Start Your Project?</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: 4 }}>
                Get a free site visit and detailed estimate within 24 hours.
              </div>
            </div>
            <a
              href="tel:+917988224583"
              style={{
                background: '#e67e22', color: '#fff',
                padding: '14px 32px', borderRadius: 4,
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700, fontSize: '1rem',
                textDecoration: 'none', whiteSpace: 'nowrap',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#d35400')}
              onMouseLeave={e => (e.currentTarget.style.background = '#e67e22')}
            >
              📞 Call Now: +91 79882 24583
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
