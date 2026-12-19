import { useEffect, useRef } from 'react';

const BrainWaveBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Track mouse
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Particle Network Configuration
    const particleCount = 80;
    const connectionDistance = 150;
    const mouseRadius = 200;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      alpha: number;
    }

    const particles: Particle[] = [];
    const colors = ['#FFE225', '#FFD700', '#FFB800', '#FF9500'];

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.3,
      });
    }

    let animationId: number;

    // Batched connection drawing: bucket line segments by opacity so the
    // whole network renders with a handful of strokes instead of thousands
    // of per-segment state changes.
    const alphaBuckets: string[][] = [];

    const animate = () => {
      // Clear with fade effect
      ctx.fillStyle = 'rgba(243, 244, 246, 0.25)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      // Update and draw particles
      particles.forEach((particle, i) => {
        // Mouse interaction - particles are attracted to mouse
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouseRadius && dist > 0) {
          const force = (mouseRadius - dist) / mouseRadius;
          particle.vx += (dx / dist) * force * 0.02;
          particle.vy += (dy / dist) * force * 0.02;
        }

        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Damping
        particle.vx *= 0.99;
        particle.vy *= 0.99;

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // Keep in bounds
        particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(canvas.height, particle.y));

        // Draw particle (cheap glow: larger soft-alpha arc, no shadowBlur —
        // shadowBlur forces expensive per-fill rasterization and janks the page)
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.alpha;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius * 3, 0, Math.PI * 2);
        ctx.globalAlpha = particle.alpha * 0.12;
        ctx.fill();

        // Collect connections into opacity buckets
        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx2 = particle.x - other.x;
          const dy2 = particle.y - other.y;
          const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);

          if (dist2 < connectionDistance) {
            const opacity = (1 - dist2 / connectionDistance) * 0.3;
            const bucketIndex = Math.min(3, Math.floor(opacity / 0.075));
            (alphaBuckets[bucketIndex] ??= []).push(
              `${particle.x},${particle.y},${other.x},${other.y}`
            );
          }
        }
      });

      // Stroke all connection buckets: 4 paths total per frame
      ctx.strokeStyle = '#C7A100';
      ctx.lineWidth = 0.5;
      for (let b = 0; b < alphaBuckets.length; b++) {
        const segs = alphaBuckets[b];
        if (!segs || segs.length === 0) continue;
        ctx.globalAlpha = 0.075 * (b + 0.5);
        ctx.beginPath();
        for (const seg of segs) {
          const [x1, y1, x2, y2] = seg.split(',');
          ctx.moveTo(Number(x1), Number(y1));
          ctx.lineTo(Number(x2), Number(y2));
        }
        ctx.stroke();
        segs.length = 0;
      }

      // Draw mouse glow
      const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 100);
      gradient.addColorStop(0, 'rgba(255, 226, 37, 0.1)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.globalAlpha = 1;
      ctx.fillRect(mouseX - 100, mouseY - 100, 200, 200);

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'linear-gradient(180deg, #F3F4F6 0%, #EDEFF3 50%, #F3F4F6 100%)' }}
    />
  );
};

export default BrainWaveBackground;
