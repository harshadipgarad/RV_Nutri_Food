import { useEffect, useState } from 'react';
import './site.css';
import { PRODUCTS, WA_NUMBER } from './data';
import useStored from './useStored';
import useScrollEffects from './useScrollEffects';
import Intro from './components/Intro';
import Header from './components/Header';
import Hero from './components/Hero';
import { Featured, Collections } from './components/Products';
import About from './components/About';
import BottleFeature from './components/BottleFeature';
import { ProductInfo, Ingredients, DailyRitual, Life, Why, Reviews } from './components/Content';
import Letters from './components/Letters';
import Footer from './components/Footer';
import ProductPage from './components/ProductPage';
import Panel from './components/Panel';

export default function App() {
  const [cart, setCart] = useStored('rvCart', {});
  const [panel, setPanel] = useState(null); // which side panel is open
  const [hash, setHash] = useState(location.hash);

  useScrollEffects();

  useEffect(() => {
    const onHashChange = () => setHash(location.hash);
    addEventListener('hashchange', onHashChange);
    return () => removeEventListener('hashchange', onHashChange);
  }, []);

  const match = hash.match(/^#p\/(\d+)$/);
  const product = match ? PRODUCTS[match[1]] : null;

  useEffect(() => {
    document.body.style.overflow = product ? 'hidden' : '';
  }, [product]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !panel && product) location.hash = 'shop';
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [panel, product]);

  // Change the quantity of one product in the bag
  const changeCart = (id, amount) =>
    setCart((old) => {
      const next = { ...old, [id]: (old[id] || 0) + amount };
      if (next[id] < 1) delete next[id];
      return next;
    });

  const addToCart = (id, amount = 1) => {
    changeCart(id, amount);
    setPanel({ type: 'bag' });
  };

  const whatsApp = (message) => {
    if (WA_NUMBER) {
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      return;
    }
    if (product) location.hash = 'shop';
    setPanel({ type: 'whatsapp', message });
  };

  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <>
      <Intro />
      <Header count={count} onPanel={setPanel} />
      <main>
        <Hero />
        <Featured onAdd={addToCart} />
        <About />
        <Collections onAdd={addToCart} />
        <BottleFeature />
        <ProductInfo />
        <Ingredients />
        <DailyRitual />
        <Life />
        <Why onWhatsApp={whatsApp} />
        <Reviews />
        <Letters />
      </main>
      <Footer onPanel={setPanel} onWhatsApp={whatsApp} />
      <button id="wa" className="btn solid" onClick={() => whatsApp('Hello RV NutriFoods, I would like to know more about your products.')}>
        WhatsApp
      </button>
      {product && <ProductPage key={product.id} product={product} onAdd={addToCart} />}
      <Panel panel={panel} setPanel={setPanel} cart={cart} changeCart={changeCart} onWhatsApp={whatsApp} />
    </>
  );
}
