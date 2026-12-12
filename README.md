# 🐷 Suínos — Monorepo

> Ecossistema completo de **gestão de suínos e granjas**: aplicação móvel, painel web e API. Três aplicações, um repositório.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Node](https://img.shields.io/badge/node-%3E%3D18-brightgreen)

## 📱 Aplicações

| App | Stack | Descrição |
|---|---|---|
| [**mobile**](apps/mobile) | React Native + Expo | App de campo: check-form de pavilhões, relatórios e dados locais offline |
| [**web**](apps/web) | React + SQLite | Painel de gestão da granja (componentes, hooks, seed de dados) |
| [**backend**](apps/backend) | Node.js + Express | API REST — pavilhões, saúde, vacinação, dejetos, manutenção, ração |

## 🏗️ Estrutura

```
suinos/
├── apps/
│   ├── mobile/    # App Expo (ex-suinocare)
│   ├── web/       # Painel React (ex-granja-app)
│   └── backend/   # API Express (ex-suinobackend)
├── docs/
│   └── installation_guide.md
└── README.md
```

> **Fusão do valpor (2026-12-12):** os cálculos de ração do repositório
> `valpor` (consumo por fase, ajuste climático, mortalidade estimada, dias
> restantes, alertas e pedido recomendado) foram fundidos como módulo puro
> testável em `apps/backend/racao/` (endpoints `/api/racao/*`) e
> `apps/web/src/server/services/` (endpoint `GET /api/silos/previsao` +
> previsão no ecrã de Silos). A maternidade suína continua aplicação separada.

> **Consolidação (2026-08-05):** este monorepo unifica 7 repositórios históricos
> (`SuinosApp`, `suinocare`, `suinocultura-app`, `suinofrontend`, `granja-app`,
> `suinobackend`, `pigfeed-manager`). Ficaram os 3 apps mais completos por camada;
> os restantes foram descartados ou arquivados.

## 🚀 Como correr

```bash
# API
cd apps/backend
npm install
npm start          # servidor em :3000 (ver render.yaml)

# Painel web
cd apps/web
npm install
npm run init-db    # cria a base SQLite
npm run seed-db    # dados de exemplo
npm run dev        # painel em :3001

# App móvel
cd apps/mobile
npm install
npx expo start     # Expo Go / emulador
```

## 🔒 Segurança

- Bases SQLite com dados reais **nunca** são versionadas (ver `.gitignore`)
- `node_modules` e artefactos de build excluídos

## 📄 Licença

MIT © [Wellison Oliveira](https://github.com/mannowell)
