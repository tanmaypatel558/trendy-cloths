import React from 'react';

export default function ProductCard({ product, onBuy }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-bottom">
          <span className="product-price">₹{product.price}</span>
          <button className="btn btn-primary" onClick={() => onBuy(product)}>
            Buy now
          </button>
        </div>
      </div>
    </div>
  );
}


