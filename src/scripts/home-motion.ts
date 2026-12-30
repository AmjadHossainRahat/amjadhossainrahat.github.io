const allow = matchMedia('(prefers-reduced-motion: no-preference)');
const desktop = matchMedia('(min-width: 900px) and (pointer: fine)');
let dispose: (() => void) | undefined;
let generation = 0;

function teardown() {
  generation += 1;
  dispose?.();
  dispose = undefined;
}

async function mount() {
  teardown();
  if (!allow.matches) return;
  const current = generation;
  const animations = new Set<Animation>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const animation = target.animate(
          [{ transform: 'translateY(8px)' }, { transform: 'translateY(0)' }],
          {
            duration: 450,
            easing: 'cubic-bezier(.2,.8,.2,1)',
          },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
        const flow = target.querySelector('.diagram-flow');
        if (flow) {
          const pulse = flow.animate(
            [
              { strokeDasharray: '6 5', strokeDashoffset: 33 },
              { strokeDasharray: '6 5', strokeDashoffset: 0 },
            ],
            { duration: 850 },
          );
          animations.add(pulse);
          pulse.onfinish = () => animations.delete(pulse);
        }
      }
    },
    { threshold: 0.2 },
  );
  document
    .querySelectorAll('[data-reveal]')
    .forEach((element) => observer.observe(element));
  const stop = () => {
    observer.disconnect();
    animations.forEach((animation) => animation.cancel());
  };
  dispose = stop;
  if (!desktop.matches) return;
  try {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    if (generation !== current) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.to('.knife', {
        y: 24,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.fromTo(
        '.stages',
        { '--thread-fill': '0%' },
        {
          '--thread-fill': '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.stages',
            start: 'top 95%',
            end: 'bottom 65%',
            scrub: true,
          },
        },
      );
    });
    dispose = () => {
      context.revert();
      stop();
    };
  } catch {
    // Native HTML and CSS already show the finished composition.
  }
}

for (const query of [allow, desktop])
  query.addEventListener('change', () => {
    void mount();
  });
window.addEventListener('pagehide', teardown);
window.addEventListener('pageshow', (event) => {
  if (event.persisted) void mount();
});

// Let the first paint and hero assets finish before starting decorative motion.
function startAfterPaint() {
  if (!allow.matches) return;
  requestAnimationFrame(() => {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        void mount();
      });
    } else {
      setTimeout(() => {
        void mount();
      }, 120);
    }
  });
}

if (document.readyState === 'complete') startAfterPaint();
else window.addEventListener('load', startAfterPaint, { once: true });
