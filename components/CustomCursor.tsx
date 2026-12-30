'use client';

import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const target = useRef({ x: -100, y: -100 });
  const ringPosition = useRef({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let frame = 0;

    const handleMouseMove = (event: MouseEvent) => {
      target.current = { x: event.clientX, y: event.clientY };

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      }

      const node = event.target as HTMLElement | null;
      const labelled = node?.closest<HTMLElement>('[data-cursor-label]');
      const interactive = node?.closest<HTMLElement>(
        'a, button, input, textarea, select, [role="button"], [data-cursor-label]'
      );

      setLabel(labelled?.dataset.cursorLabel ?? '');
      setIsInteractive(Boolean(interactive));
    };

    const render = () => {
      ringPosition.current.x += (target.current.x - ringPosition.current.x) * 0.18;
      ringPosition.current.y += (target.current.y - ringPosition.current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosition.current.x}px, ${ringPosition.current.y}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove('has-custom-cursor');
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] pointer-events-none hidden md:flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out"
        style={{
          width: label ? 88 : isInteractive ? 52 : 30,
          height: label ? 88 : isInteractive ? 52 : 30,
          backgroundColor: label
            ? 'rgba(59, 130, 246, 0.18)'
            : isInteractive
              ? 'rgba(59, 130, 246, 0.10)'
              : 'transparent',
          borderColor: label
            ? 'rgba(96, 165, 250, 0.75)'
            : isInteractive
              ? 'rgba(96, 165, 250, 0.55)'
              : 'rgba(255, 255, 255, 0.28)',
        }}
      >
        {label && (
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white px-2 text-center">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed left-0 top-0 z-[60] h-1.5 w-1.5 rounded-full bg-white pointer-events-none hidden md:block"
      />
    </>
  );
}
