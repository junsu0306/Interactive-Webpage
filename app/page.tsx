'use client';
import dynamic from 'next/dynamic';
import OverlayInfo from '@/components/OverlayInfo';
import type { PosterItem } from '@/components/PosterWheel';

const PosterWheel = dynamic(() => import('@/components/PosterWheel'), { ssr: false });

const items: PosterItem[] = [
  { slug: 'junsu',    title: 'Architecture',    thumb: '/posters/junsu.png' },
  { slug: 'jinho',    title: 'AI',    thumb: '/posters/jinho.png' },
  { slug: 'somebody', title: 'Network', thumb: '/posters/somebody.png' },
];

export default function Page() {
  return (
    <main className="relative grid place-items-center min-h-screen px-4">
      <h1 className="sr-only">Interactive Webpage — Poster Navigation</h1>
      <div className="fixed top-4 right-4"><OverlayInfo /></div>
      <div className="max-w-[1100px] w-full grid place-items-center">
        <PosterWheel items={items} radius={260} centerImage="/center/security.png" centerSize={220} />
        <p className="mt-8 text-sm text-neutral-300">
          드래그/스크롤/화살표로 회전 · 엔터/클릭으로 진입
        </p>
      </div>
    </main>
  );
}
