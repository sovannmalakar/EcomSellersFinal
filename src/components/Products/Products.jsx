import React from 'react';
import { productData } from '../../data/mockData';

const Products = () => (
  <section className="page" id="page-products">
    <div className="page-header-row">
      <div>
        <h2 className="section-title">Products</h2>
        <p className="section-sub">Track performance across your entire catalog</p>
      </div>
      <div className="page-actions">
        <button className="btn-secondary"><i className="fas fa-sync-alt"></i> Sync Products</button>
        <button className="btn-primary"><i className="fas fa-plus"></i> Add Product</button>
      </div>
    </div>

    <div className="product-grid">
      {productData.map(p => (
        <div className="product-card" key={p.id}>
          <div className="product-thumb">{p.emoji}</div>
          <div className="product-asin">{p.asin}</div>
          <div className="product-name">{p.name}</div>
          <div className="product-stats">
            <div className="p-stat">
              <div className="p-stat-label">Revenue</div>
              <div className="p-stat-val">{p.revenue}</div>
            </div>
            <div className="p-stat">
              <div className="p-stat-label">Orders</div>
              <div className="p-stat-val">{p.orders}</div>
            </div>
            <div className="p-stat">
              <div className="p-stat-label">ACoS</div>
              <div className={`p-stat-val acos ${p.acosClass}`}>{p.acos}</div>
            </div>
            <div className="p-stat">
              <div className="p-stat-label">Rating</div>
              <div className="p-stat-val" style={{ color: '#f59e0b' }}>{p.rating}</div>
            </div>
          </div>
          <div className="product-footer">
            <span className="status-badge enabled">Active</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn-icon-sm"><i className="fas fa-chart-bar"></i></button>
              <button className="btn-icon-sm"><i className="fas fa-pen"></i></button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Products;
