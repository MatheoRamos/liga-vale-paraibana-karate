"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Handshake } from 'lucide-react';
import { patrocinadores } from './dados';
import { useCarrossel } from './useCarrossel';

const GAP_PX = 16; // deve bater com o gap-4 do trilho

/** Faixa compacta de patrocinadores, exibida acima do rodapé das páginas internas. */
export default function FaixaPatrocinadores() {
  const { trilhoRef, temRolagem, aoRolar, mover, eventosPausa } = useCarrossel(GAP_PX);

  if (patrocinadores.length === 0) return null;

  return (
    <section aria-label="Patrocinadores da LVPK" className="py-8 bg-slate-100 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">

        {/* Título + link para a seção completa na Home */}
        <div className="shrink-0 text-center md:text-left">
          <span className="text-orange-600 text-[11px] font-black uppercase tracking-widest inline-flex items-center gap-1.5">
            <Handshake size={14} /> PATROCINADORES
          </span>
          <p className="font-black text-[#1e3a8a] text-lg leading-tight">Quem apoia a LVPK</p>
          <Link
            href="/#patrocinadores"
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#ea580c] transition-colors mt-1"
          >
            Ver todos / Seja um patrocinador <ArrowRight size={13} />
          </Link>
        </div>

        {/* Logos */}
        <div className="relative flex-1 min-w-0 flex items-center gap-2" {...eventosPausa}>
          {temRolagem && (
            <button
              type="button"
              onClick={() => mover(-1)}
              className="hidden sm:flex shrink-0 w-8 h-8 items-center justify-center rounded-full bg-white text-[#1e3a8a] shadow border border-slate-200 hover:bg-[#ea580c] hover:text-white hover:border-[#ea580c] transition-colors"
              aria-label="Patrocinador anterior"
            >
              <ChevronLeft size={16} />
            </button>
          )}

          <div
            ref={trilhoRef}
            onScroll={aoRolar}
            className={`sem-barra flex-1 min-w-0 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth py-1 ${temRolagem ? '' : 'justify-center md:justify-start'}`}
          >
            {patrocinadores.map((p) => {
              const link = p.site ?? p.instagram;
              const conteudo = (
                <>
                  <span className={`w-12 h-12 shrink-0 rounded-full overflow-hidden border border-slate-200 ${p.fundoLogo ?? 'bg-white'}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.logo} alt={`Logo ${p.nome}`} loading="lazy" className="w-full h-full object-contain" />
                  </span>
                  <span className="min-w-0 text-left">
                    <span className="block font-bold text-sm text-slate-900 truncate group-hover:text-[#ea580c] transition-colors">{p.nome}</span>
                    {p.ramo && <span className="block text-[11px] text-slate-500 truncate">{p.ramo}</span>}
                  </span>
                </>
              );
              const classe = 'group w-56 shrink-0 snap-start flex items-center gap-3 bg-white rounded-xl border border-slate-200 px-3 py-2 shadow-sm hover:shadow-md hover:border-orange-300 transition-all';
              return link ? (
                <a key={p.nome} href={link} target="_blank" rel="noreferrer" className={classe}>{conteudo}</a>
              ) : (
                <div key={p.nome} className={classe}>{conteudo}</div>
              );
            })}
          </div>

          {temRolagem && (
            <button
              type="button"
              onClick={() => mover(1)}
              className="hidden sm:flex shrink-0 w-8 h-8 items-center justify-center rounded-full bg-white text-[#1e3a8a] shadow border border-slate-200 hover:bg-[#ea580c] hover:text-white hover:border-[#ea580c] transition-colors"
              aria-label="Próximo patrocinador"
            >
              <ChevronRight size={16} />
            </button>
          )}
        </div>

      </div>
    </section>
  );
}
