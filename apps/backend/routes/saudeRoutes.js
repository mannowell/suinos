const express = require('express');
const router = express.Router();
const { registrarVacina, registrarMedicacao, obterRegistrosSaudePorPavilhao } = require('../models/saudeModel');

// Registrar vacina
router.post('/vacina', (req, res) => {
  const { pavilhaoId, nomeVacina, dataAplicacao } = req.body;

  if (!pavilhaoId || !nomeVacina) {
    return res.status(400).json({ mensagem: 'Pavilhão e nome da vacina são obrigatórios.' });
  }

  const registro = registrarVacina(parseInt(pavilhaoId), nomeVacina, dataAplicacao);
  res.json({ mensagem: 'Vacina registrada com sucesso.', registro });
});

// Registrar medicação
router.post('/medicacao', (req, res) => {
  const { pavilhaoId, nomeMedicacao, dosagem, motivo } = req.body;

  if (!pavilhaoId || !nomeMedicacao || !dosagem || !motivo) {
    return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios.' });
  }

  const registro = registrarMedicacao(parseInt(pavilhaoId), nomeMedicacao, dosagem, motivo);
  res.json({ mensagem: 'Medicação registrada com sucesso.', registro });
});

// Consultar registros de saúde por pavilhão
router.get('/:pavilhaoId', (req, res) => {
  const pavilhaoId = parseInt(req.params.pavilhaoId);
  const registros = obterRegistrosSaudePorPavilhao(pavilhaoId);
  res.json(registros);
});

module.exports = router;
