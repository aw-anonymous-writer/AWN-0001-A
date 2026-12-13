document.addEventListener('DOMContentLoaded', () => {
  const ham = document.querySelector('.hamburger');
  const overlay = document.querySelector('.menu-overlay');
  if (ham && overlay) {
    ham.addEventListener('click', () => {
      ham.classList.toggle('active');
      overlay.classList.toggle('active');
    });
    overlay.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        ham.classList.remove('active');
        overlay.classList.remove('active');
      });
    });
  }

  // Particle trail
  const canvas = document.getElementById('trail');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: 0, y: 0 };

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    for (let i = 0; i < 2; i++) {
      particles.push({
        x: mouse.x,
        y: mouse.y,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        life: 1,
        size: Math.random() * 3 + 1
      });
    }
  });

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.012;
      if (p.life <= 0) {
        particles.splice(i, 1);
        return;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(196, 181, 253, ${p.life * 0.5})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
});