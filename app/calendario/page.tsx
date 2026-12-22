"use client";

import React, { useState, useEffect } from 'react';
import {
  ChevronRight,
  ArrowRight,
  Phone,
  Clock,
  Menu,
  X,
  ArrowUp,
  CalendarDays,
  MapPin
} from 'lucide-react';
import FaixaPatrocinadores from '../components/patrocinadores/FaixaPatrocinadores';
import {
  ANO_CALENDARIO,
  MESES,
  ROTULO_TIPO,
  eventos2027,
  eventoJaPassou,
  formatarData,
  useHoje,
  type Evento,
  type TipoEvento,
} from './eventos2027';

// Agrupa os eventos por mês (0–11), mantendo a ordem da lista
const mesesComEventos: { mes: number; lista: Evento[] }[] = [];
for (const ev of eventos2027) {
  const mes = Number(ev.inicio.slice(5, 7)) - 1;
  const ultimo = mesesComEventos[mesesComEventos.length - 1];
  if (ultimo && ultimo.mes === mes) ultimo.lista.push(ev);
  else mesesComEventos.push({ mes, lista: [ev] });
}

export default function Calendario() {
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);
  const [mostrarVoltarTopo, setMostrarVoltarTopo] = useState(false);
  const hoje = useHoje();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setMostrarVoltarTopo(true);
      } else {
        setMostrarVoltarTopo(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const voltarAoTopo = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const proximo = hoje === null ? null : eventos2027.find((ev) => !eventoJaPassou(ev, hoje)) ?? null;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 relative selection:bg-[#ea580c] selection:text-white">

      
      {/* ======================================================== */}
      {/* 1. NAVBAR OFICIAL MODERNA                                */}
      {/* ======================================================== */}
      <nav className="bg-[#1e3a8a]/95 backdrop-blur-md text-white sticky top-0 z-50 shadow-xl border-b-4 border-[#ea580c] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between gap-3 h-20 items-center">
            
            {/* Hambúrguer (mobile) + Logo e Nome */}
            <div className="flex items-center gap-1 sm:gap-2 min-w-0">
              {/* Botão Mobile */}
              <button
                onClick={() => setMenuMobileAberto(!menuMobileAberto)}
                className="lg:hidden -ml-2 p-2 shrink-0 text-white hover:text-orange-400 rounded-lg focus:outline-none transition-colors"
                aria-label={menuMobileAberto ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={menuMobileAberto}
              >
                {menuMobileAberto ? <X size={26} /> : <Menu size={26} />}
              </button>

            <a href="/" className="flex items-center gap-2 sm:gap-3 md:gap-4 min-w-0 group hover:opacity-95 transition-opacity">
              <div className="w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 shrink-0 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden p-0.5 border-2 border-white/80 group-hover:scale-105 transition-transform duration-300">
                <img src="/logo.png" alt="Logo LVPK" className="w-full h-full object-contain rounded-full" />
              </div>
              <div className="hidden min-[360px]:flex flex-col min-w-0">
                <span className="font-black text-[13px] min-[400px]:text-sm sm:text-base md:text-lg leading-tight uppercase tracking-wide sm:tracking-wider text-white drop-shadow-sm group-hover:text-orange-200 transition-colors">
                  Liga Vale Paraibana
                </span>
                <span className="text-[11px] sm:text-xs md:text-sm font-medium text-blue-200 tracking-wide">
                  de Karatê Esportivo
                </span>
              </div>
            </a>
            </div>

            {/* Menu Central Desktop */}
            <div className="hidden lg:flex items-center space-x-5 xl:space-x-7 text-xs md:text-sm font-bold tracking-wider">
              <a href="/" className="text-blue-100 hover:text-orange-400 transition-colors py-2 relative group">
                HOME
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="/institucional" className="text-blue-100 hover:text-orange-400 transition-colors py-2 relative group">
                INSTITUCIONAL
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="/karate" className="text-blue-100 hover:text-orange-400 transition-colors py-2 relative group">
                KARATÊ
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="/calendario" className="text-orange-400 py-2 relative group">
                CALENDÁRIO
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-400"></span>
              </a>
              <a href="/login#custas" className="text-blue-100 hover:text-orange-400 transition-colors py-2 relative group">
                CUSTAS
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              <a href="#contato" className="text-blue-100 hover:text-orange-400 transition-colors py-2 relative group">
                CONTATO
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-orange-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </div>

            {/* Botão Filie-se */}
            <div className="flex items-center shrink-0">
              <a 
                href="/login" 
                className="btn-shine bg-[#ea580c] text-white px-4 sm:px-5 md:px-6 py-2.5 rounded-full font-extrabold text-xs md:text-sm tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-200 shadow-md hover:-translate-y-1 active:translate-y-0 text-center flex items-center gap-2"
              >
                <span>FILIE-SE</span>
                <ChevronRight size={16} className="hidden min-[400px]:block" />
              </a>
            </div>
          </div>
        </div>

        {/* Menu Mobile Dropdown */}
        {menuMobileAberto && (
          <div className="lg:hidden bg-[#172554] border-t border-blue-900/60 px-4 pt-3 pb-6 space-y-2 animate-fade-in shadow-2xl">
            <a 
              href="/" 
              onClick={() => setMenuMobileAberto(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold text-white hover:bg-white/10 hover:text-orange-400 transition-colors"
            >
              HOME
            </a>
            <a 
              href="/institucional" 
              onClick={() => setMenuMobileAberto(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold text-white hover:bg-white/10 hover:text-orange-400 transition-colors"
            >
              INSTITUCIONAL
            </a>
            <a 
              href="/karate" 
              onClick={() => setMenuMobileAberto(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold text-white hover:bg-white/10 hover:text-orange-400 transition-colors"
            >
              KARATÊ
            </a>
            <a 
              href="/calendario" 
              onClick={() => setMenuMobileAberto(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold text-orange-400 bg-white/10"
            >
              CALENDÁRIO
            </a>
            <a 
              href="/login#custas" 
              onClick={() => setMenuMobileAberto(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold text-white hover:bg-white/10 hover:text-orange-400 transition-colors"
            >
              CUSTAS
            </a>
            <a 
              href="#contato" 
              onClick={() => setMenuMobileAberto(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-bold text-white hover:bg-white/10 hover:text-orange-400 transition-colors"
            >
              CONTATO
            </a>
          </div>
        )}
      </nav>

      {/* ======================================================== */}
      {/* 2. HERO SECTION                                          */}
      {/* ======================================================== */}
      <header className="relative bg-gradient-to-br from-[#0a1128] via-[#101f42] to-[#1e3a8a] text-white pt-16 pb-24 md:pb-28 overflow-hidden border-b-8 border-[#ea580c]">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow"></div>
        <div className="absolute -bottom-10 right-1/4 w-[28rem] h-[28rem] bg-sky-500/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" style={{ animationDelay: '2.5s' }}></div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-dark text-orange-400 text-xs sm:text-sm font-bold uppercase tracking-wider mb-6 border border-orange-500/30 shadow-lg animate-float-slow">
            <CalendarDays size={16} className="text-orange-400" />
            <span>Evolução e tradição no Vale do Paraíba</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] mb-6 drop-shadow-md">
            Calendário Oficial <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500">{ANO_CALENDARIO}</span>
          </h1>

          <p className="max-w-3xl text-base sm:text-lg md:text-xl text-blue-100 font-normal leading-relaxed">
            Programe-se para os seminários, campeonatos, treinos e encontros da Liga Vale Paraibana de Karatê ao longo do ano.
          </p>
        </div>
      </header>

      {/* ======================================================== */}
      {/* 3. TABELA DO CALENDÁRIO                                  */}
      {/* ======================================================== */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Legenda */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
            {(Object.keys(ROTULO_TIPO) as TipoEvento[]).map((tipo) => (
              <span key={tipo} className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${ROTULO_TIPO[tipo].classe}`}>
                {ROTULO_TIPO[tipo].texto}
              </span>
            ))}
          </div>

          {/* Desktop / tablet: tabela */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200 shadow-xl">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#1e3a8a] text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-black uppercase tracking-wider text-xs w-44">Data</th>
                  <th scope="col" className="px-5 py-4 font-black uppercase tracking-wider text-xs">Evento</th>
                  <th scope="col" className="px-5 py-4 font-black uppercase tracking-wider text-xs">Local / Observação</th>
                  <th scope="col" className="px-5 py-4 font-black uppercase tracking-wider text-xs text-center w-36">Tipo</th>
                </tr>
              </thead>
              {mesesComEventos.map(({ mes, lista }) => (
                <tbody key={mes}>
                  <tr className="bg-slate-100 border-t border-slate-200">
                    <th scope="colgroup" colSpan={4} className="px-5 py-2.5 text-[#ea580c] font-black uppercase tracking-widest text-xs">
                      {MESES[mes]}
                    </th>
                  </tr>
                  {lista.map((ev) => {
                    const passou = hoje !== null && eventoJaPassou(ev, hoje);
                    const destaque = ev === proximo;
                    return (
                      <tr
                        key={ev.inicio + ev.titulo}
                        className={`border-t border-slate-100 transition-colors ${destaque ? 'bg-orange-50' : 'hover:bg-slate-50'} ${passou ? 'opacity-50' : ''}`}
                      >
                        <td className={`px-5 py-4 align-top ${destaque ? 'border-l-4 border-[#ea580c]' : 'border-l-4 border-transparent'}`}>
                          <span className="block font-black text-[#1e3a8a] text-base">{formatarData(ev)}</span>
                          {ev.detalhe && <span className="block text-xs text-slate-500 font-semibold mt-0.5">{ev.detalhe}</span>}
                        </td>
                        <td className="px-5 py-4 align-top">
                          <span className="font-bold text-slate-900">{ev.titulo}</span>
                          {destaque && (
                            <span className="ml-2 inline-block align-middle bg-[#ea580c] text-white text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full">Próximo</span>
                          )}
                          {passou && (
                            <span className="ml-2 inline-block align-middle bg-slate-200 text-slate-600 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full">Realizado</span>
                          )}
                        </td>
                        <td className="px-5 py-4 align-top text-slate-600">{ev.local ?? '—'}</td>
                        <td className="px-5 py-4 align-top text-center">
                          <span className={`inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${ROTULO_TIPO[ev.tipo].classe}`}>
                            {ROTULO_TIPO[ev.tipo].texto}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              ))}
            </table>
          </div>

          {/* Mobile: cartões por mês */}
          <div className="md:hidden space-y-6">
            {mesesComEventos.map(({ mes, lista }) => (
              <div key={mes}>
                <h2 className="text-[#ea580c] font-black uppercase tracking-widest text-sm mb-2 px-1">{MESES[mes]}</h2>
                <div className="space-y-3">
                  {lista.map((ev) => {
                    const passou = hoje !== null && eventoJaPassou(ev, hoje);
                    const destaque = ev === proximo;
                    return (
                      <div
                        key={ev.inicio + ev.titulo}
                        className={`rounded-xl border p-4 shadow-sm ${destaque ? 'border-[#ea580c] bg-orange-50 border-l-4' : 'border-slate-200 bg-white'} ${passou ? 'opacity-50' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-3 mb-1.5">
                          <div>
                            <span className="font-black text-[#1e3a8a] text-base">{formatarData(ev)}</span>
                            {ev.detalhe && <span className="text-xs text-slate-500 font-semibold ml-2">{ev.detalhe}</span>}
                          </div>
                          <span className={`shrink-0 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${ROTULO_TIPO[ev.tipo].classe}`}>
                            {ROTULO_TIPO[ev.tipo].texto}
                          </span>
                        </div>
                        <p className="font-bold text-slate-900 leading-snug">
                          {ev.titulo}
                          {destaque && (
                            <span className="ml-2 inline-block align-middle bg-[#ea580c] text-white text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full">Próximo</span>
                          )}
                          {passou && (
                            <span className="ml-2 inline-block align-middle bg-slate-200 text-slate-600 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full">Realizado</span>
                          )}
                        </p>
                        {ev.local && (
                          <p className="text-sm text-slate-600 mt-1 flex items-start gap-1.5">
                            <MapPin size={14} className="text-[#ea580c] mt-0.5 shrink-0" />
                            <span>{ev.local}</span>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-slate-500 mt-8">
            Datas, locais e horários sujeitos a alteração. Eventos marcados como &quot;a definir&quot; serão atualizados nesta página e no Instagram oficial da LVPK.
          </p>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. CHAMADA PARA FILIAÇÃO                                 */}
      {/* ======================================================== */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs font-black uppercase text-slate-500 tracking-wider block">
            PARTICIPE DOS EVENTOS OFICIAIS
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1e3a8a] tracking-tight">
            Sua academia está filiada à LVPK?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Apenas academias, árbitros e atletas filiados e em dia com a secretaria da Liga podem participar dos eventos oficiais.
          </p>
          <div className="pt-2">
            <a
              href="/login"
              className="btn-shine inline-flex items-center gap-3 bg-[#ea580c] text-white px-8 py-4 rounded-full font-black text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 shadow-md hover:-translate-y-1 active:translate-y-0"
            >
              <span>FILIAR MINHA ACADEMIA</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Faixa de patrocinadores (dados em components/patrocinadores/dados.ts) */}
      <FaixaPatrocinadores />

      {/* ======================================================== */}
      {/* 5. FOOTER OFICIAL (id="contato")                         */}
      {/* ======================================================== */}
      <footer id="contato" className="bg-[#0f172a] text-slate-300 py-16 border-t-4 border-[#ea580c] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Card Contato */}
          <div className="bg-[#1e293b] p-6 rounded-2xl border border-[#334155] shadow-lg md:col-span-1">
            <h4 className="text-white font-black text-xl mb-4 flex items-center gap-2">
              <Phone className="text-[#ea580c]" size={22} /> Entre em contato
            </h4>
            <div className="space-y-4">
              <div>
                <span className="text-xs text-slate-400 uppercase font-bold block mb-1">Telefone / WhatsApp</span>
                <a href="tel:12997114365" className="text-white hover:text-orange-400 font-bold text-lg transition-colors">
                  (12) 99711-4365
                </a>
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase font-bold block mb-1">E-mail Oficial</span>
                <a href="mailto:ligavaleparaibanadekarate@gmail.com" className="text-blue-300 hover:text-white text-sm font-medium transition-colors break-all">
                  ligavaleparaibanadekarate@gmail.com
                </a>
              </div>
              <div className="pt-2">
                <a 
                  href="/login" 
                  className="btn-shine w-full text-center block bg-[#ea580c] hover:bg-[#c2410c] text-white py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider shadow-md transition-colors"
                >
                  Filie seu Dojo
                </a>
              </div>
            </div>
          </div>

          {/* Horários */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider flex items-center gap-2">
              <Clock size={16} className="text-[#ea580c]" /> Horário de Atendimento
            </h4>
            <div className="space-y-2 text-sm">
              <div>
                <p className="font-bold text-white">Segunda a sexta-feira</p>
                <p className="text-slate-400">9h às 18h</p>
              </div>
              <div className="pt-2">
                <p className="font-bold text-white">Sábado</p>
                <p className="text-slate-400">9h às 13h</p>
              </div>
            </div>
          </div>

          {/* Redes e Links */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">
              Redes Sociais
            </h4>
            <div className="flex gap-3 mb-6">
              <a 
                href="https://www.instagram.com/lvpk2026/" 
                target="_blank" 
                rel="noreferrer" 
                className="w-10 h-10 rounded-full bg-[#1e293b] hover:bg-[#ea580c] text-white flex items-center justify-center transition-all border border-[#334155] hover:scale-110 shadow-sm"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
            </div>

            <h4 className="text-white font-bold mb-2 uppercase text-xs tracking-wider">Links Rápidos</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li><a href="/login#custas" className="hover:text-white transition-colors">Tabela de Custas 2026</a></li>
              <li><a href="/login#documentos" className="hover:text-white transition-colors">Documentos para Filiação</a></li>
              <li><a href="/karate" className="hover:text-white transition-colors">Estilos de Karatê</a></li>
            </ul>

            <div className="mt-4 pt-3 border-t border-slate-800">
              <span className="text-[11px] text-slate-500 block">PIX Oficial da Liga:</span>
              <span className="text-xs text-slate-300 font-bold italic">Em Breve...</span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Liga Vale Paraibana de Karatê (LVPK). Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <a href="/login" className="text-orange-400 hover:text-white font-bold transition-colors">
              Filiar-se à LVPK
            </a>
          </div>
        </div>
      </footer>

      {/* ======================================================== */}
      {/* 6. BOTÃO FLUTUANTE DE VOLTAR AO TOPO                     */}
      {/* ======================================================== */}
      {mostrarVoltarTopo && (
        <button
          onClick={voltarAoTopo}
          className="fixed bottom-6 right-6 z-40 bg-[#ea580c] text-white p-3 rounded-full shadow-lg hover:-translate-y-1 active:translate-y-0 transition-all duration-200 border-2 border-white/40 animate-fade-in"
          title="Voltar ao topo"
          aria-label="Voltar ao topo"
        >
          <ArrowUp size={20} />
        </button>
      )}

    </div>
  );
}
