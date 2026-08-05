const manutencoes = [];

function registrarManutencao(tipo, descricao, pavilhaoId) {
  const novaManutencao = {
    id: manutencoes.length + 1,
    tipo,
    descricao,
    pavilhaoId,
    status: 'pendente',
    dataSolicitacao: new Date().toISOString(),
  };
  manutencoes.push(novaManutencao);
  return novaManutencao;
}

function atualizarStatusManutencao(id, status) {
  const manutencao = manutencoes.find(m => m.id === id);
  if (manutencao) {
    manutencao.status = status;
  }
  return manutencao;
}

function obterManutencoes(status) {
  if (status) {
    return manutencoes.filter(m => m.status === status);
  }
  return manutencoes;
}

module.exports = { registrarManutencao, atualizarStatusManutencao, obterManutencoes };
