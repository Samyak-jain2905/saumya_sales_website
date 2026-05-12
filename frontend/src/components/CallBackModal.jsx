import React, { useState } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const CallBackModal = ({ isOpen, onClose, t }) => {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [status, setStatus] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const res = await fetch(`${API_BASE_URL}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, businessName: 'Callback Request', message: 'Requested a call back via website.' })
      });
      if (res.ok) {
        setStatus('Success! We will call you back soon.');
        setFormData({ name: '', phone: '' });
      } else {
        setStatus('Error. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('Connection Error.');
    }
  };

  return (
    <div className="overlay-backdrop" onClick={onClose} style={{ justifyContent: 'center', alignItems: 'center' }}>
      <div className="glass-card" onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: '350px', padding: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>{t.requestCallback}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              type="text" 
              placeholder="Your Name" 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
              required 
            />
          </div>
          <div className="form-group">
            <input 
              type="tel" 
              placeholder="Phone Number" 
              value={formData.phone} 
              onChange={e => setFormData({...formData, phone: e.target.value})} 
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Request</button>
          {status && <p style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem', color: '#22c55e' }}>{status}</p>}
        </form>
        <button onClick={onClose} className="btn-secondary" style={{ width: '100%', marginTop: '1rem', background: 'transparent', border: '1px solid var(--glass-border)' }}>Close</button>
      </div>
    </div>
  );
};

export default CallBackModal;
