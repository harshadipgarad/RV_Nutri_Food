import { useEffect } from 'react';

// Scroll animations. GSAP is loaded from index.html.
export default function useScrollEffects() {
  useEffect(() => {
    const { gsap, ScrollTrigger } = window;
    if (!gsap || !ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const from = (target, values, trigger) =>
        gsap.from(target, { ...values, duration: 0.9, ease: 'power2.out', scrollTrigger: { trigger, start: 'top 80%', once: true } });

      gsap.from('.hero>div:first-child>*', { y: 24, opacity: 0, stagger: 0.12, duration: 0.9, delay: location.hash ? 0 : 2.1 });
      from('#featured .card', { y: 30, opacity: 0, stagger: 0.1 }, '#featured .grid');
      from('.life .pic', { clipPath: 'inset(12% 0 0 0)', stagger: 0.15 }, '.life');
      gsap.utils.toArray('.px').forEach((image) =>
        gsap.fromTo(image, { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: 'none', scrollTrigger: { trigger: image.parentNode, scrub: true } })
      );
    });

    return () => context.revert();
  }, []);
}
