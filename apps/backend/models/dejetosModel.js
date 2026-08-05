const registrosDejetos = [];

function registrarDejetos(pavilhaoId, quantidade) {
  const registro = {
    id: registrosDejetos.length + 1,
    pavilhaoId,
    quantidade,
    data: new Date().toISOString(),
  };
  registrosDejetos.push(registro);
  return registro;
}

function calcularTotalDejetos(pavilhaoId) {
  return registrosDejetos
    .filter(r => r.pavilhaoId === pavilhaoId)
    .reduce((total, r) => total + r.quantidade, 0);
}

function obterRegistrosDejetos() {
  return registrosDejetos;
}

module.exports = { registrarDejetos, calcularTotalDejetos, obterRegistrosDejetos };
