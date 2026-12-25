import { useEffect, useRef } from 'react';

const createFlakes = (count) =>
  Array.from({ length: count }, () => {
    const depth = Math.random(); // 0 = far away, 1 = close
    return {
      x: Math.random(),
      y: Math.random(),
      radius: 0.8 + depth * 1.8,
      speed: 14 + depth * 26, // pixels per second
      sway: 6 + Math.random() * 14,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.2 + depth * 0.4,
    };
  });

const Snowfall = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const flakes = createFlakes(window.innerWidth < 768 ? 40 : 90);
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#fff';
      flakes.forEach((f) => {
        ctx.globalAlpha = f.opacity;
        ctx.beginPath();
        ctx.arc(f.x * width + Math.sin(time / 2500 + f.phase) * f.sway, f.y * height, f.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const tick = (time) => {
      // Cap the step so flakes don't jump after the tab was in the background.
      const seconds = Math.min((time - last) / 1000, 0.05);
      last = time;
      flakes.forEach((f) => {
        f.y += (f.speed * seconds) / height;
        if (f.y * height > height + f.radius) {
          f.y = -f.radius / height;
          f.x = Math.random();
        }
      });
      draw(time);
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || 1;
      height = canvas.clientHeight || 1;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(last);
    };

    // Visitors who ask their device for less motion get still snow.
    const start = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    resize();
    start();
    window.addEventListener('resize', resize);
    reducedMotion.addEventListener('change', start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      reducedMotion.removeEventListener('change', start);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />;
};

export default Snowfall;
