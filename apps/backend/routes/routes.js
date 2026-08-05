const express = require("express");
const db = require("./database");
const router = express.Router();

// Registrar consumo de ração
router.post("/alimentacao", (req, res) => {
    const { pavilhao_id, tipo_racao, quantidade_consumo } = req.body;

    if (!pavilhao_id || !tipo_racao || !quantidade_consumo) {
        return res.status(400).json({ error: "Preencha todos os campos" });
    }

    // Registrar consumo de ração
    const sqlInsert = "INSERT INTO alimentacao (pavilhao_id, tipo_racao, quantidade_consumo) VALUES (?, ?, ?)";
    db.run(sqlInsert, [pavilhao_id, tipo_racao, quantidade_consumo], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        // Atualizar estoque do silo
        const sqlUpdateEstoque = "UPDATE estoque_racao SET quantidade_atual = quantidade_atual - ? WHERE pavilhao_id = ?";
        db.run(sqlUpdateEstoque, [quantidade_consumo, pavilhao_id], function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            // Verificar se estoque está abaixo de 20%
            const sqlCheckEstoque = "SELECT quantidade_atual FROM estoque_racao WHERE pavilhao_id = ?";
            db.get(sqlCheckEstoque, [pavilhao_id], (err, row) => {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }

                if (row && row.quantidade_atual < 2400) {
                    return res.status(200).json({
                        message: "Alerta: O nível de ração está abaixo de 20% da capacidade do silo!",
                        id: this.lastID,
                        pavilhao_id,
                        tipo_racao,
                        quantidade_consumo
                    });
                }

                res.status(201).json({ id: this.lastID, pavilhao_id, tipo_racao, quantidade_consumo });
            });
        });
    });
});

// Obter histórico de consumo de ração
router.get("/alimentacao", (req, res) => {
    db.all("SELECT * FROM alimentacao", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Registrar vacina ou medicação
router.post("/saude", (req, res) => {
    const { pavilhao_id, tipo, nome, data_aplicacao, dosagem, motivo } = req.body;

    if (!pavilhao_id || !tipo || !nome || !data_aplicacao || !dosagem || !motivo) {
        return res.status(400).json({ error: "Preencha todos os campos" });
    }

    const sql = "INSERT INTO saude (pavilhao_id, tipo, nome, data_aplicacao, dosagem, motivo) VALUES (?, ?, ?, ?, ?, ?)";
    db.run(sql, [pavilhao_id, tipo, nome, data_aplicacao, dosagem, motivo], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ id: this.lastID, message: "Registro de saúde adicionado com sucesso!" });
    });
});

// Obter todos os registros de saúde
router.get("/saude", (req, res) => {
    db.all("SELECT * FROM saude", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Registrar volume de dejetos gerados e escoados
router.post("/gestao-ambiental", (req, res) => {
    const { pavilhao_id, data, volume_gerado, volume_escoado } = req.body;

    if (!pavilhao_id || !data || !volume_gerado || volume_escoado === undefined) {
        return res.status(400).json({ error: "Preencha todos os campos" });
    }

    const sql = "INSERT INTO gestao_ambiental (pavilhao_id, data, volume_gerado, volume_escoado) VALUES (?, ?, ?, ?)";
    db.run(sql, [pavilhao_id, data, volume_gerado, volume_escoado], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ id: this.lastID, message: "Registro ambiental adicionado com sucesso!" });
    });
});

// Obter todos os registros ambientais
router.get("/gestao-ambiental", (req, res) => {
    db.all("SELECT * FROM gestao_ambiental", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Registrar uma nova manutenção
router.post("/manutencoes", (req, res) => {
    const { pavilhao_id, data_solicitacao, tipo, descricao } = req.body;

    if (!pavilhao_id || !data_solicitacao || !tipo || !descricao) {
        return res.status(400).json({ error: "Preencha todos os campos" });
    }

    const sql = "INSERT INTO manutencoes (pavilhao_id, data_solicitacao, tipo, descricao, status) VALUES (?, ?, ?, ?, 'pendente')";
    db.run(sql, [pavilhao_id, data_solicitacao, tipo, descricao], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ id: this.lastID, message: "Solicitação de manutenção registrada!" });
    });
});

// Obter todas as manutenções
router.get("/manutencoes", (req, res) => {
    db.all("SELECT * FROM manutencoes", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Atualizar status de uma manutenção
router.put("/manutencoes/:id", (req, res) => {
    const { status, data_conclusao } = req.body;
    const { id } = req.params;

    if (!status) {
        return res.status(400).json({ error: "Status é obrigatório" });
    }

    const sql = "UPDATE manutencoes SET status = ?, data_conclusao = ? WHERE id = ?";
    db.run(sql, [status, data_conclusao || null, id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "Manutenção atualizada com sucesso!" });
    });
});


module.exports = router;
