const express = require('express');
const router = express.Router();
const { registrarManutencao, atualizarStatusManutencao, obterManutencoes } = require('../models/manutencaoModel');

// Registrar nova manutenção
router.post('/', (req, res) => {
  const { tipo, descricao, pavilhaoId } = req.body;

  if (!tipo || !descricao || !pavilhaoId) {
    return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios.' });
  }

  const manutencao = registrarManutencao(tipo, descricao, parseInt(pavilhaoId));
  res.json({ mensagem: 'Solicitação de manutenção registrada.', manutencao });
});

// Atualizar status de manutenção
router.patch('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ mensagem: 'Status é obrigatório.' });
  }

  const manutencaoAtualizada = atualizarStatusManutencao(id, status);
  if (!manutencaoAtualizada) {
    return res.status(404).json({ mensagem: 'Manutenção não encontrada.' });
  }

  res.json({ mensagem: 'Status atualizado.', manutencaoAtualizada });
});

// Consultar solicitações de manutenção
router.get('/', (req, res) => {
  const { status } = req.query;
  const manutencoes = obterManutencoes(status);
  res.json(manutencoes);
});

module.exports = router;
