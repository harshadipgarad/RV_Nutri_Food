import { PRODUCTS, formatPrice } from '../data';

export const orderText = (cart) =>
  'Hello RV NutriFoods, I would like to order: ' +
  Object.keys(cart).filter((id) => PRODUCTS[id]).map((id) => `${PRODUCTS[id].name} × ${cart[id]}`).join(', ');

export default function Bag({ cart, changeCart, setPanel, onWhatsApp }) {
  const ids = Object.keys(cart).filter((id) => PRODUCTS[id]);
  if (!ids.length) {
    return (<><h2>Your bag is empty</h2><p className="lead">Add a product to get started.</p></>);
  }

  const subtotal = ids.reduce((sum, id) => sum + PRODUCTS[id].price * cart[id], 0);
  const shipping = subtotal >= 1999 ? 0 : 120;

  return (
    <>
      <h2>Your bag</h2>
      {ids.map((id) => (
        <div className="line" key={id}>
          <span>{PRODUCTS[id].name}<br /><small>{formatPrice(PRODUCTS[id].price)}</small></span>
          <span className="qty">
            <button className="btn" aria-label="Remove one" onClick={() => changeCart(id, -1)}>−</button>
            {cart[id]}
            <button className="btn" aria-label="Add one" onClick={() => changeCart(id, 1)}>+</button>
          </span>
        </div>
      ))}
      <div className="line"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
      <div className="line"><span>Shipping</span><span>{shipping ? formatPrice(shipping) : 'Free'}</span></div>
      <div className="line"><b>Total (sample prices)</b><b>{formatPrice(subtotal + shipping)}</b></div>
      <div className="row">
        <button className="btn solid" onClick={() => setPanel({ type: 'checkout' })}>Checkout</button>
        <button className="btn" onClick={() => onWhatsApp(orderText(cart))}>Order on WhatsApp</button>
      </div>
    </>
  );
}
