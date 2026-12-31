import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AmbientGoldCanvasProps {
  className?: string;
  density?: number;
}

/**
 * Subtle Three.js WebGL atmospheric canvas.
 * Renders floating champagne-gold dust motes and a delicate curved horizon arc
 * that respond gently to pointer movement for cinematic 3D depth without clutter.
 */
export function AmbientGoldCanvas({
  className = '',
  density = 90,
}: AmbientGoldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    // Create soft circular radial sprite texture for refined dust motes
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 32;
    spriteCanvas.height = 32;
    const ctx = spriteCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(232, 210, 166, 1)');
      grad.addColorStop(0.35, 'rgba(212, 180, 122, 0.65)');
      grad.addColorStop(1, 'rgba(212, 180, 122, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 32, 32);
    }
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas);

    // Floating champagne particles
    const positions = new Float32Array(density * 3);
    const speeds = new Float32Array(density);
    for (let i = 0; i < density; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      speeds[i] = 0.002 + Math.random() * 0.0045;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );
    const particlesMat = new THREE.PointsMaterial({
      color: 0xe2c78e,
      size: 0.14,
      map: spriteTexture,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Whisper-thin architectural compass arcs echoing the emblem horizon
    const arcGroup = new THREE.Group();
    const arcGeo = new THREE.TorusGeometry(6.8, 0.009, 8, 128, Math.PI * 0.72);
    const arcMat = new THREE.MeshBasicMaterial({
      color: 0xd4b47a,
      transparent: true,
      opacity: 0.16,
    });
    const arc1 = new THREE.Mesh(arcGeo, arcMat);
    arc1.rotation.z = Math.PI * 0.14;
    arc1.position.set(1.2, -0.4, -3);
    arcGroup.add(arc1);

    const arcGeo2 = new THREE.TorusGeometry(8.2, 0.006, 8, 128, Math.PI * 0.5);
    const arcMat2 = new THREE.MeshBasicMaterial({
      color: 0xf5f1ea,
      transparent: true,
      opacity: 0.07,
    });
    const arc2 = new THREE.Mesh(arcGeo2, arcMat2);
    arc2.rotation.z = Math.PI * 0.25;
    arc2.position.set(1.2, -0.4, -4.5);
    arcGroup.add(arc2);
    scene.add(arcGroup);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!visible) return;

      const t = clock.getElapsedTime();
      const posAttr = particlesGeo.getAttribute(
        'position'
      ) as THREE.BufferAttribute;

      for (let i = 0; i < density; i++) {
        let y = posAttr.getY(i) + speeds[i];
        if (y > 7.5) y = -7.5;
        const x = posAttr.getX(i) + Math.sin(t * 0.35 + i) * 0.0012;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;

      // Smooth pointer-driven 3D camera parallax
      camera.position.x += (pointerX * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (-pointerY * 0.35 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, -2);

      arcGroup.rotation.z = Math.sin(t * 0.08) * 0.03;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      particlesGeo.dispose();
      particlesMat.dispose();
      arcGeo.dispose();
      arcMat.dispose();
      arcGeo2.dispose();
      arcMat2.dispose();
      spriteTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [density]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
