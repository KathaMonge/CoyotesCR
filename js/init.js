document.addEventListener('DOMContentLoaded', function () {

  Vitra.theme.init({ defaultTheme: 'neon', persist: true });

  Vitra.ripple.init();

  Vitra.tooltip.init();

  Vitra.spotlight.init();

  Vitra.particles.spawn(15, {
    color: 'oklch(0.8 0.2 155)',
    size: 5,
    container: '#hero'
  });

  Vitra.particles.spawn(10, {
    color: 'oklch(0.8 0.2 45)',
    size: 4,
    container: '#hero'
  });

  Vitra.reveal.init({
    selector: '.vitra-reveal',
    threshold: 0.12,
    stagger: 120
  });

  console.log('[Vitra] Particles active:', Vitra.particles.limits().active);

});
