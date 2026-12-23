import IngredientGallery from './IngredientGallery';

export function ProductInfo() {
  return (
    <section>
    <h2>What each product page tells you</h2>
    <div className="tiles" style={{ marginTop: '32px' }}>
    <div>
    <h3>Clear ingredients</h3>
    <p className="muted">The ingredient list and amount per serving, so you can compare.</p>
    </div>
    <div>
    <h3>Simple directions</h3>
    <p className="muted">Serving size, preparation and storage.</p>
    </div>
    <div>
    <h3>Allergen awareness</h3>
    <p className="muted">Check the label. If you are pregnant, on medicine or managing a condition, ask your doctor first.</p>
    </div>
    </div>
    </section>
  );
}

export function Ingredients() {
  return (
    <section className="ingredient-story" id="ingredients">
    <div className="ingredient-intro">
    <div>
    <p className="muted" style={{ letterSpacing: '.16em', fontSize: '11px', textTransform: 'uppercase', marginBottom: '18px' }}>A closer look at what goes in</p>
    <h2>Good ingredients deserve a little more attention.</h2>
    </div>
    <p>From plant-based nutrition to familiar botanicals, every ingredient has a purpose. Explore the ingredient families we are interested in, and look for the confirmed formula, quantities and allergen details on each final product label.</p>
    </div>
    <IngredientGallery />
    <div className="ingredient-grid">
    <article className="ingredient-item">
    <span className="ingredient-no">01 — PLANT PROTEIN</span>
    <h3>Pea & rice protein</h3>
    <p>Plant-derived protein sources often used together to create a versatile protein blend. Check the final label for the exact source and protein per serving.</p>
    </article>
    <article className="ingredient-item">
    <span className="ingredient-no">02 — GREEN BOTANICALS</span>
    <h3>Moringa & amla</h3>
    <p>Recognisable botanicals valued in food traditions. The final product page should explain the form used and the amount included.</p>
    </article>
    <article className="ingredient-item">
    <span className="ingredient-no">03 — DAILY GREENS</span>
    <h3>Wheatgrass & spirulina</h3>
    <p>Green ingredients that can be part of a varied diet. Review the ingredient list and serving guidance before use.</p>
    </article>
    <article className="ingredient-item">
    <span className="ingredient-no">04 — WARM SPICES</span>
    <h3>Ginger & cinnamon</h3>
    <p>Familiar kitchen ingredients that bring a distinctive flavour profile to thoughtfully designed blends.</p>
    </article>
    </div>
    <p className="ingredient-note">Ingredient examples are editorial concepts, not a confirmed RV NutriFoods formula or a health claim. Final ingredients, quantities, nutrition values and allergen statements must be verified against the actual product formulation and packaging before publishing or selling.</p>
    </section>
  );
}

export function DailyRitual() {
  return (
    <section id="daily-ritual" className="dark">
    <h2>Made to be part of your day.</h2>
    <div className="tiles" style={{ marginTop: '40px' }}>
    <div>
    <h3>1. Know what is inside</h3>
    <p>Read the ingredients, serving size, nutrition information and allergens.</p>
    </div>
    <div>
    <h3>2. Prepare it mindfully</h3>
    <p>Follow the preparation and storage instructions on the label.</p>
    </div>
    <div>
    <h3>3. Find your rhythm</h3>
    <p>Pick a time that fits your schedule and keep it simple.</p>
    </div>
    </div>
    </section>
  );
}

export function Life() {
  return (
    <section className="life">
    <div className="pic">
    <img className="px" src="assets/rv-nutrifoods-bottle-cutout.webp" alt="Jar and stone detail" style={{ objectPosition: '50% 75%' }} />
    <p>A calmer way to choose what you take every day.</p>
    </div>
    <div className="pic">
    <img className="px" src="assets/rv-nutrifoods-bottle-cutout.webp" alt="Botanical detail" style={{ objectPosition: '50% 15%' }} />
    </div>
    </section>
  );
}

export function Why({ onWhatsApp }) {
  return (
    <section id="why" className="split">
    <h2>Why RV NutriFoods</h2>
    <div>
    <p className="lead" style={{ margin: '0' }}>Information you can check, straightforward directions, and a person to ask when you need help with a product or order.</p>
    <div className="row">
    <button className="btn" onClick={() => onWhatsApp('Hello RV NutriFoods, I have a question about your products.')}>Ask on WhatsApp</button>
    </div>
    </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section style={{ borderTop: '1px solid var(--l)', textAlign: 'center' }}>
    <h2>From our customers</h2>
    <p className="muted">Genuine reviews will appear here once collected.</p>
    </section>
  );
}
