// A small celebratory burst on interactive elements, respecting reduced motion.
document.addEventListener('click', event => {
  if (!event.target.closest('a, button') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 5; i++) {
    const spark = document.createElement('span');
    spark.className = 'click-spark';
    spark.textContent = i % 2 ? '✦' : '✳';
    spark.style.left = `${event.clientX}px`;
    spark.style.top = `${event.clientY}px`;
    const angle = i * Math.PI * 2 / 5;
    spark.style.setProperty('--x', `${Math.cos(angle) * 50}px`);
    spark.style.setProperty('--y', `${Math.sin(angle) * 50}px`);
    document.body.appendChild(spark);
    spark.addEventListener('animationend', () => spark.remove());
  }
});

// Category links remain usable even when animation is paused.
const track = document.getElementById('categoryTrack');
if (track) {
  const link = (c, i) => `<a class="category-pill category-color-${i % 5}" href="products.html?category=${encodeURIComponent(c.id)}"><span>✳</span> ${c.name} <b>↗</b></a>`;
  track.innerHTML = SHOP_CATEGORIES.map(link).join('');
}

// Respect reduced motion and let visitors pause the decorative hero video.
const heroVideo = document.getElementById('heroMotion');
const motionToggle = document.querySelector('.hero-motion-toggle');
if (heroVideo && motionToggle) {
  const updateMotion = () => {
    const paused = heroVideo.paused;
    motionToggle.textContent = paused ? '▶  PLAY MOTION' : '❚❚  PAUSE MOTION';
    motionToggle.setAttribute('aria-pressed', String(paused));
  };
  heroVideo.addEventListener('play', updateMotion);
  heroVideo.addEventListener('pause', updateMotion);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) heroVideo.pause();
  motionToggle.addEventListener('click', () => {
    if (heroVideo.paused) heroVideo.play().catch(updateMotion);
    else heroVideo.pause();
  });
  updateMotion();
}
