'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import PosterCard from './PosterCard';
import { normalizeAngle, round } from '@/lib/utils';

export type PosterItem = { slug: string; title: string; thumb: string };

type Props = {
  items: PosterItem[];
  radius?: number;
  focusAngle?: number;
  centerImage?: string;
  centerSize?: number;
  className?: string;
};

export default function PosterWheel({
  items, radius = 240, focusAngle = -Math.PI/2, centerImage, centerSize = 200, className
}: Props) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [rot, setRot] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startAngleRef = useRef(0);

  const N = items.length;
  const step = (2 * Math.PI) / Math.max(N, 1);

  const activeIndex = useMemo(() => {
    let best = 0, bestDiff = Infinity;
    for (let i = 0; i < N; i++) {
      const ang = normalizeAngle(i * step + rot);
      const diff = Math.abs(normalizeAngle(ang - focusAngle));
      if (diff < bestDiff) { best = i; bestDiff = diff; }
    }
    return best;
  }, [rot, N, step, focusAngle]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const getAngle = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return Math.atan2(e.clientY - (r.top + r.height/2), e.clientX - (r.left + r.width/2));
    };
    const onDown = (e: PointerEvent) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); setDragging(true); startAngleRef.current = getAngle(e) - rot; };
    const onMove = (e: PointerEvent) => { if (dragging) setRot(getAngle(e) - startAngleRef.current); };
    const onUp = () => { setDragging(false); snapToNearest(); };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => { el.removeEventListener('pointerdown', onDown); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
  }, [dragging, rot]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => { e.preventDefault(); setRot(r => r + (e.deltaY || e.deltaX) * 0.002); };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setRot(r => r - step);
      if (e.key === 'ArrowRight') setRot(r => r + step);
      if (e.key === 'Enter') router.push(`/experiments/${items[activeIndex].slug}`);
    };
    el.addEventListener('keydown', onKey);
    return () => el.removeEventListener('keydown', onKey);
  }, [activeIndex, items, router, step]);

  const snapToNearest = () => {
    const target = normalizeAngle(activeIndex * step + rot);
    const diff = normalizeAngle(focusAngle - target);
    const start = rot, end = rot + diff, dur = 160, t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - p, 3);
      setRot(start + (end - start) * e);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const cards = items.map((item, i) => {
    const ang = i * step + rot;
    const x = round(Math.cos(ang) * radius, 3);
    const y = round(Math.sin(ang) * radius, 3);
    const depth = (Math.cos(ang - focusAngle) + 1) / 2;
    const scale = round(0.9 + depth * 0.2, 4);
    const zIndex = Math.round(depth * 1000);
    const active = i === activeIndex;

    return (
      <div key={item.slug} className="absolute select-none" style={{
        left: '50%', top: '50%', transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale})`, zIndex
      }}>
        <PosterCard title={item.title} thumb={item.thumb} active={active}
          onClick={() => router.push(`/experiments/${item.slug}`)} />
      </div>
    );
  });

  return (
    <div
      ref={containerRef}
      suppressHydrationWarning
      tabIndex={0}
      role="listbox"
      aria-label="포스터 내비게이션"
      className={'relative w-[700px] h-[700px] max-w-[90vw] max-h-[90vw] outline-none' + (className ? ' ' + className : '')}
    >
      {centerImage && (
        <img
          src={centerImage}
          alt="center"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 object-contain opacity-95 drop-shadow-xl"
          style={{ width: centerSize, height: centerSize }}
        />
      )}
      {cards}
    </div>
  );
}
