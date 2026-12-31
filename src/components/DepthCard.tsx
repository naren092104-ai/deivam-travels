import { useRef, useState } from 'react';

interface DepthCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  sheen?: boolean;
}

/**
 * Tactile 3D perspective tilt card with subtle champagne sheen tracking.
 * Lightweight GPU transform on desktop mouse hover; settles effortlessly on leave.
 */
export function DepthCard({
  children,
  className = '',
  maxTilt = 3.2,
  sheen = true,
}: DepthCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    'perspective(1200px) rotateX(0deg) rotateY(0deg)'
  );
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 });
  const [active, setActive] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;
    setActive(true);
    setTransform(
      `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`
    );
    if (sheen) {
      setSpot({ x: px * 100, y: py * 100, opacity: 1 });
    }
  };

  const handleLeave = () => {
    setActive(false);
    setTransform('perspective(1200px) rotateX(0deg) rotateY(0deg)');
    setSpot((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{
        transform,
        transition: active
          ? 'transform 140ms ease-out'
          : 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
      className={`relative ${className}`}
    >
      {sheen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: spot.opacity,
            background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(212, 180, 122, 0.11), transparent 55%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
