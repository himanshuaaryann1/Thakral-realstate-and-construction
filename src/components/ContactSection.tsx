import { useState } from 'react';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({ name: '', phone: '', email: '', service: '', message: '' });
  };

  return (
    <section id="contact" style={{ position: 'relative', padding: '100px 24px' }}>
      {/* BG Image */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(https://images.pexels.com/photos/9372231/pexels-photo-9372231.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(10,20,50,0.92) 0%, rgba(10,20,50,0.8) 100%)',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }} className="fade-up">
          <div className="section-label" style={{ justifyContent: 'center', color: '#f39c12' }}>
            <span style={{ background: '#f39c12' }} />
            Get In Touch
          </div>
          <h2 style={{
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
            color: '#fff',
            lineHeight: 1.15,
            marginBottom: 14,
          }}>
            Start Your Project Today
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.65)', maxWidth: 540, margin: '0 auto',
            fontSize: '0.95rem', lineHeight: 1.7,
          }}>
            Contact us for a free site visit and detailed project estimate. Our team will respond within 24 hours.
          </p>
        </div>

        {/* Phone Highlight */}
        <div style={{
          textAlign: 'center', marginBottom: 48,
        }} className="fade-up">
          <a
            href="tel:+917988224583"
            style={{
              display: 'inline-flex',
              alignItems: 'center', gap: 12,
              background: '#e67e22',
              color: '#fff',
              padding: '18px 40px',
              borderRadius: 6,
              textDecoration: 'none',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
              letterSpacing: '0.04em',
              boxShadow: '0 8px 30px rgba(230,126,34,0.5)',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#d35400';
              e.currentTarget.style.transform = 'scale(1.03)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = '#e67e22';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <span style={{ fontSize: '1.5rem' }}>📞</span>
            +91 79882 24583
          </a>
          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', marginTop: 8 }}>
            Call or WhatsApp — Mon to Sat, 9AM–7PM
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 40, alignItems: 'start',
        }}>
          {/* Contact Form */}
          <div style={{
            background: '#fff',
            borderRadius: 10,
            padding: '40px 36px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }} className="fade-up">
            <h3 style={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 800, fontSize: '1.2rem',
              color: '#0f2447', marginBottom: 24,
            }}>
              Send Us a Message
            </h3>

            {submitted && (
              <div style={{
                background: '#d4edda', border: '1px solid #c3e6cb',
                borderRadius: 6, padding: '12px 16px',
                color: '#155724', fontSize: '0.9rem',
                marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8,
              }}>
                ✅ Thank you! We'll contact you within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <input
                className="contact-input"
                type="text"
                name="name"
                placeholder="Your Full Name *"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                className="contact-input"
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={form.phone}
                onChange={handleChange}
                required
              />
              <input
                className="contact-input"
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
              />
              <select
                className="contact-input"
                name="service"
                value={form.service}
                onChange={handleChange}
                style={{ color: form.service ? '#1a1a1a' : '#9ca3af' }}
              >
                <option value="">Select Service Required</option>
                <option>Residential Construction</option>
                <option>Commercial Construction</option>
                <option>Property Development</option>
                <option>Renovation & Remodelling</option>
                <option>Civil Work</option>
                <option>Project Management</option>
              </select>
              <textarea
                className="contact-input"
                name="message"
                placeholder="Tell us about your project..."
                value={form.message}
                onChange={handleChange}
                rows={4}
                style={{ resize: 'vertical', fontFamily: 'Open Sans, sans-serif' }}
              />
              <button
                type="submit"
                style={{
                  background: '#1a3c6e',
                  color: '#fff',
                  border: 'none',
                  padding: '16px',
                  borderRadius: 6,
                  fontFamily: 'Montserrat, sans-serif',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = '#0f2447')}
                onMouseLeave={e => (e.currentTarget.style.background = '#1a3c6e')}
              >
                Send Enquiry →
              </button>
            </form>
          </div>

          {/* Info + Map */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }} className="fade-up">
            {/* Contact info cards */}
            {[
              {
                icon: '📍',
                label: 'Office Address',
                text: 'Thakral Realestate & Construction\nPanipat, Haryana – 132103',
              },
              {
                icon: '📞',
                label: 'Phone & WhatsApp',
                text: '+91 79882 24583',
                link: 'tel:+917988224583',
              },
              {
                icon: '🕐',
                label: 'Working Hours',
                text: 'Monday – Saturday: 9:00 AM – 7:00 PM\nSunday: By Appointment Only',
              },
              {
                icon: '🗺️',
                label: 'Service Area',
                text: 'Panipat · Karnal · Kurukshetra · Ambala · Rohtak · Sonipat · Delhi NCR',
              },
            ].map((info) => (
              <div key={info.label} style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 8,
                padding: '20px 22px',
                display: 'flex', gap: 14, alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: '1.4rem', flexShrink: 0, marginTop: 1 }}>{info.icon}</span>
                <div>
                  <div style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontWeight: 700, fontSize: '0.78rem',
                    color: '#f39c12', letterSpacing: '0.1em',
                    textTransform: 'uppercase', marginBottom: 4,
                  }}>{info.label}</div>
                  {info.link ? (
                    <a href={info.link} style={{
                      color: '#fff', fontSize: '1.05rem',
                      fontWeight: 600, textDecoration: 'none',
                    }}>{info.text}</a>
                  ) : (
                    <div style={{
                      color: 'rgba(255,255,255,0.8)',
                      fontSize: '0.88rem', lineHeight: 1.6,
                      whiteSpace: 'pre-line',
                    }}>{info.text}</div>
                  )}
                </div>
              </div>
            ))}

            {/* Google Maps embed */}
            <div style={{
              borderRadius: 8, overflow: 'hidden',
              boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
              border: '2px solid rgba(255,255,255,0.1)',
            }}>
              <iframe
                title="Thakral Realestate Location - Panipat, Haryana"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55694.73673938773!2d76.93898!3d29.386403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390dda3b2b9e5a5b%3A0x6f2f7a4b3c2e8f1a!2sPanipat%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="220"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
