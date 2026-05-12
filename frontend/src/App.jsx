import React, { useState, useEffect } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
import './index.css';
import ProductCatalog from './components/ProductCatalog';
import { InquiryProvider, useInquiry } from './context/InquiryContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import InquiryOverlay from './components/InquiryOverlay';
import AuthModal from './components/AuthModal';
import AboutContact from './pages/AboutContact';
import TrustElements from './components/TrustElements';
import AdminDashboard from './pages/AdminDashboard';
import { translations } from './utils/translations';
import { LanguageSwitcher, FestivalBanner } from './components/UtilityComponents';
import CallBackModal from './components/CallBackModal';
import ShopGallery from './components/ShopGallery';

const AppContent = () => {
  const { totalCount } = useInquiry();
  const { user, logout, isLoggedIn } = useAuth();
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  const [isOverlayOpen, setOverlayOpen] = useState(false);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [isCallBackOpen, setCallBackOpen] = useState(false);
  const [isAdminView, setAdminView] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    productInterest: 'Crockery',
    message: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setStatus('Enquiry Sent Successfully!');
        setFormData({ name: '', phone: '', email: '', productInterest: 'Crockery', message: '' });
      } else {
        setStatus('Failed to send enquiry. Please try again.');
      }
    } catch (error) {
      setStatus('Server Error. Please try again later.');
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      setAdminView(true);
    } else {
      setAdminView(false);
    }
  }, [user]);

  if (isAdminView && user?.role === 'ADMIN') {
    return (
      <div className="app">
        <nav className="glass-card" style={{ position: 'fixed', top: '1rem', left: '50%', transform: 'translateX(-50%)', width: '90%', maxWidth: '1200px', zIndex: 1500, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="brand" style={{ fontSize: '1.5rem', color: 'var(--text-dark)' }}>Saumya Sales <span style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>ADMIN</span></div>
          <button onClick={() => setAdminView(false)} className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>Exit Admin</button>
        </nav>
        <AdminDashboard />
      </div>
    );
  }

  return (
    <div className="app">
      <FestivalBanner message={t.festiveOffer} />

      {/* Header / Nav */}
      <nav style={{ position: 'fixed', top: '4rem', left: '50%', transform: 'translateX(-50%)', width: '90%', maxWidth: '1200px', zIndex: 1500, padding: '1.2rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '100px', background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(20px)', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
        <div className="brand" style={{ fontSize: '1.8rem', color: 'var(--text-dark)' }}>{t.heroTitle}</div>
        
        <div style={{ display: 'flex', gap: '3rem', alignItems: 'center' }} className="nav-links">
          <a href="#catalog" style={{ textDecoration: 'none', color: 'var(--text-dark)', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '0.1em' }}>{t.catalog}</a>
          <a href="#about" style={{ textDecoration: 'none', color: 'var(--text-dark)', fontWeight: '700', fontSize: '0.8rem', letterSpacing: '0.1em' }}>{t.aboutUs}</a>
          <LanguageSwitcher currentLang={lang} onSwitch={setLang} />
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {isLoggedIn ? (
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              {user?.role === 'ADMIN' && (
                <button onClick={() => setAdminView(true)} className="btn-secondary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.75rem', background: 'var(--text-dark)', color: 'white' }}>Admin Panel</button>
              )}
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>Hi, {user?.name}</span>
              <button onClick={logout} className="btn-secondary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.75rem' }}>Logout</button>
            </div>
          ) : (
            <>
              <button onClick={() => setAuthModalOpen(true)} className="btn-secondary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.75rem' }}>{t.customerLogin}</button>
              <button onClick={() => setAuthModalOpen(true)} className="btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.75rem' }}>{t.retailerLogin}</button>
            </>
          )}
          
          <div className="inquiry-nav-pill" onClick={() => setOverlayOpen(true)}>
            <span>{t.inquiry}</span>
            <div className="inquiry-count-circle">{totalCount}</div>
          </div>
        </div>
      </nav>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setAuthModalOpen(false)} />
      <InquiryOverlay isOpen={isOverlayOpen} onClose={() => setOverlayOpen(false)} />
      <CallBackModal isOpen={isCallBackOpen} onClose={() => setCallBackOpen(false)} t={t} />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content reveal" style={{ textAlign: 'left', maxWidth: '1000px' }}>
          <div className="hero-badge reveal-delay-1">
            <span style={{ color: 'var(--primary)' }}>★</span> VOTED #1 WHOLESALE SUPPLIER 2024
          </div>
          <h1 className="reveal-delay-2">
            Crafting <span className="italic">Exceptional</span> <br />
            Bulk Experiences.
          </h1>
          <p className="reveal-delay-3" style={{ fontSize: '1.2rem', maxWidth: '550px', margin: '0 0 4rem 0', color: 'var(--text-muted)' }}>
            Experience an avant-garde fusion of traditional quality 
            and contemporary supply chain efficiency, curated for the 
            world-class retail businesses.
          </p>
          <div className="cta-group reveal-delay-3" style={{ justifyContent: 'flex-start', gap: '1.5rem' }}>
            <a href="#catalog" className="btn btn-primary">Explore Catalog →</a>
            <button onClick={() => setCallBackOpen(true)} className="btn btn-secondary">Request Call Back</button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section reveal">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item reveal-delay-1">
              <h3>6+</h3>
              <p>Years of Legacy</p>
            </div>
            <div className="stat-item reveal-delay-2">
              <h3>100+</h3>
              <p>Partner Retailers</p>
            </div>
            <div className="stat-item reveal-delay-3">
              <h3>15k</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat-item reveal-delay-3">
              <h3>4.9</h3>
              <p>Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section - Bento Grid Revamp */}
      <section className="experience-section" style={{ background: 'white' }}>
        <div className="container">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '8rem' }}>
            <h2 style={{ fontSize: '4rem', marginBottom: '2rem' }}>The Saumya <span className="italic">Experience</span></h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '650px', margin: '0 auto', fontSize: '1.1rem' }}>Beyond just supply, we provide a holistic business journey designed for the most discerning retail partners.</p>
          </div>
          
          <div className="bento-grid">
            <div className="bento-item bento-large reveal reveal-delay-1" style={{ background: 'linear-gradient(rgba(0,0,0,0.02), rgba(0,0,0,0.05)), url("https://images.unsplash.com/photo-1574621100236-d25b64cfd647?auto=format&fit=crop&q=80")', backgroundSize: 'cover' }}>
               <h3 style={{ color: 'var(--text-dark)' }}>Boutique <span className="italic">Crockery</span></h3>
               <p style={{ maxWidth: '300px' }}>Our plates and serving sets are curated from organic heritage materials, designed for luxury dining.</p>
            </div>
            <div className="bento-item bento-medium reveal reveal-delay-2" style={{ background: 'var(--text-dark)', color: 'white' }}>
               <div className="icon-box" style={{ background: 'var(--primary)', marginBottom: 'auto' }}>🛡️</div>
               <h3>Global Security</h3>
               <p style={{ color: 'rgba(255,255,255,0.6)' }}>Industry-leading logistics protocols ensuring safe, contactless delivery worldwide.</p>
            </div>
            <div className="bento-item bento-small reveal reveal-delay-3">
               <h3 style={{ fontSize: '1.4rem' }}>Direct Sourcing</h3>
               <p>Eliminating middlemen to provide you with boutique products at honest wholesale rates.</p>
            </div>
            <div className="bento-item bento-small reveal reveal-delay-3" style={{ background: 'var(--bg-warm)' }}>
               <h3 style={{ fontSize: '1.4rem' }}>24/7 Concierge</h3>
               <p>Dedicated account managers for our premium retail partners to handle bulk requirements.</p>
            </div>
          </div>
        </div>
      </section>

      <ShopGallery />

      <div className="reveal">
        <TrustElements />
      </div>

      {/* Product Catalog Section */}
      <div className="reveal">
        <ProductCatalog />
      </div>

      {/* CTA Banner */}
      <section className="cta-banner reveal">
        <div className="container">
          <div className="reveal-delay-1" style={{ marginBottom: '4rem' }}>
             <span style={{ color: 'var(--primary)', fontSize: '4rem' }}>🎖️</span>
          </div>
          <h2 className="reveal-delay-2">Ready for an <span className="italic">Inventory</span> Upgrade?</h2>
          <p className="reveal-delay-3" style={{ fontSize: '1.3rem', marginBottom: '4rem', opacity: 0.9, maxWidth: '800px', margin: '0 auto 4rem auto' }}>Join us for a partnership where architecture meets utility. Our boutique collections for this season are filling up fast.</p>
          <div className="cta-group reveal-delay-3">
            <button onClick={() => setCallBackOpen(true)} className="btn btn-primary" style={{ background: '#c5a059', border: 'none', padding: '1.2rem 3rem' }}>Book My Consultation Now</button>
            <a href="#catalog" className="btn btn-secondary" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', padding: '1.2rem 3rem' }}>Browse Full Catalog</a>
          </div>
        </div>
      </section>

      <div className="reveal">
        <AboutContact />
      </div>

      <footer style={{ background: 'var(--text-dark)', color: 'white', padding: '6rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem' }}>
            <div className="footer-brand">
              <div className="brand" style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'white' }}>Saumya <span className="italic">Sales</span></div>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', lineHeight: '2' }}>Premier wholesale supplier of boutique crockery and industrial plastic essentials since 2020.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--primary)', marginBottom: '1.5rem', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em' }}>Navigation</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li><a href="#catalog" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem' }}>Product Catalog</a></li>
                <li><a href="#about" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem' }}>About Our Legacy</a></li>
                <li><a href="#contact" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '0.9rem' }}>Contact Support</a></li>
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'var(--primary)', marginBottom: '1.5rem', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em' }}>Connect</h4>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginBottom: '1rem' }}>Bus Stand, Agar Malwa, Madhya Pradesh</p>
              <p style={{ color: 'white', fontWeight: '700' }}>+91 74894 70244</p>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '4rem', paddingTop: '4rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', opacity: 0.4 }}>&copy; 2024 Saumya Sales. All rights reserved. Crafted for Excellence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App = () => (
  <AuthProvider>
    <InquiryProvider>
      <AppContent />
    </InquiryProvider>
  </AuthProvider>
);

export default App;
