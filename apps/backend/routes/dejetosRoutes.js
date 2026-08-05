const express = require('express');
const router = express.Router();
const { registrarDejetos, calcularTotalDejetos, obterRegistrosDejetos } = require('../models/dejetosModel');

// Registrar quantidade de dejetos gerados
router.post('/', (req, res) => {
  const { pavilhaoId, quantidade } = req.body;

  if (!pavilhaoId || !quantidade) {
    return res.status(400).json({ mensagem: 'Pavilhão e quantidade são obrigatórios.' });
  }

  const registro = registrarDejetos(parseInt(pavilhaoId), parseFloat(quantidade));
  res.json({ mensagem: 'Registro de dejetos salvo.', registro });
});

// Consultar total de dejetos por pavilhão
router.get('/total/:pavilhaoId', (req, res) => {
  const pavilhaoId = parseInt(req.params.pavilhaoId);
  const total = calcularTotalDejetos(pavilhaoId);
  res.json({ pavilhaoId, total });
});

// Consultar todos os registros de dejetos
router.get('/', (req, res) => {
  const registros = obterRegistrosDejetos();
  res.json(registros);
});

module.exports = router;
