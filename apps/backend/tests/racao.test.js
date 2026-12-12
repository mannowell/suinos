const { test } = require('node:test');
const assert = require('node:assert/strict');
const {
  calcularConsumoDiario,
  preverSilo,
  simularDia
} = require('../racao/racaoCalculos');

test('consumo por fase com fator climático', () => {
  const lote = { quantidade_atual: 1000, fase_crescimento: 'crescimento1', temperatura: 25 };
  assert.equal(calcularConsumoDiario(lote), 1500);
  assert.equal(calcularConsumoDiario(lote, 30), 1650);
  assert.equal(calcularConsumoDiario({ quantidade_atual: 10, fase_crescimento: 'x' }), null);
});

test('preverSilo: dias, alerta e pedido sem mutar dados', () => {
  const silo = { id: 1, capacidade_kg: 12000, racao_atual_kg: 8500 };
  const lotes = [{ id: 'L1', silo_id: 1, quantidade_atual: 980, fase_crescimento: 'inicial', temperatura: 28 }];
  const copia = JSON.parse(JSON.stringify({ silo, lotes }));
  const previsao = preverSilo(silo, lotes);
  assert.equal(previsao.consumo_diario_kg, 1078);
  assert.equal(previsao.dias_restantes, 7);
  assert.equal(previsao.nivel_alerta, 'NORMAL');
  assert.deepEqual({ silo, lotes }, copia);
});

test('simularDia é pura', () => {
  const silos = [{ id: 1, racao_atual_kg: 8500 }];
  const lotes = [{ id: 'L1', silo_id: 1, quantidade_atual: 980, fase_crescimento: 'inicial', temperatura: 28 }];
  const copia = JSON.parse(JSON.stringify({ silos, lotes }));
  const sim = simularDia(silos, lotes);
  assert.equal(sim.mortes_total, 2);
  assert.deepEqual({ silos, lotes }, copia);
});

test('POST /api/racao/previsao valida e calcula', async () => {
  const app = require('../server');
  const server = app.listen(0);
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    const ok = await fetch(`${base}/api/racao/previsao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        silo: { capacidade_kg: 10000, racao_atual_kg: 3200 },
        lotes: [{ quantidade_atual: 940, fase_crescimento: 'crescimento1', temperatura: 26 }]
      })
    });
    assert.equal(ok.status, 200);
    const corpo = await ok.json();
    assert.equal(corpo.previsao.dias_restantes, 2);
    assert.equal(corpo.previsao.nivel_alerta, 'URGENTE');

    const mau = await fetch(`${base}/api/racao/previsao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ silo: { capacidade_kg: 10000, racao_atual_kg: 1 }, lotes: [{ quantidade_atual: -1, fase_crescimento: 'x' }] })
    });
    assert.equal(mau.status, 400);
  } finally {
    server.close();
  }
});
