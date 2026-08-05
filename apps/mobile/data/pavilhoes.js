// data/pavilhoes.js
export const pavilhoes = [
  {
    id: 1,
    name: 'Pavilhão 7',
    parques: [1, 2, 3, 4, 5, 6, 7, 8],
    animaisPorParque: 80
  },
  {
    id: 2,
    name: 'Pavilhão 6',
    parques: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    animaisPorParque: 70
  },
  {
    id: 3,
    name: 'Pavilhão 5',
    parques: [1, 2, 3, 4, 5, 6],
    animaisPorParque: 90
  },
  {
    id: 4,
    name: 'Pavilhão 4',
    parques: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    animaisPorParque: 75
  },
  {
    id: 5,
    name: 'Pavilhão 3',
    parques: [1, 2, 3, 4, 5, 6, 7],
    animaisPorParque: 85
  },
  {
    id: 6,
    name: 'Pavilhão 2',
    parques: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    animaisPorParque: 60
  },
  {
    id: 7,
    name: 'Pavilhão 1',
    parques: [1, 2, 3, 4, 5],
    animaisPorParque: 100
  }
];

export const getTotalAnimaisPavilhao = (pavilhao) => {
  return pavilhao.parques.length * pavilhao.animaisPorParque;
};

export const getTotalAnimaisGranja = () => {
  return pavilhoes.reduce((total, pavilhao) => {
    return total + getTotalAnimaisPavilhao(pavilhao);
  }, 0);
};