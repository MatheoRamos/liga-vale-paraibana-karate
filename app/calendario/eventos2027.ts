// ============================================================
// CALENDÁRIO OFICIAL 2027 — LVPK
// Para atualizar o calendário, edite apenas esta lista.
// Datas no formato AAAA-MM-DD. Use "fim" para eventos de vários dias.
// ============================================================

import { useSyncExternalStore } from 'react';

export type TipoEvento = 'liga' | 'online' | 'nacional' | 'internacional';

export type Evento = {
  inicio: string;
  fim?: string;
  detalhe?: string; // dia da semana e/ou horário
  titulo: string;
  local?: string;   // local ou observação
  tipo: TipoEvento;
};

export const ANO_CALENDARIO = 2027;

export const eventos2027: Evento[] = [
  { inicio: '2027-01-23', detalhe: 'Sábado', titulo: 'Gashuku', local: 'Seminário Técnico · Ginásio Poliesportivo Companhia de Artes e Esportes (Cachoeira Paulista – SP)', tipo: 'liga' },
  { inicio: '2027-02-14', detalhe: 'Domingo · 18h30', titulo: 'Reunião de Dirigentes e Professores', local: 'Online', tipo: 'online' },
  { inicio: '2027-02-28', detalhe: 'Domingo · 18h30', titulo: 'Clínica de Arbitragem', local: 'Online', tipo: 'online' },
  { inicio: '2027-03-14', titulo: '1º Campeonato Liga Vale Paraibana de Karatê – LVPK', local: 'Abertura', tipo: 'liga' },
  { inicio: '2027-06-12', titulo: 'Treino Pré-Copa Regional', local: 'Aberto aos atletas participantes · Local e horário a definir', tipo: 'liga' },
  { inicio: '2027-07-11', titulo: 'Copa Regional LVPK', local: 'Local a definir', tipo: 'liga' },
  { inicio: '2027-07-25', titulo: 'Treino da Seleção', local: 'Local e horário a definir', tipo: 'liga' },
  { inicio: '2027-08-12', fim: '2027-08-15', titulo: 'Campeonato Brasileiro', local: 'Teresópolis – RJ', tipo: 'nacional' },
  { inicio: '2027-09-23', fim: '2027-09-26', titulo: 'Pan-American Karate Championship', local: 'Lima – Peru', tipo: 'internacional' },
  { inicio: '2027-10-07', fim: '2027-10-09', titulo: 'Club World Championship Brazil', local: 'Recife – PE', tipo: 'internacional' },
  { inicio: '2027-12-05', titulo: 'Cerimônia de Melhores do Ano', local: 'Encerramento · Local e horário a definir', tipo: 'liga' },
];

export const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

export const ROTULO_TIPO: Record<TipoEvento, { texto: string; classe: string }> = {
  liga: { texto: 'LVPK', classe: 'bg-orange-100 text-orange-700 border-orange-200' },
  online: { texto: 'Online', classe: 'bg-sky-100 text-sky-700 border-sky-200' },
  nacional: { texto: 'Nacional', classe: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  internacional: { texto: 'Internacional', classe: 'bg-purple-100 text-purple-700 border-purple-200' },
};

const dia = (iso: string) => iso.slice(8, 10);
const mes = (iso: string) => iso.slice(5, 7);

/** "23/01" ou "12 a 15/08" */
export function formatarData(ev: Evento): string {
  if (!ev.fim) return `${dia(ev.inicio)}/${mes(ev.inicio)}`;
  if (mes(ev.inicio) === mes(ev.fim)) return `${dia(ev.inicio)} a ${dia(ev.fim)}/${mes(ev.fim)}`;
  return `${dia(ev.inicio)}/${mes(ev.inicio)} a ${dia(ev.fim)}/${mes(ev.fim)}`;
}

/** Data de hoje em AAAA-MM-DD (fuso local) */
export function hojeISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function eventoJaPassou(ev: Evento, hoje: string): boolean {
  return (ev.fim ?? ev.inicio) < hoje;
}

/** Eventos que ainda não terminaram, a partir de hoje */
export function proximosEventos(hoje: string, quantidade: number): Evento[] {
  return eventos2027.filter((ev) => !eventoJaPassou(ev, hoje)).slice(0, quantidade);
}

const semInscricao = () => () => {};

/**
 * Data de hoje (AAAA-MM-DD) lida só no navegador; no servidor retorna null,
 * evitando divergência de hidratação.
 */
export function useHoje(): string | null {
  return useSyncExternalStore(semInscricao, hojeISO, () => null);
}
