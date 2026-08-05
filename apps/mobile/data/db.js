// data/db.js
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('suinocare.db');

export const initDatabase = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS registros (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pavilhao_id INTEGER NOT NULL,
        parque_number INTEGER NOT NULL,
        animais_mortos INTEGER DEFAULT 0,
        animais_doentes INTEGER DEFAULT 0,
        agua_funcionando INTEGER DEFAULT 1,
        alimentacao_ok INTEGER DEFAULT 1,
        temperatura REAL,
        fossas_limpas INTEGER DEFAULT 1,
        presenca_pragas INTEGER DEFAULT 0,
        observacoes TEXT,
        data_registro TEXT NOT NULL,
        hora_registro TEXT NOT NULL
      );`
    );
  });
};

export const salvarRegistro = (registro) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        `INSERT INTO registros (
          pavilhao_id, parque_number, animais_mortos, animais_doentes,
          agua_funcionando, alimentacao_ok, temperatura, fossas_limpas,
          presenca_pragas, observacoes, data_registro, hora_registro
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          registro.pavilhaoId,
          registro.parqueNumber,
          registro.animaisMortos,
          registro.animaisDoentes,
          registro.aguaFuncionando ? 1 : 0,
          registro.alimentacaoOk ? 1 : 0,
          registro.temperatura,
          registro.fossasLimpas ? 1 : 0,
          registro.presencaPragas ? 1 : 0,
          registro.observacoes,
          registro.dataRegistro,
          registro.horaRegistro
        ],
        (_, result) => resolve(result),
        (_, error) => reject(error)
      );
    });
  });
};

export const obterRegistrosDoDia = (data) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT * FROM registros WHERE data_registro = ? ORDER BY pavilhao_id, parque_number',
        [data],
        (_, { rows: { _array } }) => resolve(_array),
        (_, error) => reject(error)
      );
    });
  });
};

export const verificarRegistroExiste = (pavilhaoId, parqueNumber, data) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT id FROM registros WHERE pavilhao_id = ? AND parque_number = ? AND data_registro = ?',
        [pavilhaoId, parqueNumber, data],
        (_, { rows: { _array } }) => resolve(_array.length > 0),
        (_, error) => reject(error)
      );
    });
  });
};

export const obterStatusPavilhao = (pavilhaoId, data) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'SELECT COUNT(*) as total FROM registros WHERE pavilhao_id = ? AND data_registro = ?',
        [pavilhaoId, data],
        (_, { rows: { _array } }) => resolve(_array[0].total),
        (_, error) => reject(error)
      );
    });
  });
};