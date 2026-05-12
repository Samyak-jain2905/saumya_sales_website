import React from 'react';

const AboutContact = () => {
  return (
    <section id="about" className="about-section" style={{ padding: '8rem 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          {/* About Content */}
          <div className="about-content">
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>About Saumya Sales</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
              Welcome to <strong>Saumya Sales</strong>, your trusted wholesale partner for high-quality crockery and plastic products. With years of experience in the distribution industry, we specialize in providing retailers, shop owners, and institutional buyers with premium products at the most competitive market prices.
            </p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
              Our mission is to streamline the bulk ordering process for businesses by offering a curated catalog, tiered wholesale pricing, and dedicated customer support via email and WhatsApp.
            </p>
            
            <div className="contact-details glass-card" style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div>
                  <h3 style={{ marginBottom: '0.5rem' }}>Saumya Sales</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '700' }}>
                    <span style={{ background: '#4ade80', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem' }}>OPEN</span> 09:00 AM — 09:00 PM
                  </div>
                </div>
                <div style={{ background: 'var(--bg-warm)', padding: '0.5rem 1rem', borderRadius: '8px', textAlign: 'center', border: '1px solid var(--glass-border)' }}>
                   <div style={{ fontSize: '0.6rem', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Plus Code</div>
                   <div style={{ fontSize: '0.8rem', fontWeight: '700' }}>P274+R9 Agar</div>
                </div>
              </div>

              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.2rem' }}>
                  <div style={{ width: '30px', height: '30px', background: 'rgba(197, 160, 89, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'var(--primary)', fontSize: '0.9rem' }}>📍</div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '0.2rem' }}>Main Hub</span>
                    <span style={{ color: 'var(--text-dark)', fontWeight: '600' }}>Bus Stand, Agar Malwa, MP 465441</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.2rem' }}>
                  <div style={{ width: '30px', height: '30px', background: 'rgba(197, 160, 89, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'var(--primary)', fontSize: '0.9rem' }}>📞</div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '0.2rem' }}>Inquiry Line</span>
                    <a href="tel:7489470244" style={{ color: 'var(--text-dark)', textDecoration: 'none', fontWeight: '600' }}>+91 74894 70244</a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.2rem' }}>
                  <div style={{ width: '30px', height: '30px', background: 'rgba(197, 160, 89, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'var(--primary)', fontSize: '0.9rem' }}>✉️</div>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.7rem', fontWeight: '800', textTransform: 'uppercase', color: 'var(--primary)', marginBottom: '0.2rem' }}>Official Support</span>
                    <span style={{ color: 'var(--text-dark)', fontWeight: '600' }}>saumyasales2020@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="map-container glass-card" style={{ height: '450px', overflow: 'hidden', padding: '1rem' }}>
            <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Our Location</h3>
            <div style={{ width: '100%', height: '100%', borderRadius: '12px', overflow: 'hidden' }}>
              {/* Using a static map image link or an iframe placeholder for the requested Google Maps link */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.883726715001!2d76.00379327533496!3d23.71495207869389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3964955f306634b3%3A0x7d0225d3df46497d!2sSaumya%20sales!5e0!3m2!1sen!2sin!4v1714658997000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                title="Saumya Sales Location"
              ></iframe>
            </div>
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <a 
                href="https://maps.app.goo.gl/uJkKGD9FZbwqr8CU9" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ padding: '0.6rem 1.2rem', fontSize: '0.9rem' }}
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutContact;
