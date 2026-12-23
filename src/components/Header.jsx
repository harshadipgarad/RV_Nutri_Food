import { LOGO } from '../data';

const LINKS = [
  ['featured', 'Featured'], ['shop', 'Collections'], ['about', 'Our story'], ['ingredients', 'Ingredients'],
  ['daily-ritual', 'Routine'], ['letters', 'Letters'], ['contact', 'Contact'],
];

export default function Header({ count, onPanel }) {
  const search = () => {
    location.hash = 'shop';
    setTimeout(() => document.getElementById('q').focus(), 400);
  };

  return (
    <>
      <div id="bar">Complimentary shipping on orders from ₹1,999</div>
      <nav>
        <a href="#home"><img src={LOGO} alt="RV NutriFoods" /></a>
        <div className="links">
          {LINKS.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
        <div className="acts">
          <button onClick={search}>Search</button>
          <button onClick={() => onPanel({ type: 'account' })}>Account</button>
          <button onClick={() => onPanel({ type: 'bag' })}>Bag (<span id="n">{count}</span>)</button>
        </div>
      </nav>
    </>
  );
}
