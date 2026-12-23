import { useState } from 'react';
import { LOGO } from '../data';

export default function Intro() {
  const [done, setDone] = useState(false);
  if (done) return null;

  return (
    <div id="intro" onAnimationEnd={(e) => e.animationName === 'rvIntroExit' && setDone(true)}>
      <button className="btn skip" onClick={() => setDone(true)}>Skip intro</button>
      <img className="intro-mark" src={LOGO} alt="RV NutriFoods" />
      <span className="intro-rule" />
    </div>
  );
}
