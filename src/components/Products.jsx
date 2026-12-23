import { useState } from 'react';
import { PRODUCTS } from '../data';
import ProductCard from './ProductCard';

export function Featured({ onAdd }) {
  return (
    <section id="featured">
      <div className="head"><h2>Featured products</h2><a className="btn" href="#shop">View all</a></div>
      <div className="grid">
        {PRODUCTS.map((p) => <ProductCard key={p.id} product={p} onAdd={onAdd} />)}
      </div>
    </section>
  );
}

export function Collections({ onAdd }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const text = query.trim().toLowerCase();
  const results = PRODUCTS.filter(
    (p) => (category === 'All' || p.category === category) && (p.name + p.category + p.ingredients).toLowerCase().includes(text)
  );

  return (
    <section id="shop">
      <div className="head">
        <h2>Our collections</h2>
        <div style={{ width: 'min(360px,100%)' }}>
          <input id="q" type="search" placeholder="Search products" aria-label="Search products"
            value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      <div className="row" style={{ margin: '0 0 28px' }}>
        {['All', ...PRODUCTS.map((p) => p.category)].map((c) => (
          <button key={c} className={`btn ${c === category ? 'solid' : ''}`} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {results.length
          ? results.map((p) => <ProductCard key={p.id} product={p} onAdd={onAdd} />)
          : <p>No products match. Try another word or choose All.</p>}
      </div>
    </section>
  );
}
