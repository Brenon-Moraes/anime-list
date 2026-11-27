import type { TrendingAnime, HeroAnime } from '../types/anime'

// Dados locais do banner principal
export const heroAnime: HeroAnime = {
  id: 5049,
  tag: '★ #1 no Ranking ANIQuim',
  title: 'Fullmetal Alchemist: Brotherhood',
  alt: 'Banner principal do anime Fullmetal Alchemist: Brotherhood',
  imageUrl: 'https://assets.aniquim.com.br/animes/5049/large.webp',
  description:
    'Dois irmãos, Edward e Alphonse Elric, pagam um preço alto ao tentarem a transmutação humana proibida. Para recuperar o que perderam, lançam-se em busca da Pedra Filosofal, enfrentando conspirações e forças que operam nas sombras.',
  score: '9.4 / 10',
  members: '1091 Membros',
}

// Listagem secundária mantida em vetor local
export const trendingAnimes: TrendingAnime[] = [
  {
    id: 20237,
    rankBadge: '#1 HOT',
    title: 'Diários de uma Apotecária',
    alt: 'Poster do anime Diários de uma Apotecária (3ª Temporada)',
    imageUrl: 'https://assets.aniquim.com.br/animes/20237/large-19383639bfc7.webp',
    genre: 'Drama',
    score: '9.1',
  },
  {
    id: 5580,
    rankBadge: '#2 HOT',
    title: 'Black Clover',
    alt: 'Poster do anime Black Clover (2ª Temporada)',
    imageUrl: 'https://assets.aniquim.com.br/animes/5580/large-cd19ff7442eb.webp',
    genre: 'Ação',
    score: '9.1',
  },
  {
    id: 21561,
    rankBadge: '#3 HOT',
    title: 'Bleach: TYBW',
    alt: 'Poster do anime Bleach: Thousand-Year Blood War - A Calamidade',
    imageUrl: 'https://assets.aniquim.com.br/animes/21561/large-46495104dd07.webp',
    genre: 'Ação',
    score: '9.1',
  },
  {
    id: 12905,
    rankBadge: '#4 HOT',
    title: 'Dragon Ball Super: Beerus',
    alt: 'Poster do anime Dragon Ball Super: Beerus',
    imageUrl: 'https://assets.aniquim.com.br/animes/12905/large-e08b8d2e8bd3.webp',
    genre: 'Ação',
    score: '8.7',
  },
  {
    id: 5578,
    rankBadge: '#5 HOT',
    title: 'Cyberpunk: Mercenários',
    alt: 'Poster do anime Cyberpunk: Mercenários (Edgerunners 2)',
    imageUrl: 'https://assets.aniquim.com.br/animes/5578/large-379c664ddc33.webp',
    genre: 'Sci-Fi',
    score: '8.2',
  },
  {
    id: 24861,
    rankBadge: '#6 HOT',
    title: 'Tempal: Item no Chikara',
    alt: 'Poster do anime Tempal: Item no Chikara',
    imageUrl: 'https://assets.aniquim.com.br/animes/24861/large-b82a19078884.webp',
    genre: 'Fantasia',
    score: '7.9',
  },
]
