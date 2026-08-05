const express = require('express');
const router = express.Router();
const { pavilhoes, calcularConsumo, verificarReabastecimento } = require('../models/pavilhaoModel');

// Obter todos os pavilhões
router.get('/', (req, res) => {
  res.json(pavilhoes);
});

// Obter informações de um pavilhão específico
router.get('/:id', (req, res) => {
  const pavilhaoId = parseInt(req.params.id);
  const pavilhao = pavilhoes.find(p => p.id === pavilhaoId);
  if (!pavilhao) {
    return res.status(404).json({ mensagem: 'Pavilhão não encontrado.' });
  }
  res.json(pavilhao);
});

// Calcular consumo diário de ração
router.get('/:id/consumo', (req, res) => {
  const pavilhaoId = parseInt(req.params.id);
  const pavilhao = pavilhoes.find(p => p.id === pavilhaoId);
  if (!pavilhao) {
    return res.status(404).json({ mensagem: 'Pavilhão não encontrado.' });
  }
  const consumo = calcularConsumo(pavilhao);
  res.json({ consumoDiario: consumo, unidade: 'kg' });
});

// Verificar dias restantes para reabastecimento
router.get('/:id/reabastecimento', (req, res) => {
  const pavilhaoId = parseInt(req.params.id);
  const pavilhao = pavilhoes.find(p => p.id === pavilhaoId);
  if (!pavilhao) {
    return res.status(404).json({ mensagem: 'Pavilhão não encontrado.' });
  }
  const diasRestantes = verificarReabastecimento(pavilhao);
  res.json({ diasRestantes });
});

module.exports = router;
