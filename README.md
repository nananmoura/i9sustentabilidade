# 🌿 I9 Sustentabilidade — Projeto React

Landing page da I9 Sustentabilidade convertida para **React + Node.js**.

---

## 📁 Estrutura

```
i9sustentabilidade/
├── client/    ← Frontend em React (Vite)
└── server/    ← Backend em Node.js + Express
```

---

## 🚀 Como Rodar

> **Você precisa ter o [Node.js](https://nodejs.org) instalado.**

### Passo 1 — Instalar dependências (só na primeira vez)

Abra **dois terminais** (ou PowerShell) na pasta do projeto.

**Terminal 1 — Frontend:**
```bash
cd client
npm install
```

**Terminal 2 — Backend:**
```bash
cd server
npm install
```

---

### Passo 2 — Rodar o projeto

**Terminal 1 — Iniciar o frontend:**
```bash
cd client
npm run dev
```
Acesse no navegador: **http://localhost:5173**

**Terminal 2 — Iniciar o backend:**
```bash
cd server
node index.js
```
API disponível em: **http://localhost:3001**

---

## 🔗 URLs

| Serviço | URL |
|---------|-----|
| Site (frontend) | http://localhost:5173 |
| API (backend) | http://localhost:3001 |
| Health check | http://localhost:3001/api/health |

---

## 📱 Responsividade

O site é totalmente responsivo com breakpoints para:
- **Desktop** → ≥ 1000px
- **Tablet** → ≤ 860px
- **Mobile** → ≤ 640px
- **Mobile pequeno** → ≤ 480px

---

## 🛠 Tecnologias

- **Frontend**: React 18 + Vite 8
- **Backend**: Node.js + Express 4
- **CSS**: Vanilla CSS com variáveis customizadas
- **Fontes**: Fraunces + IBM Plex Sans + IBM Plex Mono (Google Fonts)
