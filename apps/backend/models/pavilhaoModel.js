// Estrutura de dados dos pavilhões
const pavilhoes = [
  {
    id: 1,
    nome: 'Pavilhão 1',
    capacidade: 1000,
    racaoAtual: 'Inicial', // Fases: Inicial, Crescimento, Finalização
    quantidadeRacao: 12000, // Capacidade inicial do silo em kg
    consumoDiario: 0.5, // kg por suíno/dia para a ração inicial
    suinosAtuais: 1000,
    dataEntrada: '2025-02-01',
  },
  {
    id: 2,
    nome: 'Pavilhão 2',
    capacidade: 1000,
    racaoAtual: 'Inicial',
    quantidadeRacao: 12000,
    consumoDiario: 0.5,
    suinosAtuais: 1000,
    dataEntrada: '2025-02-01',
  },
];

function calcularConsumo(pavilhao) {
  const consumoTotal = pavilhao.consumoDiario * pavilhao.suinosAtuais;
  return consumoTotal; // Consumo total diário
}

function verificarReabastecimento(pavilhao) {
  const consumoTotal = calcularConsumo(pavilhao);
  const diasRestantes = Math.floor(pavilhao.quantidadeRacao / consumoTotal);
  return diasRestantes;
}

module.exports = { pavilhoes, calcularConsumo, verificarReabastecimento };
