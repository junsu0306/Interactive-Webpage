'use client';
import React from 'react';
import Image from 'next/image';

export default function PosterCard({
  title, thumb, active, onClick,
}: {
  title: string;
  thumb: string;        // /public 경로 (예: /posters/junsu.png)
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={`${title} 열기`}
      onClick={onClick}
      className="
        card-depth rounded-xl p-0
        bg-transparent shadow-none border-0
        focus:outline-none focus-visible:outline-2
        focus-visible:outline-offset-4 focus-visible:outline-sky-400
      "
      data-active={active}
    >
      <div className="relative w-[140px] h-[140px]">
        {/* 투명 PNG를 그대로 표시: 어떤 오버레이도 없음 */}
        <Image
          src={thumb}
          alt={title}
          fill
          sizes="160px"
          className="object-contain"
          draggable={false}
        />
      </div>
      <div className="mt-1 text-xs font-medium text-neutral-100/90 text-center">
        {title}
      </div>
    </button>
  );
}
