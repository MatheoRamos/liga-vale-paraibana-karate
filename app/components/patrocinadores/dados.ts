// ============================================================
// PATROCINADORES DA LVPK
// Para incluir um patrocinador: coloque o logo em public/patrocinadores/
// e adicione um item nesta lista (a ordem da lista é a ordem de exibição).
// ============================================================

export type Patrocinador = {
  nome: string;
  logo: string;          // caminho a partir de /public, ex.: '/patrocinadores/logo.png'
  ramo?: string;         // ex.: 'Material Esportivo'
  site?: string;
  instagram?: string;
  fundoLogo?: string;    // classe Tailwind do fundo atrás do logo (útil para logos escuros)
};

export const patrocinadores: Patrocinador[] = [
  {
    nome: 'MatheoDev',
    logo: '/patrocinadores/matheodev.jpg',
    ramo: 'Criação de Sites',
    site: 'https://matheodev.vercel.app/',
    instagram: 'https://www.instagram.com/matheoramosdev/',
    fundoLogo: 'bg-black',
  },
];
