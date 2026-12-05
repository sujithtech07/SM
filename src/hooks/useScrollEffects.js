import { useEffect } from 'react';

/**
 * Coordinates smooth GPU-composited scroll reveals via IntersectionObserver
 * and provides a lightweight rAF parallax fallback when native CSS Scroll-Driven
 * Animations (view()) are not supported.
 */
export function useScrollEffects(enabled) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.documentElement.removeAttribute('data-reveal-ready');
      return undefined;
    }

    document.documentElement.setAttribute('data-reveal-ready', 'true');

    const targets = Array.from(document.querySelectorAll('[data-reveal]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-revealed');
      } else {
        observer.observe(el);
      }
    });

    // Parallax fallback only where native view() scroll-driven animations are unsupported
    const supportsScrollDriven =
      typeof CSS !== 'undefined' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    let rafId = 0;
    let onScroll = null;

    if (!supportsScrollDriven && enabled) {
      const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]'));
      const updateParallax = () => {
        rafId = 0;
        const vh = window.innerHeight || 800;
        for (const node of parallaxNodes) {
          const rect = node.getBoundingClientRect();
          if (rect.bottom < -60 || rect.top > vh + 60) continue;
          const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh + rect.height);
          const speed = Number(node.getAttribute('data-parallax')) || 18;
          const offset = Math.max(-speed, Math.min(speed, -progress * speed));
          node.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`);
        }
      };

      onScroll = () => {
        if (!rafId) {
          rafId = requestAnimationFrame(updateParallax);
        }
      };

      updateParallax();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (onScroll) {
        window.removeEventListener('scroll', onScroll);
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [enabled]);
}
