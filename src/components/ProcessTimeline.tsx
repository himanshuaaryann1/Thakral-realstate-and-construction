const steps = [
  {
    num: '01',
    title: 'Planning & Design',
    desc: 'Site analysis, architectural drawings, structural design, approvals and detailed cost estimation.',
    icon: '📐',
    img: 'https://images.pexels.com/photos/8482546/pexels-photo-8482546.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    num: '02',
    title: 'Site Preparation',
    desc: 'Land clearing, levelling, soil testing, boundary markings and temporary infrastructure setup.',
    icon: '🚜',
    img: 'https://images.pexels.com/photos/14546539/pexels-photo-14546539.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    num: '03',
    title: 'Foundation Work',
    desc: 'Excavation, PCC laying, RCC footings, column bases and foundation waterproofing.',
    icon: '🏗️',
    img: 'https://images.pexels.com/photos/10932215/pexels-photo-10932215.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    num: '04',
    title: 'Structure Work',
    desc: 'Column casting, beam work, slab construction, brickwork, plastering and lintel work.',
    icon: '🧱',
    img: 'https://images.pexels.com/photos/15406034/pexels-photo-15406034.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    num: '05',
    title: 'Finishing',
    desc: 'Electrical, plumbing, tile work, woodwork, painting, false ceilings and final fixtures.',
    icon: '✨',
    img: 'https://images.pexels.com/photos/30592258/pexels-photo-30592258.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
  {
    num: '06',
    title: 'Project Handover',
    desc: 'Final inspection, quality checklist, documentation, warranty and official key handover.',
    icon: '🔑',
    img: 'https://images.pexels.com/photos/9405517/pexels-photo-9405517.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=300&w=400',
  },
];

export default function ProcessTimeline() {
  return (
    <section style={{
      background: 'linear-gradient(180deg, #f0f4f8 0%, #e8eef8 100%)',
      padding: '100px 24px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 60 }} className="fade-up">
          <div className="section-label" style={{ justifyContent: 'center' }}>How We Work</div>
          <h2 style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
            color: '#0f2447',
            lineHeight: 1.15,
            marginBottom: 14,
          }}>
            Our Construction Process
          </h2>
          <p style={{
            color: '#718096', maxWidth: 560, margin: '0 auto',
            fontSize: '0.95rem', lineHeight: 1.7,
          }}>
            A proven 6-step process refined over 35 years to ensure every project is delivered on time, within budget, and above expectations.
          </p>
        </div>

        {/* Steps Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
        }}>
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="fade-up"
              style={{
                background: '#fff',
                borderRadius: 10,
                overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'default',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(26,60,110,0.15)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(0,0,0,0.07)';
              }}
            >
              {/* Image */}
              <div style={{ height: 180, overflow: 'hidden' }}>
                <img
                  src={step.img}
                  alt={step.title}
                  loading="lazy"
                  style={{
                    width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'transform 0.5s',
                  }}
                  onMouseEnter={e => ((e.target as HTMLElement).style.transform = 'scale(1.05)')}
                  onMouseLeave={e => ((e.target as HTMLElement).style.transform = 'scale(1)')}
                />
              </div>

              {/* Content */}
              <div style={{ padding: '20px 22px 24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <div style={{
                    width: 40, height: 40,
                    background: '#1a3c6e',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 900, fontSize: '0.85rem',
                    color: '#f39c12',
                    flexShrink: 0,
                  }}>
                    {step.num}
                  </div>
                  <span style={{ fontSize: '1.3rem' }}>{step.icon}</span>
                </div>
                <h3 style={{
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 800, fontSize: '1rem',
                  color: '#0f2447', marginBottom: 8,
                }}>
                  {step.title}
                </h3>
                <p style={{
                  color: '#718096', fontSize: '0.85rem', lineHeight: 1.65,
                }}>
                  {step.desc}
                </p>
              </div>

              {/* Step indicator line */}
              <div style={{
                height: 4,
                background: `linear-gradient(to right, #1a3c6e ${(idx + 1) * 16}%, #e8eef8 ${(idx + 1) * 16}%)`,
              }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
