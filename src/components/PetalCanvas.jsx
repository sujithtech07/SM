import React, { useEffect, useRef } from 'react';

const ROSE_PALETTES = [
  ['#9E1928', '#C83244'],
  ['#B82234', '#E05768'],
  ['#D95A6B', '#F4A6B1'],
  ['#80111D', '#B12535'],
];

function createParticle(width, height, kind, mode = 'ambient') {
  const isBurst = mode === 'burst';
  const x = Math.random() * width;
  const y = isBurst
    ? -20 - Math.random() * (height * 0.65)
    : -16 - Math.random() * 60;

  if (kind === 'gold') {
    return {
      kind: 'gold',
      x,
      y: isBurst ? Math.random() * height * 0.9 : Math.random() * height,
      size: 1.8 + Math.random() * 2.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: isBurst ? 0.35 + Math.random() * 0.7 : -0.18 - Math.random() * 0.32,
      swayAmp: 0.3 + Math.random() * 0.5,
      swayFreq: 0.015 + Math.random() * 0.02,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.55,
      life: 0,
      maxLife: isBurst ? 420 + Math.random() * 220 : 500 + Math.random() * 400,
      mode,
    };
  }

  const isJasmine = kind === 'jasmine';
  return {
    kind,
    mode,
    x,
    y,
    size: isJasmine ? 5.5 + Math.random() * 4.5 : 6.5 + Math.random() * 6,
    palette: ROSE_PALETTES[Math.floor(Math.random() * ROSE_PALETTES.length)],
    vx: (Math.random() - 0.5) * (isBurst ? 1.3 : 0.45),
    vy: isBurst ? 1.55 + Math.random() * 1.9 : 0.55 + Math.random() * 0.75,
    swayAmp: (isBurst ? 0.85 : 0.45) + Math.random() * 0.85,
    swayFreq: 0.02 + Math.random() * 0.025,
    phase: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.045,
    tilt: Math.random() * Math.PI,
    tiltSpeed: 0.02 + Math.random() * 0.03,
    scrollDepth: 0.16 + Math.random() * 0.24,
    alpha: isBurst ? 0.95 : 0.72,
    life: 0,
    maxLife: isBurst ? 460 + Math.random() * 180 : 620 + Math.random() * 280,
  };
}

function drawRosePetal(ctx, p, opacity) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  const scaleY = 0.52 + 0.48 * Math.abs(Math.cos(p.tilt));
  ctx.scale(1, scaleY);
  ctx.globalAlpha = opacity;

  const s = p.size;
  const grad = ctx.createRadialGradient(-s * 0.2, -s * 0.25, s * 0.1, 0, 0, s * 1.15);
  grad.addColorStop(0, p.palette[1]);
  grad.addColorStop(1, p.palette[0]);

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.95, -s * 0.85, s * 1.05, s * 0.45, 0, s * 0.85);
  ctx.bezierCurveTo(-s * 1.05, s * 0.45, -s * 0.95, -s * 0.85, 0, -s);
  ctx.fill();
  ctx.restore();
}

function drawJasmineFlower(ctx, p, opacity) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  const tiltScale = 0.72 + 0.28 * Math.abs(Math.cos(p.tilt));
  ctx.scale(1, tiltScale);
  ctx.globalAlpha = opacity;

  const s = p.size;
  const petals = 5;
  for (let i = 0; i < petals; i += 1) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / petals);
    ctx.fillStyle = 'rgba(255, 252, 244, 0.94)';
    ctx.strokeStyle = 'rgba(232, 210, 170, 0.55)';
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(s * 0.42, -s * 0.55, 0, -s * 1.05);
    ctx.quadraticCurveTo(-s * 0.42, -s * 0.55, 0, 0);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = '#E8BE5A';
  ctx.beginPath();
  ctx.arc(0, 0, s * 0.19, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGoldMote(ctx, p, opacity) {
  ctx.save();
  ctx.globalAlpha = opacity;
  const r = p.size * 2.6;
  const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
  grad.addColorStop(0, 'rgba(255, 243, 198, 0.95)');
  grad.addColorStop(0.45, 'rgba(232, 185, 84, 0.5)');
  grad.addColorStop(1, 'rgba(232, 185, 84, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Lightweight 60fps canvas overlay rendering:
 * 1) Celebratory rose-petal & jasmine flower shower on "Open Invitation"
 * 2) Scroll-reactive floating petals that drift with scroll and fade smoothly
 * 3) Subtle ambient jasmine blossoms & warm golden glowing particles
 */
