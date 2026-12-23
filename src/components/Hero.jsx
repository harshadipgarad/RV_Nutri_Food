import { BOTTLE } from '../data';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div>
        <h1>Elevate your everyday nutrition.</h1>
        <p className="lead">Discover a thoughtful approach to nutrition with RV NutriFoods.</p>
        <div className="row">
          <a className="btn solid" href="#shop">Shop now</a>
          <a className="btn" href="#featured">Explore products</a>
        </div>
      </div>
      <div className="pic">
        <img src={BOTTLE} alt="RV NutriFoods nutrition bottle with official brand label" />
      </div>
    </section>
  );
}
