import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

function initReveal() {
  gsap.registerPlugin(ScrollTrigger);

  const groups = new Map<Element | null, HTMLElement[]>();
  document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
    const parent = el.closest('[data-stagger]');
    const list = groups.get(parent) ?? [];
    list.push(el);
    groups.set(parent, list);
  });

  for (const [parent, els] of groups) {
    if (parent) {
      // stagger sulle card: 100ms l'una dall'altra (reference)
      gsap.to(els, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: parent, start: 'top 82%', once: true },
      });
    } else {
      els.forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    }
  }
}

function initLenis() {
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });

  const raf = (time: number) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  lenis.on('scroll', ScrollTrigger.update);

  // ancore con offset della navbar (REALE: 4.5rem)
  const navH = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.5;
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -navH });
      history.replaceState(null, '', id);
    });
  });

  // arrivo da un'altra pagina con l'ancora nell'URL (es. /#contact dalla navbar):
  // Lenis parte da 0, quindi il salto va rifatto una volta montato.
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) {
      requestAnimationFrame(() =>
        lenis.scrollTo(target as HTMLElement, { offset: -navH, immediate: true }),
      );
    }
  }

  return lenis;
}

export function initMotion() {
  document.documentElement.classList.remove('no-js');

  if (reduced.matches) {
    // nessuno smooth scroll, nessun reveal: il CSS mostra già tutto
    return;
  }

  initReveal();
  initLenis();
}
