"use client";

import { useEffect, useRef, useState } from 'react';

const INTERVALO_AUTO_MS = 3500;    // tempo entre cada avanço automático
const PAUSA_APOS_CLIQUE_MS = 7000; // após clicar nas setas/bolinhas, espera antes de voltar a rolar sozinho

/**
 * Lógica do carrossel horizontal de patrocinadores.
 * - Só ativa rolagem/setas/bolinhas quando os itens não cabem na tela.
 * - Avança sozinho, pausando com mouse em cima, toque, foco e para quem prefere menos animação.
 * @param gapPx espaço entre os itens do trilho, em pixels (deve bater com a classe gap-* usada)
 */
export function useCarrossel(gapPx: number) {
  const trilhoRef = useRef<HTMLDivElement>(null);
  const pausadoRef = useRef(false);
  const pausaManualRef = useRef(false);
  const timerPausaRef = useRef<number | undefined>(undefined);

  const [temRolagem, setTemRolagem] = useState(false);
  const [numPaginas, setNumPaginas] = useState(1);
  const [indiceAtivo, setIndiceAtivo] = useState(0);

  // Distância de um item (largura + espaço entre itens)
  const passo = () => {
    const primeiro = trilhoRef.current?.firstElementChild as HTMLElement | null;
    return primeiro ? primeiro.offsetWidth + gapPx : 300;
  };

  const estaNoFim = (t: HTMLDivElement) => t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;

  // Verifica se os itens cabem na tela
  useEffect(() => {
    const trilho = trilhoRef.current;
    if (!trilho) return;
    const medir = () => {
      const primeiro = trilho.firstElementChild as HTMLElement | null;
      const p = primeiro ? primeiro.offsetWidth + gapPx : 300;
      const excedente = trilho.scrollWidth - trilho.clientWidth;
      setTemRolagem(excedente > 1);
      setNumPaginas(excedente > 1 ? Math.ceil(excedente / p) + 1 : 1);
    };
    const observador = new ResizeObserver(medir);
    observador.observe(trilho);
    return () => observador.disconnect();
  }, [gapPx]);

  // Rolagem automática
  useEffect(() => {
    if (!temRolagem) return;
    const id = window.setInterval(() => {
      const trilho = trilhoRef.current;
      if (!trilho || pausadoRef.current || pausaManualRef.current) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const primeiro = trilho.firstElementChild as HTMLElement | null;
      const p = primeiro ? primeiro.offsetWidth + gapPx : 300;
      if (estaNoFim(trilho)) trilho.scrollTo({ left: 0, behavior: 'smooth' });
      else trilho.scrollBy({ left: p, behavior: 'smooth' });
    }, INTERVALO_AUTO_MS);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(timerPausaRef.current);
    };
  }, [temRolagem, gapPx]);

  const aoRolar = () => {
    const trilho = trilhoRef.current;
    if (!trilho) return;
    setIndiceAtivo(estaNoFim(trilho) ? numPaginas - 1 : Math.round(trilho.scrollLeft / passo()));
  };

  const pausarAposClique = () => {
    pausaManualRef.current = true;
    window.clearTimeout(timerPausaRef.current);
    timerPausaRef.current = window.setTimeout(() => { pausaManualRef.current = false; }, PAUSA_APOS_CLIQUE_MS);
  };

  const irPara = (indice: number) => {
    pausarAposClique();
    trilhoRef.current?.scrollTo({ left: indice * passo(), behavior: 'smooth' });
  };

  const mover = (direcao: 1 | -1) => {
    pausarAposClique();
    const trilho = trilhoRef.current;
    if (!trilho) return;
    if (direcao === 1 && estaNoFim(trilho)) trilho.scrollTo({ left: 0, behavior: 'smooth' });
    else if (direcao === -1 && trilho.scrollLeft <= 4) trilho.scrollTo({ left: trilho.scrollWidth, behavior: 'smooth' });
    else trilho.scrollBy({ left: direcao * passo(), behavior: 'smooth' });
  };

  // Espalhar no elemento que envolve o carrossel: {...eventosPausa}
  const pausar = () => { pausadoRef.current = true; };
  const retomar = () => { pausadoRef.current = false; };
  const eventosPausa = {
    onMouseEnter: pausar,
    onMouseLeave: retomar,
    onTouchStart: pausar,
    onTouchEnd: retomar,
    onFocus: pausar,
    onBlur: retomar,
  };

  return { trilhoRef, temRolagem, numPaginas, indiceAtivo, aoRolar, irPara, mover, eventosPausa };
}