export default function PetalCanvas({ active, burstTrigger }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const scrollDeltaQueueRef = useRef(0);
  const lastScrollYRef = useRef(0);
  const lastBurstRef = useRef(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const getCanvasDims = () => {
      const rect = canvas.getBoundingClientRect();
      return {
        width: rect.width || Math.min(window.innerWidth, 430),
        height: rect.height || window.innerHeight,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = getCanvasDims();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);
    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener('resize', resize);
    }

    // Seed subtle ambient particles if empty
    const { width: initW, height: initH } = getCanvasDims();
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < 8; i += 1) {
        const p = createParticle(initW, initH, i % 2 === 0 ? 'jasmine' : 'rose', 'ambient');
        p.y = Math.random() * initH;
        particlesRef.current.push(p);
      }
      for (let i = 0; i < 14; i += 1) {
        particlesRef.current.push(createParticle(initW, initH, 'gold', 'ambient'));
      }
    }

    lastScrollYRef.current = Math.max(0, window.scrollY || window.pageYOffset || 0);

    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY || window.pageYOffset || 0);
      const delta = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;
      scrollDeltaQueueRef.current += delta;

      // Spawn a delicate scroll-breeze petal occasionally while scrolling down
      if (Math.abs(delta) > 8 && particlesRef.current.length < 72 && Math.random() < 0.28) {
        const { width, height } = getCanvasDims();
        const kind = Math.random() < 0.55 ? 'rose' : 'jasmine';
        const p = createParticle(width, height, kind, 'scroll');
        p.y = delta > 0 ? -12 : height + 12;
        p.vy = delta > 0 ? 0.8 + Math.random() * 0.9 : -0.4 - Math.random() * 0.6;
        p.maxLife = 240 + Math.random() * 140;
        particlesRef.current.push(p);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let time = 0;

    const tick = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const { width, height } = getCanvasDims();
      ctx.clearRect(0, 0, width, height);
      time += 1;

      // Consume accumulated scroll delta smoothly
      const scrollStep = scrollDeltaQueueRef.current * 0.35;
      scrollDeltaQueueRef.current *= 0.65;
      if (Math.abs(scrollDeltaQueueRef.current) < 0.05) {
        scrollDeltaQueueRef.current = 0;
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      const nextList = [];
      let ambientFloralCount = 0;
      let ambientGoldCount = 0;

      for (let i = 0; i < particlesRef.current.length; i += 1) {
        const p = particlesRef.current[i];
        p.life += 1;

        if (p.kind === 'gold') {
          p.x += p.vx + Math.sin(time * p.swayFreq + p.phase) * p.swayAmp * 0.35;
          p.y += p.vy - scrollStep * 0.12;
          if (p.mode === 'ambient') {
            if (p.y < -15) p.y = height + 10;
            if (p.y > height + 15) p.y = -10;
            if (p.x < -10) p.x = width + 10;
            if (p.x > width + 10) p.x = -10;
          }
        } else {
          const breezeX = Math.sin(time * p.swayFreq + p.phase) * p.swayAmp;
          const scrollWind = Math.max(-2.2, Math.min(2.2, scrollStep * 0.08));
          p.x += p.vx + breezeX + scrollWind;
          p.y += p.vy - scrollStep * p.scrollDepth;
          p.rot += p.rotSpeed + scrollStep * 0.002;
          p.tilt += p.tiltSpeed;

          if (p.mode === 'ambient' && p.y > height + 24) {
            p.y = -18;
            p.x = Math.random() * width;
            p.life = 0;
          }
        }

        // Gradual fade calculation: burst & scroll petals fade out naturally as they descend or scroll deepens
        let opacity = p.alpha;
        if (p.life < 22) {
          opacity *= p.life / 22;
        }
        if (p.mode === 'burst') {
          const lifeFade = Math.max(0, 1 - Math.max(0, p.life - p.maxLife * 0.62) / (p.maxLife * 0.38));
          const bottomFade = p.y > height * 0.72 ? Math.max(0, 1 - (p.y - height * 0.72) / (height * 0.32)) : 1;
          const scrollFade = Math.max(0.15, 1 - scrollRatio * 0.85);
          opacity *= lifeFade * bottomFade * scrollFade;
        } else if (p.mode === 'scroll') {
          const lifeFade = Math.max(0, 1 - p.life / p.maxLife);
          const edgeFade = p.y > height * 0.82 ? Math.max(0, 1 - (p.y - height * 0.82) / (height * 0.2)) : 1;
          opacity *= lifeFade * edgeFade;
        } else if (p.kind === 'gold') {
          opacity *= 0.65 + 0.35 * Math.sin(time * 0.04 + p.phase);
        }

        const stillVisible =
          opacity > 0.02 &&
          (p.mode === 'ambient' ||
            (p.life < p.maxLife && p.y > -height * 0.8 && p.y < height + 40));

        if (!stillVisible) continue;

        if (p.mode === 'ambient') {
          if (p.kind === 'gold') ambientGoldCount += 1;
          else ambientFloralCount += 1;
        }

        if (p.kind === 'rose') {
          drawRosePetal(ctx, p, opacity);
        } else if (p.kind === 'jasmine') {
          drawJasmineFlower(ctx, p, opacity);
        } else {
          drawGoldMote(ctx, p, opacity);
        }

        nextList.push(p);
      }

      // Keep serene ambient count steady
      while (ambientFloralCount < 8) {
        nextList.push(
          createParticle(
            width,
            height,
            ambientFloralCount % 2 === 0 ? 'jasmine' : 'rose',
            'ambient'
          )
        );
        ambientFloralCount += 1;
      }
      while (ambientGoldCount < 14) {
        nextList.push(createParticle(width, height, 'gold', 'ambient'));
        ambientGoldCount += 1;
      }

      particlesRef.current = nextList;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (vv) {
        vv.removeEventListener('resize', resize);
      }
      window.removeEventListener('scroll', onScroll);
    };
  }, [active]);

  // Trigger lush celebratory rose & jasmine shower when opening doors
  useEffect(() => {
    if (!active || burstTrigger === 0 || burstTrigger === lastBurstRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    lastBurstRef.current = burstTrigger;
    const canvas = canvasRef.current;
    const width = canvas?.getBoundingClientRect().width || Math.min(window.innerWidth, 430);
    const height = canvas?.getBoundingClientRect().height || window.innerHeight;

    const burst = [];
    for (let i = 0; i < 34; i += 1) {
      burst.push(createParticle(width, height, 'rose', 'burst'));
    }
    for (let i = 0; i < 20; i += 1) {
      burst.push(createParticle(width, height, 'jasmine', 'burst'));
    }
    for (let i = 0; i < 16; i += 1) {
      burst.push(createParticle(width, height, 'gold', 'burst'));
    }
    particlesRef.current = [...particlesRef.current, ...burst];
  }, [active, burstTrigger]);

  return <canvas ref={canvasRef} className="petal-canvas" aria-hidden="true" />;
}
