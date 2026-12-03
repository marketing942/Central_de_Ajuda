"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import { normalizeText } from "@/lib/slug";

export type SearchItem = {
  id: string;
  title: string;
  summary: string;
  category: string;
  href: string;
};

const MAX_RESULTS = 8;
// Só celular de toque: no computador a busca se comporta como sempre.
const isPhone = () => window.matchMedia("(max-width: 640px) and (pointer: coarse)").matches;

export function HelpSearch({ items }: { items: SearchItem[] }) {
  const [query, setQuery] = useState("");
  const listId = useId();

  const indexed = useMemo(
    () => items.map((item) => ({ item, haystack: normalizeText(`${item.title} ${item.summary} ${item.category}`) })),
    [items],
  );

  const terms = normalizeText(query).split(/\s+/).filter(Boolean);
  const results = terms.length
    ? indexed.filter(({ haystack }) => terms.every((term) => haystack.includes(term))).map(({ item }) => item)
    : [];

  const root = useRef<HTMLDivElement>(null);
  const open = terms.length > 0;

  // Com o teclado aberto, a lista ocupa só o espaço que sobra na tela e rola por dentro.
  useEffect(() => {
    const box = root.current;
    const viewport = window.visualViewport;
    if (!open || !box || !viewport || !isPhone()) return;
    const fit = () => {
      const space = viewport.offsetTop + viewport.height - box.getBoundingClientRect().bottom - 16;
      box.style.setProperty("--search-max", `${Math.max(160, Math.round(space))}px`);
    };
    fit();
    viewport.addEventListener("resize", fit);
    viewport.addEventListener("scroll", fit);
    window.addEventListener("scroll", fit, { passive: true });
    return () => {
      viewport.removeEventListener("resize", fit);
      viewport.removeEventListener("scroll", fit);
      window.removeEventListener("scroll", fit);
    };
  }, [open]);

  // Ao tocar na busca, o campo sobe para o topo e sobra espaço para os resultados.
  function bringToTop() {
    if (isPhone()) window.setTimeout(() => root.current?.scrollIntoView({ block: "start" }), 250);
  }

  return (
    <div ref={root} className="help-search" role="search">
      <label className="help-search-field">
        <Search size={20} aria-hidden />
        <span className="sr-only">Pesquisar pelo assunto</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("");
            // "Buscar" no teclado do celular: esconde o teclado para ver a lista.
            if (event.key === "Enter" && isPhone()) event.currentTarget.blur();
          }}
          onFocus={bringToTop}
          enterKeyHint="search"
          placeholder="Pesquise pelo assunto"
          autoComplete="off"
          aria-controls={listId}
        />
      </label>
      {terms.length > 0 && (
        <div className="help-search-results" id={listId} aria-live="polite">
          {results.length === 0 ? (
            <p className="help-search-empty">Nenhum artigo encontrado para “{query}”.</p>
          ) : (
            <ul>
              {results.slice(0, MAX_RESULTS).map((item) => (
                <li key={item.id}>
                  <Link href={item.href} scroll={false} onClick={() => setQuery("")}>
                    <span>
                      <small>{item.category}</small>
                      <strong>{item.title}</strong>
                    </span>
                    <ChevronRight size={18} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
