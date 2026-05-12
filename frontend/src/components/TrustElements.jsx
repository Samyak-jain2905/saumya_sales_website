import React, { useState, useEffect } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const TrustElements = () => {
  const [shopPhotos, setShopPhotos] = useState([]);
  const testimonials = [
    { name: "Rahul Sharma", role: "Retailer, Agar", text: "Saumya Sales has been our primary supplier for 3 years. Their pricing is unbeatable." },
    { name: "Amit Patel", role: "Shop Owner, Barod", text: "The quality of plastic products is top-notch. Highly recommended for bulk orders." },
    { name: "Suresh Gupta", role: "Wholesaler, Pirawa", text: "Great customer service and fast inquiry responses via WhatsApp." }
  ];

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/shop-photos`)
      .then(res => res.json())
      .then(data => setShopPhotos(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section className="trust-section" style={{ padding: '6rem 0', background: '#020617' }}>
      <div className="container">
        <h2 className="section-title">Why Businesses Trust Us</h2>
        
        {/* Testimonials */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '6rem' }}>
          {testimonials.map((t, i) => (
            <div key={i} className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>"{t.text}"</p>
              <h4 style={{ color: 'white' }}>{t.name}</h4>
              <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>{t.role}</span>
            </div>
          ))}
        </div>

        {/* Brand Logos Placeholder */}
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem' }}>Supplying products from top brands</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap', opacity: 0.6 }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>MILTON</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>CELLO</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>LA OPALA</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>BOROSIL</span>
          </div>
        </div>

        {/* Shop Gallery */}
        <div style={{ marginTop: '6rem' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '3rem' }}>Our Wholesale Hub</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
             {shopPhotos.length > 0 ? (
               shopPhotos.map(photo => (
                 <div key={photo.id} className="glass-card" style={{ height: '280px', overflow: 'hidden', padding: '0.5rem' }}>
                    <img src={photo.imageUrl} alt="Shop Hub" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} />
                 </div>
               ))
             ) : (
               <>
                 <div className="glass-card" style={{ height: '280px', background: 'url(/images/shop1.png) center/cover' }}></div>
                 <div className="glass-card" style={{ height: '280px', background: 'url(/images/shop2.png) center/cover' }}></div>
                 <div className="glass-card" style={{ height: '280px', background: 'url(/images/shop3.png) center/cover' }}></div>
                 <div className="glass-card" style={{ height: '280px', background: 'url(/images/shop4.png) center/cover' }}></div>
               </>
             )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustElements;
