import React, { useState, useEffect } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const ShopGallery = () => {
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE_URL}/api/shop-photos`)
            .then(res => res.json())
            .then(data => {
                setPhotos(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching shop photos:', err);
                setLoading(false);
            });
    }, []);

    if (loading) return (
        <section className="shop-gallery" style={{ padding: '4rem 0', textAlign: 'center' }}>
            <p>Loading gallery...</p>
        </section>
    );

    return (
        <section className="shop-gallery experience-section" style={{ background: '#fdfbf7', minHeight: '400px' }}>
            <div className="container">
                <div className="reveal active" style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Our <span className="italic">Establishment</span></h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
                        Step into our showroom and witness our extensive collection of premium boutique products first-hand.
                    </p>
                </div>

                {photos.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem', opacity: 0.5 }}>
                        <p>No photos have been uploaded to the gallery yet.</p>
                        <p style={{ fontSize: '0.9rem' }}>Admins can add photos via the Admin Dashboard.</p>
                    </div>
                ) : (
                    <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
                        gap: '2rem',
                        marginBottom: '4rem'
                    }}>
                        {photos.map((photo, index) => (
                            <div key={photo.id || index} className="reveal active" style={{ 
                                borderRadius: '24px', 
                                overflow: 'hidden', 
                                aspectRatio: '4/3',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                                transition: 'transform 0.4s ease'
                            }}>
                                <img 
                                    src={photo.imageUrl} 
                                    alt={`Shop ${index + 1}`} 
                                    style={{ 
                                        width: '100%', 
                                        height: '100%', 
                                        objectFit: 'cover',
                                        display: 'block'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.parentElement.style.transform = 'scale(1.02)'}
                                    onMouseLeave={(e) => e.currentTarget.parentElement.style.transform = 'scale(1)'}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default ShopGallery;
