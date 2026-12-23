import { formatPrice } from '../data';

export default function ProductCard({ product, onAdd }) {
  const { id, images, name, category, desc, price, size } = product;

  return (
    <article className="card">
      <a className="pic" href={`#p/${id}`}><img src={images[0]} alt={name} loading="lazy" /></a>
      <p className="muted">{category}</p>
      <h3>{name}</h3>
      <p className="muted">{desc}</p>
      <div className="price"><span>{formatPrice(price)} (sample)</span><span>{size}</span></div>
      <div className="row">
        <button className="btn solid" onClick={() => onAdd(id)}>Add to cart</button>
        <a className="btn" href={`#p/${id}`}>View product</a>
      </div>
    </article>
  );
}
