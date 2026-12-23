import { LOGO } from '../data';

const POLICIES = ['Shipping policy', 'Return policy', 'Privacy policy', 'Terms & conditions'];

export default function Footer({ onPanel, onWhatsApp }) {
  return (
    <footer id="contact">
      <div className="tiles">
        <div>
          <img src={LOGO} alt="RV NutriFoods" />
          <p>Nutrition and wellness products for your everyday routine.</p>
        </div>
        <div>
          <a href="#shop">Shop products</a>
          <a href="#about">Our story</a>
          <a href="#daily-ritual">How to use</a>
          <a href="#why">Why RV NutriFoods</a>
        </div>
        <div>
          {POLICIES.map((title) => (
            <button key={title} onClick={() => onPanel({ type: 'policy', title })}>{title}</button>
          ))}
        </div>
        <div>
          <p>Need help with a product or order?</p>
          <button onClick={() => onWhatsApp('Hello RV NutriFoods, I need help.')}>Contact us on WhatsApp</button>
        </div>
      </div>
      <p>© 2026 RV NutriFoods. All rights reserved.</p>
    </footer>
  );
}
