const express = require('express');
const router = express.Router();
const { registrarVacina, obterHistoricoVacinas } = require('../models/vacinacaoModel');

// Registrar uma nova vacina
router.post('/:id', (req, res) => {
  const pavilhaoId = parseInt(req.params.id);
  const { vacina, data, dosagem } = req.body;

  if (!vacina || !data || !dosagem) {
    return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios.' });
  }

  registrarVacina(pavilhaoId, vacina, data, dosagem);
  res.json({ mensagem: 'Vacinação registrada com sucesso!' });
});

// Obter histórico de vacinas de um pavilhão
router.get('/:id', (req, res) => {
  const pavilhaoId = parseInt(req.params.id);
  const historico = obterHistoricoVacinas(pavilhaoId);

  if (historico.length === 0) {
    return res.status(404).json({ mensagem: 'Nenhuma vacina encontrada para este pavilhão.' });
  }

  res.json(historico);
});

module.exports = router;
