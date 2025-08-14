'use client';
import React, { useState } from 'react';

export default function OverlayInfo(){
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="rounded-full px-3 py-2 bg-neutral-800/70 border border-neutral-700 text-sm hover:bg-neutral-700"
      >
        i
      </button>
      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 grid place-items-center bg-black/60 p-4 z-[9999]">
          <div className="max-w-lg w-full bg-neutral-900 border border-neutral-700 rounded-2xl p-5 shadow-2xl">
            <h3 className="text-lg font-semibold">프로젝트 정보</h3>
            <p className="mt-2 text-neutral-300 text-sm leading-relaxed">
              FFF(Form Follows Function) 스타일의 회전형 포스터 내비를 오마주한 인터랙티브 웹 실험입니다.
              홈에서 카드를 선택해 각 실험으로 이동하세요. 드래그/스크롤/화살표로 회전, 엔터/클릭으로 진입합니다.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setOpen(false)} className="px-3 py-2 rounded-md bg-neutral-800 hover:bg-neutral-700">
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}