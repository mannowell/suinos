const { preverSilo, simularDia } = require('./racaoCalculos');

describe('racaoCalculos (fundido do valpor)', () => {
  it('prevê dias restantes e alerta sem mutar dados', () => {
    const silo = { id: 1, capacidade_kg: 10000, racao_atual_kg: 3200 };
    const lotes = [{ id: 1, silo_id: 1, quantidade_atual: 940, fase_crescimento: 'crescimento1' }];
    const copia = JSON.parse(JSON.stringify({ silo, lotes }));
    const previsao = preverSilo(silo, lotes, 26);
    expect(previsao.consumo_diario_kg).toBe(1551);
    expect(previsao.dias_restantes).toBe(2);
    expect(previsao.nivel_alerta).toBe('URGENTE');
    expect({ silo, lotes }).toEqual(copia);
  });

  it('sem lotes: sem previsão, nunca inventada', () => {
    const previsao = preverSilo({ id: 1, capacidade_kg: 10000, racao_atual_kg: 5000 }, []);
    expect(previsao.dias_restantes).toBeNull();
    expect(previsao.nivel_alerta).toBe('SEM_PREVISAO');
  });

  it('simularDia é pura', () => {
    const silos = [{ id: 1, racao_atual_kg: 8500 }];
    const lotes = [{ id: 'L1', silo_id: 1, quantidade_atual: 980, fase_crescimento: 'inicial', temperatura: 28 }];
    const copia = JSON.parse(JSON.stringify({ silos, lotes }));
    expect(simularDia(silos, lotes).mortes_total).toBe(2);
    expect({ silos, lotes }).toEqual(copia);
  });
});
