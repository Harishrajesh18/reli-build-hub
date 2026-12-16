import { RefObject, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const scrollState = { velocity: 0, scroll: 0 };

let lenis: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;

export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined' || prefersReducedMotion || lenis) {
    return () => {};
  }

  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
  });

  lenis.on('scroll', (instance: Lenis) => {
    scrollState.velocity = instance.velocity;
    scrollState.scroll = instance.scroll;
    ScrollTrigger.update();
  });

  tickerCallback = (time: number) => {
    lenis?.raf(time * 1000);
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  return () => {
    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback);
      tickerCallback = null;
    }
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToTarget(target: string | HTMLElement) {
  const el =
    typeof target === 'string'
      ? document.querySelector<HTMLElement>(target)
      : target;
  if (!el) return;

  if (lenis) {
    lenis.scrollTo(el, {
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }
}

export function useHeroIntro(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (prefersReducedMotion || !scope.current) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .from('[data-hero-line] > span', {
          yPercent: 115,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.08,
        })
        .from(
          '[data-hero-fade]',
          {
            autoAlpha: 0,
            y: 20,
            duration: 0.9,
            ease: 'expo.out',
            stagger: 0.06,
          },
          '-=0.75'
        );
    }, scope);

    return () => ctx.revert();
  }, [scope]);
}

export function useReveals(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (prefersReducedMotion || !scope.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'expo.out',
          delay: parseFloat(el.dataset.delay || '0'),
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        const spans = el.querySelectorAll('.w > span');
        if (!spans.length) return;
        gsap.from(spans, {
          yPercent: 115,
          duration: 0.95,
          ease: 'expo.out',
          stagger: 0.04,
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, scope);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [scope]);
}

export { gsap, ScrollTrigger };
