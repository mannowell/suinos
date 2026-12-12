const express = require('express');
const router = express.Router();
const {
  FASES_VALIDAS,
  CONSUMO_POR_FASE,
  MORTALIDADE_POR_FASE,
  faseValida,
  preverSilo,
  simularDia
} = require('../racao/racaoCalculos');

/**
 * Módulo de ração fundido a partir do valpor (2026-12-12).
 *
 * Contrato (sem estado — nada é gravado nestes endpoints):
 *  GET  /api/racao/constantes  -> fases e constantes de cálculo em uso
 *  POST /api/racao/previsao    -> { silo: {capacidade_kg|capacidade_ton, racao_atual_kg},
 *                                   lotes: [{quantidade_atual, fase_crescimento, temperatura?}],
 *                                   temperatura? }
 *                                 devolve consumo diário, dias restantes,
 *                                 nível de alerta e pedido recomendado.
 *  POST /api/racao/simular-dia -> { silos: [...], lotes: [...] } simulação
 *                                 pura de 1 dia (não altera dados).
 * Erros de validação: 400 com { error } — nunca valores inventados.
 */

router.get('/constantes', (req, res) => {
  res.json({
    fases: FASES_VALIDAS,
    consumo_kg_por_animal_dia: CONSUMO_POR_FASE,
    mortalidade_diaria_por_fase: MORTALIDADE_POR_FASE,
    nota: 'Estimativas de maneio ajustáveis em racao/racaoCalculos.js, não medições.'
  });
});

function loteValido(lote) {
  return lote
    && faseValida(lote.fase_crescimento)
    && Number.isFinite(Number(lote.quantidade_atual))
    && Number(lote.quantidade_atual) >= 0;
}

router.post('/previsao', (req, res) => {
  const { silo, lotes, temperatura } = req.body || {};
  if (!silo || !Array.isArray(lotes)) {
    return res.status(400).json({ error: 'Esperado { silo, lotes[] }' });
  }
  if (!lotes.every(loteValido)) {
    return res.status(400).json({
      error: 'Lote inválido: quantidade_atual >= 0 e fase_crescimento válida são obrigatórios',
      fases_validas: FASES_VALIDAS
    });
  }
  if (temperatura !== undefined
    && (!Number.isFinite(Number(temperatura)) || Number(temperatura) < -20 || Number(temperatura) > 60)) {
    return res.status(400).json({ error: 'Temperatura inválida (esperado entre -20 e 60 °C)' });
  }

  const previsao = preverSilo(silo, lotes, temperatura ?? null);
  if (!previsao) {
    return res.status(400).json({ error: 'Silo inválido: capacidade e racao_atual_kg >= 0 são obrigatórios' });
  }
  return res.json({ success: true, previsao });
});

router.post('/simular-dia', (req, res) => {
  const { silos, lotes } = req.body || {};
  if (!Array.isArray(silos) || !Array.isArray(lotes) || !lotes.every(loteValido)) {
    return res.status(400).json({
      error: 'Esperado { silos[], lotes[] } com lotes válidos',
      fases_validas: FASES_VALIDAS
    });
  }
  const simulacao = simularDia(silos, lotes);
  if (!simulacao) {
    return res.status(400).json({ error: 'Dados de silos/lotes inválidos para simulação' });
  }
  return res.json({ success: true, simulacao: true, aplicado: false, ...simulacao });
});

module.exports = router;
