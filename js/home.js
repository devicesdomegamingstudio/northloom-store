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
