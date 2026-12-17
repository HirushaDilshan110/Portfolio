const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

const seen = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('show'); seen.unobserve(e.target); }
}), { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => seen.observe(el));

const bar = document.getElementById('progress');
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${scrollY / max})`;
  if (!calm && scrollY < innerHeight) {
    document.querySelector('.giant').style.translate = `0 ${scrollY * 0.3}px`;
    document.querySelector('.rings').style.translate = `0 ${scrollY * 0.15}px`;
  }
}, { passive: true });

// GSAP is optional: the page still works if the CDN is unreachable
if (window.gsap && !calm) {
  gsap.from('.giant', { opacity: 0, scale: 1.2, duration: 1.4, delay: 1, ease: 'power4.out' });
  gsap.from('.intro, .pitch', { opacity: 0, y: 30, duration: 0.8, delay: 1.6, stagger: 0.15 });
  addEventListener('mousemove', e => {
    const x = e.clientX / innerWidth - 0.5;
    gsap.to('.giant', { x: x * -40, duration: 1 });
    gsap.to('.rings', { x: x * 25, duration: 1 });
  });
}

const cursor = document.getElementById('cursor');
addEventListener('mousemove', e => {
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  cursor.classList.toggle('big', !!e.target.closest('a, button'));
});

const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let dots = [];
function size() {
  canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
  dots = Array.from({ length: 50 }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.6 + 0.4, v: Math.random() * 0.3 + 0.1 }));
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(140,245,166,.5)';
  for (const d of dots) {
    d.y = d.y < 0 ? canvas.height : d.y - d.v;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill();
  }
  if (!calm) requestAnimationFrame(draw);
}
addEventListener('resize', size);
size(); draw();
