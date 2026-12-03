"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** No celular o menu de categorias rola para o lado: deixa a categoria atual à vista. */
export function CategoryNav({ current, children }: { current: string; children: ReactNode }) {
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = nav.current;
    const active = el?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!el || !active || el.scrollWidth <= el.clientWidth) return;
    const box = el.getBoundingClientRect();
    const chip = active.getBoundingClientRect();
    el.scrollLeft += chip.left - box.left - (box.width - chip.width) / 2;
  }, [current]);

  return <nav ref={nav} aria-label="Categorias">{children}</nav>;
}
