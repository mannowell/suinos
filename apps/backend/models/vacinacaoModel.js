const vacinacoes = [];

function registrarVacina(pavilhaoId, vacina, data, dosagem) {
  vacinacoes.push({
    pavilhaoId,
    vacina,
    data,
    dosagem,
  });
}

function obterHistoricoVacinas(pavilhaoId) {
  return vacinacoes.filter(v => v.pavilhaoId === pavilhaoId);
}

module.exports = { vacinacoes, registrarVacina, obterHistoricoVacinas };
