const express = require('express');
const cors = require('cors');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:4173'],
  methods: ['GET', 'POST'],
}));
app.use(express.json());

// Rotas
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'I9 Sustentabilidade API rodando!' });
});

app.use('/api/contact', contactRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n🌿 I9 Sustentabilidade API`);
  console.log(`📡 Servidor rodando em http://localhost:${PORT}`);
  console.log(`✅ Health check: http://localhost:${PORT}/api/health\n`);
});
