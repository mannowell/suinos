const express = require('express');
const cors = require('cors');
const app = express();
const pavilhaoRoutes = require('./routes/pavilhaoRoutes');
const vacinacaoRoutes = require('./routes/vacinacaoRoutes');
const manutencaoRoutes = require('./routes/manutencaoRoutes');
const dejetosRoutes = require('./routes/dejetosRoutes');
const saudeRoutes = require('./routes/saudeRoutes');


// Middleware para permitir requisições de outros domínios
app.use(cors());
app.use(express.json());
app.use('/api/pavilhoes', pavilhaoRoutes);
app.use('/api/vacinacao', vacinacaoRoutes);
app.use('/api/manutencao', manutencaoRoutes);
app.use('/api/dejetos', dejetosRoutes);
app.use('/api/saude', saudeRoutes);

// Rota inicial de teste
app.get('/', (req, res) => {
  res.send('Servidor rodando!');
});

// Porta para o servidor
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
