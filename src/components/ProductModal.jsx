import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';

export default function ProductModal({ product, onClose, onConfirm }) {
  const [selectedColor, setSelectedColor] = React.useState(product?.colors?.[0] ?? '');
  const [selectedSize, setSelectedSize] = React.useState(product?.sizes?.[0] ?? '');
  const [quantity, setQuantity] = React.useState(1);
  const { addItem } = useCart();

  useEffect(() => {
    setSelectedColor(product?.colors?.[0] ?? '');
    setSelectedSize(product?.sizes?.[0] ?? '');
    setQuantity(1);
  }, [product]);

  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <div className="modal-content">
          <div className="modal-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="modal-body">
            <h2>{product.name}</h2>
            <p className="price">₹{product.price}</p>

            <label className="form-label">Color</label>
            <div className="choices">
              {product.colors.map((color) => (
                <button
                  key={color}
                  className={`choice ${selectedColor === color ? 'active' : ''}`}
                  onClick={() => setSelectedColor(color)}
                >
                  {color}
                </button>
              ))}
            </div>

            <label className="form-label">Size</label>
            <div className="choices">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`choice ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>

            <label className="form-label" htmlFor="qty">Quantity</label>
            <input
              id="qty"
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            />

            <button
              className="btn btn-primary w-100"
              onClick={() => onConfirm({ color: selectedColor, size: selectedSize, quantity })}
            >
              Checkout on WhatsApp
            </button>
            <button
              className="btn w-100"
              onClick={() => {
                addItem({
                  productId: product.id,
                  name: product.name,
                  price: product.price,
                  color: selectedColor,
                  size: selectedSize,
                  quantity,
                  image: product.image
                });
                onClose();
              }}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


