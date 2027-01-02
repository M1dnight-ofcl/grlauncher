import { useEffect, useRef } from 'react';

interface WarpedBackgroundProps {
  src: string;
}

export default function WarpedBackground({ src }: WarpedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let alive = true;
    let raf = 0;

    const img = new Image();
    img.src = src;
    imgRef.current = img;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, canvas.offsetWidth);
      const h = Math.max(1, canvas.offsetHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const draw = () => {
      if (!alive) return;
      const image = imgRef.current;
      const c = canvasRef.current;
      if (!c || !image || !image.complete || image.naturalWidth === 0) {
        raf = requestAnimationFrame(draw);
        return;
      }
      const w = c.width;
      const h = c.height;
      const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
      const srcW = w / scale;
      const srcH = h / scale;
      const srcX = (image.naturalWidth - srcW) / 2;
      const srcY = (image.naturalHeight - srcH) / 2;

      ctx.clearRect(0, 0, w, h);
      const t = performance.now() / 1000;
      const amp = 10;
      const freq = 0.006;
      const speed = 0.5;
      const band = 4;
      for (let y = 0; y < h; y += band) {
        const srcYBand = srcY + (y / h) * srcH;
        const srcHBand = (band / h) * srcH;
        const offset = amp * Math.sin(y * freq + t * speed);
        ctx.drawImage(image, srcX, srcYBand, srcW, srcHBand, offset, y, w, band + 1);
      }
      raf = requestAnimationFrame(draw);
    };

    img.onload = () => {
      if (alive) raf = requestAnimationFrame(draw);
    };

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [src]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        filter: 'blur(12px)',
        transform: 'scale(1.1)',
      }}
    />
  );
}
