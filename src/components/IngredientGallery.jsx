import { useEffect, useRef, useState } from 'react';

// To change a photo, replace the file in public/assets and keep the same name.
const PHOTOS = [
  ['turmeric', 'Fresh turmeric roots beside a bowl of turmeric powder'],
  ['spice-market', 'Ground spices in bowls at a market stall'],
  ['fresh-leaves', 'Close-up of fresh green leaves'],
  ['herbal-pellets', 'Small white pellets and an amber bottle on a green leaf'],
  ['capsules', 'Capsules, a golden spoon and powders on a green surface'],
];

export default function IngredientGallery() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  // Start the reveal animation when the photos scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`gallery ${shown ? 'is-shown' : ''}`}>
      {PHOTOS.map(([name, description], i) => (
        <figure key={name} className={name} style={{ '--i': i }}>
          <img src={`assets/${name}.webp`} alt={description} loading="lazy" />
        </figure>
      ))}
    </div>
  );
}
