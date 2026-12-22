"use client";

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Globe, Handshake, LayoutGrid, Mail, Phone } from 'lucide-react';
import { patrocinadores, type Patrocinador } from './dados';
import { useCarrossel } from './useCarrossel';

const GAP_PX = 24;                 // deve bater com o gap-6 do trilho

function IconeInstagram({ size = 16 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function CartaoPatrocinador({ p }: { p: Patrocinador }) {
  const linkPrincipal = p.site ?? p.instagram;
  const logo = (
    <div className={`h-44 flex items-center justify-center overflow-hidden ${p.fundoLogo ?? 'bg-white'}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={p.logo}
        alt={`Logo ${p.nome}`}
        loading="lazy"
        className="h-full w-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
      />
    </div>
  );

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-xl hover:-translate-y-1 hover:border-orange-300 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {linkPrincipal ? (
        <a href={linkPrincipal} target="_blank" rel="noreferrer" aria-label={`Visitar ${p.nome}`}>
          {logo}
        </a>
      ) : logo}

      <div className="p-4 flex-1 flex flex-col items-center text-center gap-1 border-t border-slate-100">
        <h3 className="font-black text-slate-900 text-lg leading-tight">{p.nome}</h3>
        {p.ramo && <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{p.ramo}</p>}

        {(p.site || p.instagram) && (
          <div className="flex items-center gap-2 mt-3">
            {p.site && (
              <a
                href={p.site}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1e3a8a] hover:text-white hover:bg-[#1e3a8a] border border-[#1e3a8a]/30 px-3 py-1.5 rounded-full transition-colors"
              >
                <Globe size={14} /> Site
              </a>
            )}
            {p.instagram && (
              <a
                href={p.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ea580c] hover:text-white hover:bg-[#ea580c] border border-[#ea580c]/30 px-3 py-1.5 rounded-full transition-colors"
              >
                <IconeInstagram size={14} /> Instagram
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Patrocinadores() {
  const { trilhoRef, temRolagem, numPaginas, indiceAtivo, aoRolar, irPara, mover, eventosPausa } = useCarrossel(GAP_PX);
  const [verTodos, setVerTodos] = useState(false);

  const mensagemWhats = encodeURIComponent('Olá! Tenho interesse em patrocinar a Liga Vale Paraibana de Karatê (LVPK).');

  return (
    <section id="patrocinadores" className="py-16 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Cabeçalho */}
        <div className="text-center mb-10">
          <span className="text-orange-600 text-xs font-black uppercase tracking-widest inline-flex items-center gap-2 mb-2">
            <Handshake size={16} /> QUEM APOIA O KARATÊ DO VALE
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1e3a8a] tracking-tight">
            Nossos Patrocinadores
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
            Empresas e parceiros que acreditam no esporte e ajudam a LVPK a fortalecer o Karatê no Vale do Paraíba.
          </p>
        </div>

        {/* Carrossel */}
        <div
          className="relative"
          {...eventosPausa}
        >
          {temRolagem && (
            <>
              <button
                type="button"
                onClick={() => mover(-1)}
                className="hidden sm:flex absolute -left-2 lg:-left-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 items-center justify-center rounded-full bg-white text-[#1e3a8a] shadow-lg border border-slate-200 hover:bg-[#ea580c] hover:text-white hover:border-[#ea580c] transition-colors"
                aria-label="Patrocinador anterior"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => mover(1)}
                className="hidden sm:flex absolute -right-2 lg:-right-5 top-1/2 -translate-y-1/2 z-10 w-11 h-11 items-center justify-center rounded-full bg-white text-[#1e3a8a] shadow-lg border border-slate-200 hover:bg-[#ea580c] hover:text-white hover:border-[#ea580c] transition-colors"
                aria-label="Próximo patrocinador"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div
            ref={trilhoRef}
            onScroll={aoRolar}
            className={`sem-barra flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth py-4 px-1 ${temRolagem ? '' : 'justify-center'}`}
            aria-label="Lista de patrocinadores"
          >
            {patrocinadores.map((p) => (
              <div key={p.nome} className="w-64 sm:w-72 shrink-0 snap-start">
                <CartaoPatrocinador p={p} />
              </div>
            ))}
          </div>

          {temRolagem && (
            <div className="flex items-center justify-center gap-3 mt-4">
              <button
                type="button"
                onClick={() => mover(-1)}
                className="sm:hidden w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 text-[#1e3a8a]"
                aria-label="Patrocinador anterior"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex items-center gap-2">
                {Array.from({ length: numPaginas }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => irPara(i)}
                    className={`h-2.5 rounded-full transition-all ${i === indiceAtivo ? 'w-7 bg-[#ea580c]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'}`}
                    aria-label={`Ir para o patrocinador ${i + 1}`}
                    aria-current={i === indiceAtivo}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => mover(1)}
                className="sm:hidden w-9 h-9 flex items-center justify-center rounded-full bg-slate-100 text-[#1e3a8a]"
                aria-label="Próximo patrocinador"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Ver todos (só aparece quando nem todos cabem na tela) */}
        {temRolagem && (
          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => setVerTodos(!verTodos)}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#1e3a8a] hover:text-[#ea580c] transition-colors"
              aria-expanded={verTodos}
            >
              <LayoutGrid size={16} /> {verTodos ? 'Ocultar lista completa' : 'Ver todos os patrocinadores'}
            </button>
          </div>
        )}
        {temRolagem && verTodos && (
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 animate-fade-in">
            {patrocinadores.map((p) => (
              <CartaoPatrocinador key={p.nome} p={p} />
            ))}
          </div>
        )}

        {/* Chamada para novos patrocinadores */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#101f42] via-[#1e3a8a] to-[#101f42] text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5 border-2 border-orange-500/30 shadow-xl">
          <div className="text-center md:text-left">
            <h3 className="font-black text-xl sm:text-2xl">Quer patrocinar a LVPK?</h3>
            <p className="text-blue-100 text-sm mt-1">
              Associe sua marca ao Karatê do Vale do Paraíba e apareça nos eventos e no site oficial da Liga.
            </p>
          </div>
          <div className="flex flex-col min-[420px]:flex-row gap-3 shrink-0">
            <a
              href={`https://wa.me/5512997114365?text=${mensagemWhats}`}
              target="_blank"
              rel="noreferrer"
              className="btn-shine inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider shadow-md hover:-translate-y-1 active:translate-y-0 transition-all duration-200"
            >
              <Phone size={16} /> Falar no WhatsApp
            </a>
            <a
              href="mailto:ligavaleparaibanadekarate@gmail.com?subject=Patroc%C3%ADnio%20LVPK"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider border border-white/20 transition-colors"
            >
              <Mail size={16} /> Enviar e-mail
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
