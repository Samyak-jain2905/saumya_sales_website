import React, { useState, useEffect } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
import { useInquiry } from '../context/InquiryContext';
import { useAuth } from '../context/AuthContext';
import PriceTierTable from './PriceTierTable';

const ProductCatalog = () => {
  const { addToInquiry } = useInquiry();
  const { isLoggedIn } = useAuth();
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    size: ''
  });
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.size) params.append('size', filters.size);

    try {
      const response = await fetch(`${API_BASE_URL}/api/products?${params.toString()}`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <section id="catalog" className="catalog-section">
      <div className="container">
        <h2 className="section-title">Product Catalog</h2>

        {isLoggedIn && <p style={{ color: 'var(--secondary)', textAlign: 'center', marginBottom: '2rem', fontWeight: 'bold' }}>✓ You are viewing Wholesale Pricing</p>}

        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="filter-group">
            <label>Category</label>
            <select name="category" value={filters.category} onChange={handleFilterChange}>
              <option value="">All Collections</option>
              <option value="Crockery">Boutique Crockery</option>
              <option value="Plastic">Premium Plastics</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Budget Limit</label>
            <input 
              type="number" 
              name="maxPrice" 
              placeholder="Up to ₹0.00" 
              value={filters.maxPrice} 
              onChange={handleFilterChange} 
            />
          </div>
          <div className="filter-group">
            <label>Specifications</label>
            <input 
              type="text" 
              name="size" 
              placeholder="Size, Capacity, etc." 
              value={filters.size} 
              onChange={handleFilterChange} 
            />
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <p style={{ textAlign: 'center', padding: '5rem' }}>Curating products...</p>
        ) : (
          <div className="product-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image-wrapper">
                  <img src={product.imageUrl} alt={product.name} className="product-image" />
                  {isLoggedIn && <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem' }} className="wholesale-badge">Wholesale Rate</div>}
                </div>
                
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                  
                  <div className="product-specs">
                    <div className="spec-item">
                      <span className="spec-label">MOQ</span>
                      <span className="spec-value">{product.moq} Units</span>
                    </div>
                    <div className="spec-item">
                      <span className="spec-label">Size</span>
                      <span className="spec-value">{product.size}</span>
                    </div>
                    {product.material && (
                      <div className="spec-item">
                        <span className="spec-label">Material</span>
                        <span className="spec-value">{product.material}</span>
                      </div>
                    )}
                  </div>

                  <div className="product-price-row">
                    <div className="price-container">
                      <div className="price-main">
                        <small>₹</small>{isLoggedIn ? product.wholesalePrice : product.price}
                      </div>
                      {isLoggedIn && (
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                          Retail: ₹{product.price}
                        </div>
                      )}
                    </div>
                    {isLoggedIn && <div style={{ color: 'var(--primary)', fontSize: '0.7rem', fontWeight: '800' }}>{product.priceTiers?.length || 0} TIERS</div>}
                  </div>
                </div>

                <button 
                  onClick={() => addToInquiry(product)}
                  className="add-to-inquiry-btn"
                >
                  Add to Inquiry <span>→</span>
                </button>
              </div>
            ))}
          </div>
        )}
        {!loading && products.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No products found matching your filters.</p>
        )}
      </div>
    </section>
  );
};

export default ProductCatalog;
