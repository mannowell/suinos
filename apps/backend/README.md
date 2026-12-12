# SuinoBackend

[![Build](https://img.shields.io/badge/build-passing-brightgreen)](https://github.com/mannowell/suinobackend)
[![License](https://img.shields.io/badge/license-ISC-blue)](./LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-orange)](https://github.com/mannowell/suinobackend/releases)
[![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-green)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/express-4.21.2-black?logo=express)](https://expressjs.com/)

API REST para gerenciamento de granjas de suínos, com controle de pavilhões, vacinação, manutenção, dejetos e saúde animal.

---

## 🛠️ Tecnologias

- **Runtime:** Node.js
- **Framework:** Express.js 4.21.2
- **CORS:** cors 2.8.5
- **Deploy:** Render (render.yaml incluso)

---

## ✨ Funcionalidades

- **Pavilhões** — Listagem, detalhes, cálculo de consumo de ração e verificação de reabastecimento
- **Vacinação** — Registro e histórico de vacinas por pavilhão
- **Manutenção** — Registro de solicitações e atualização de status
- **Dejetos** — Registro e consulta de dejetos gerados por pavilhão
- **Saúde** — Registro de vacinas e medicações, consulta por pavilhão
- **Ração** — Previsão de consumo/reabastecimento e simulação pura de 1 dia (módulo fundido do valpor, sem estado)

---

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/) >= 14.0.0
- [npm](https://www.npmjs.com/) >= 6.0.0

---

## 🚀 Instalação e Execução

```bash
# Clonar o repositório
git clone https://github.com/mannowell/suinobackend.git
cd suinobackend

# Instalar dependências
npm install

# Iniciar o servidor
node server.js
```

O servidor estará disponível em `http://localhost:5000`.

### Usando o script de inicialização:

```bash
./start.sh
```

---

## 📁 Estrutura do Projeto

```
suinobackend/
├── models/                    # Modelos de dados
│   ├── dejetosModel.js        # Modelo de dejetos
│   ├── manutencaoModel.js     # Modelo de manutenção
│   ├── pavilhaoModel.js       # Modelo de pavilhões
│   ├── saudeModel.js          # Modelo de saúde
│   └── vacinacaoModel.js      # Modelo de vacinação
├── routes/                    # Rotas da API
│   ├── dejetosRoutes.js       # Rotas de dejetos
│   ├── manutencaoRoutes.js    # Rotas de manutenção
│   ├── pavilhaoRoutes.js      # Rotas de pavilhões
│   ├── saudeRoutes.js         # Rotas de saúde
│   ├── vacinacaoRoutes.js     # Rotas de vacinação
│   └── routes.js              # Rotas auxiliares
├── server.js                  # Ponto de entrada do servidor
├── package.json
├── render.yaml                # Configuração de deploy no Render
└── start.sh                   # Script de inicialização
```

---

## 📖 Uso

A API pode ser consumida por qualquer cliente HTTP (Postman, Insomnia, curl, etc.):

```bash
# Verificar se o servidor está rodando
curl http://localhost:5000/

# Listar todos os pavilhões
curl http://localhost:5000/api/pavilhoes

# Registrar vacinação
curl -X POST http://localhost:5000/api/vacinacao/1 \
  -H "Content-Type: application/json" \
  -d '{"vacina": "Foot-and-Mouth", "data": "2024-01-15", "dosagem": "5ml"}'
```

---

## 🔌 API Endpoints

### Pavilhões

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/pavilhoes` | Listar todos os pavilhões |
| `GET` | `/api/pavilhoes/:id` | Detalhes de um pavilhão |
| `GET` | `/api/pavilhoes/:id/consumo` | Calcular consumo diário de ração |
| `GET` | `/api/pavilhoes/:id/reabastecimento` | Verificar dias para reabastecimento |

### Vacinação

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/vacinacao/:id` | Histórico de vacinas do pavilhão |
| `POST` | `/api/vacinacao/:id` | Registrar nova vacina |

### Manutenção

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/manutencao` | Listar manutenções (filtro por `?status=`) |
| `POST` | `/api/manutencao` | Registrar nova manutenção |
| `PATCH` | `/api/manutencao/:id` | Atualizar status de manutenção |

### Dejetos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/dejetos` | Listar todos os registros de dejetos |
| `GET` | `/api/dejetos/:pavilhaoId` | Total de dejetos por pavilhão |
| `POST` | `/api/dejetos` | Registrar quantidade de dejetos |

### Ração (fundido do valpor)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/racao/constantes` | Fases e constantes de cálculo em uso |
| `POST` | `/api/racao/previsao` | Consumo diário, dias restantes, alerta e pedido recomendado para um silo + lotes |
| `POST` | `/api/racao/simular-dia` | Simulação pura de 1 dia (não altera dados) |

### Saúde

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/api/saude/:pavilhaoId` | Registros de saúde por pavilhão |
| `POST` | `/api/saude/vacina` | Registrar vacina |
| `POST` | `/api/saude/medicacao` | Registrar medicação |

---

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas alterações (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

---

## 👤 Autor

**Wellison Oliveira (mannowell)**

- GitHub: [@mannowell](https://github.com/mannowell)

---

## 📄 Licença

Este projeto está sob a licença ISC. Veja o arquivo [LICENSE](./LICENSE) para mais detalhes.
