# 🐷 SuinoCare - Aplicativo de Gerenciamento de Granja

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![React Native](https://img.shields.io/badge/React%20Native-0.73-61DAFB?logo=react)
![Expo](https://img.shields.io/badge/Expo-50.x-000020?logo=expo)
![SQLite](https://img.shields.io/badge/SQLite-Expo%20SQLite-003B57?logo=sqlite)
![Platform](https://img.shields.io/badge/Platform-Android-3DDC84?logo=android)

## 📱 Sobre o Aplicativo

O **SuinoCare** é um aplicativo desenvolvido para auxiliar no gerenciamento diário de uma granja de suínos em fase de engorda. O app permite registrar as rondas diárias nos pavilhões, facilitando o controle sanitário, de saúde animal, alimentação e manutenção.

### Funcionalidades Principais:
- ✅ Controle de 7 pavilhões com seus respectivos parques
- ✅ Registro diário de condições dos animais
- ✅ Monitoramento de sistemas de água e alimentação
- ✅ Controle de temperatura e limpeza
- ✅ Relatórios diários automatizados
- ✅ Armazenamento local (sem necessidade de internet)

## 🚀 Como Instalar e Executar

### Pré-requisitos
1. **Node.js** (versão 16 ou superior)
2. **Expo CLI** instalado globalmente
3. **Expo Go** instalado no seu celular Android

### Passo 1: Instalar o Node.js
- Acesse: https://nodejs.org/
- Baixe e instale a versão LTS

### Passo 2: Instalar o Expo CLI
```bash
npm install -g @expo/cli
```

### Passo 3: Criar o Projeto
1. Crie uma pasta para o projeto:
```bash
mkdir suinocare
cd suinocare
```

2. Inicialize o projeto Expo:
```bash
npx create-expo-app . --template blank
```

3. Copie todos os arquivos fornecidos para suas respectivas pastas:
   - `App.js` (raiz do projeto)
   - `package.json` (raiz do projeto)
   - `app.json` (raiz do projeto)
   - `babel.config.js` (raiz do projeto)
   - Crie a pasta `data/` e adicione:
     - `db.js`
     - `pavilhoes.js`
   - Crie a pasta `screens/` e adicione:
     - `HomeScreen.js`
     - `PavilionDetailScreen.js`
     - `CheckFormScreen.js`
     - `ReportsScreen.js`

### Passo 4: Instalar Dependências
```bash
npm install
```

### Passo 5: Executar o Aplicativo

1. **Inicie o servidor de desenvolvimento:**
```bash
npx expo start
```

2. **No seu celular Android:**
   - Baixe o app **Expo Go** na Google Play Store
   - Abra o Expo Go
   - Escaneie o QR Code que aparece no terminal/navegador
   - O app será carregado automaticamente no seu celular

## 📁 Estrutura do Projeto

```
suinocare/
├── App.js                    # Componente principal e navegação
├── package.json              # Dependências do projeto
├── app.json                 # Configurações do Expo
├── babel.config.js          # Configurações do Babel
├── data/
│   ├── db.js               # Funções do banco SQLite
│   └── pavilhoes.js        # Dados dos pavilhões
├── screens/
│   ├── HomeScreen.js       # Tela inicial (lista pavilhões)
│   ├── PavilionDetailScreen.js  # Detalhes do pavilhão
│   ├── CheckFormScreen.js  # Formulário de registro
│   └── ReportsScreen.js    # Relatórios diários
└── assets/                 # Imagens e ícones
```

## 🎯 Como Usar o Aplicativo

### 1. Tela Inicial
- Lista todos os 7 pavilhões
- Mostra status: **Pendente** ou **Concluído**
- Exibe progresso dos registros do dia

### 2. Detalhes do Pavilhão
- Lista todos os parques do pavilhão selecionado
- Mostra quais parques já foram registrados
- Toque em um parque para abrir o formulário

### 3. Formulário de Registro
Complete as informações para cada parque:
- **Animais mortos** (número)
- **Animais doentes** (número)  
- **Sistema de água funcionando?** (Sim/Não)
- **Sistema de alimentação OK?** (Sim/Não)
- **Temperatura registrada** (°C) - **obrigatório**
- **Fossas limpas?** (Sim/Não)
- **Presença de pragas?** (Sim/Não)
- **Observações** (texto livre)

### 4. Relatório Diário
- Resumo geral do dia
- Alertas de problemas detectados
- Detalhes por pavilhão e parque
- Histórico de todos os registros

## 💾 Armazenamento de Dados

- Todos os dados são salvos **localmente** no celular
- Utiliza banco SQLite (não precisa de internet)
- Os registros ficam salvos mesmo após fechar o app
- Backup automático no dispositivo

## 🔧 Personalização

### Modificar Pavilhões
Edite o arquivo `data/pavilhoes.js` para:
- Alterar número de pavilhões
- Modificar quantidade de parques por pavilhão
- Ajustar estimativa de animais por parque

### Campos do Formulário
Modifique `screens/CheckFormScreen.js` para:
- Adicionar novos campos
- Alterar validações
- Personalizar interface

## 📞 Suporte

Em caso de dúvidas:
1. Verifique se todas as dependências foram instaladas
2. Certifique-se de que o Expo Go está atualizado
3. Reinicie o servidor com `npx expo start --clear`

## 🔄 Atualizações Futuras

Funcionalidades planejadas:
- Backup na nuvem (opcional)
- Gráficos de tendências
- Alertas por notificação
- Exportação de relatórios em PDF
- Agenda de tarefas periódicas

---

## 👨‍💻 Autor

**Wellison Oliveira (mannowell)**

[![GitHub](https://img.shields.io/badge/GitHub-mannowell-181717?logo=github)](https://github.com/manowell)
[![Upwork](https://img.shields.io/badge/Upwork-Wellison%20Oliveira-6FDA44?logo=upwork)](https://www.upwork.com/freelancers/~01a3c7e5e6e0e0e0)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit-000000?logo=vercel)](https://mannowell.dev)

---

## 📄 Licença

Este projeto está sob a licença [MIT](./LICENSE).

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga os passos abaixo:

1. Faça um **fork** do projeto.
2. Crie uma **branch** para sua feature (`git checkout -b feature/minha-feature`).
3. Faça **commit** das suas alterações (`git commit -m 'Adiciona nova feature'`).
4. Faça **push** para a branch (`git push origin feature/minha-feature`).
5. Abra um **Pull Request**.

---

**SuinoCare v1.0** - Desenvolvido para facilitar o dia a dia na granja 🐷
