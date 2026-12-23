import { useState } from 'react';
import { PRODUCTS, formatPrice } from '../data';
import ProductCard from './ProductCard';

export default function ProductPage({ product, onAdd }) {
  const [quantity, setQuantity] = useState(1);
  const [image, setImage] = useState(product.images[0]);
  const details = [
    ['Ingredients', product.ingredients],
    ['Nutritional information', product.nutrition],
    ['Serving size', product.serving],
    ['Directions for use', product.directions],
  ];

  return (
    <div id="pd">
      <a className="btn" href="#shop">Back to products</a>
      <div className="split">
        <div>
          <div className="pic main"><img src={image} alt={product.name} /></div>
          {product.images.length > 1 && (
            <div className="thumbs">
              {product.images.map((src) => <img key={src} src={src} alt="View" onClick={() => setImage(src)} />)}
            </div>
          )}
        </div>
        <div>
          <p className="muted">{product.category}</p>
          <h2>{product.name}</h2>
          <p className="lead">{product.desc}</p>
          <p className="price"><span>{formatPrice(product.price)} (sample)</span><span>{product.size}</span></p>
          <div className="row">
            <span className="qty">
              <button className="btn" aria-label="Less" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
              <b>{quantity}</b>
              <button className="btn" aria-label="More" onClick={() => setQuantity((q) => q + 1)}>+</button>
            </span>
            <button className="btn solid" onClick={() => onAdd(product.id, quantity)}>Add to cart</button>
          </div>
          {details.map(([title, value], i) => (
            <details key={title} open={i === 0}><summary>{title}</summary><p>{value}</p></details>
          ))}
        </div>
      </div>
      <h2 style={{ marginBottom: 28 }}>Related products</h2>
      <div className="grid">
        {PRODUCTS.filter((p) => p !== product).map((p) => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
      </div>
    </div>
  );
}
