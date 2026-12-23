import { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmplitude: number;
  swaySpeed: number;
  phase: number;
  opacity: number;
  isCrystal: boolean;
  rotation: number;
  rotationSpeed: number;
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rotation: number,
  opacity: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
  ctx.lineWidth = Math.max(1, radius * 0.16);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.moveTo(0, -radius * 0.55);
    ctx.lineTo(-radius * 0.25, -radius * 0.78);
    ctx.moveTo(0, -radius * 0.55);
    ctx.lineTo(radius * 0.25, -radius * 0.78);
    ctx.stroke();
  }

  ctx.restore();
}

function createFlake(width: number, height: number, randomY: boolean): Snowflake {
  const isCrystal = Math.random() < 0.28;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20,
    radius: isCrystal ? 5 + Math.random() * 6 : 1.5 + Math.random() * 3.5,
    speedY: 0.6 + Math.random() * 1.4,
    swayAmplitude: 0.3 + Math.random() * 0.9,
    swaySpeed: 0.008 + Math.random() * 0.015,
    phase: Math.random() * Math.PI * 2,
    opacity: isCrystal ? 0.45 + Math.random() * 0.45 : 0.35 + Math.random() * 0.55,
    isCrystal,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.015,
  };
}

/**
 * Fullscreen non-interactive snowfall overlay rendered on a 2D canvas.
 */
export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakeCount = Math.min(110, Math.max(45, Math.floor((width * height) / 18000)));
    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () =>
      createFlake(width, height, true)
    );

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let animationId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.swaySpeed;
        f.y += f.speedY;
        f.x += Math.sin(f.phase) * f.swayAmplitude;
        f.rotation += f.rotationSpeed;

        if (f.y > height + 20) {
          flakes[i] = createFlake(width, height, false);
          continue;
        }
        if (f.x > width + 20) f.x = -20;
        else if (f.x < -20) f.x = width + 20;

        if (f.isCrystal) {
          drawCrystal(ctx, f.x, f.y, f.radius, f.rotation, f.opacity);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 500,
      }}
    />
  );
}
