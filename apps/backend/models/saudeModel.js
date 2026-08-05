const registrosSaude = [];

function registrarVacina(pavilhaoId, nomeVacina, dataAplicacao) {
  const registro = {
    id: registrosSaude.length + 1,
    pavilhaoId,
    tipo: 'vacina',
    nome: nomeVacina,
    dataAplicacao: dataAplicacao || new Date().toISOString(),
  };
  registrosSaude.push(registro);
  return registro;
}

function registrarMedicacao(pavilhaoId, nomeMedicacao, dosagem, motivo) {
  const registro = {
    id: registrosSaude.length + 1,
    pavilhaoId,
    tipo: 'medicacao',
    nome: nomeMedicacao,
    dosagem,
    motivo,
    dataAplicacao: new Date().toISOString(),
  };
  registrosSaude.push(registro);
  return registro;
}

function obterRegistrosSaudePorPavilhao(pavilhaoId) {
  return registrosSaude.filter(r => r.pavilhaoId === pavilhaoId);
}

module.exports = { registrarVacina, registrarMedicacao, obterRegistrosSaudePorPavilhao };
