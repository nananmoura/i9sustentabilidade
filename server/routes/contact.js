const express = require('express');
const router = express.Router();

// POST /api/contact
router.post('/', (req, res) => {
  const { name, email, phone, message, service } = req.body;

  // Validação básica
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Por favor, preencha os campos obrigatórios: nome, e-mail e mensagem.',
    });
  }

  // Simula processamento (aqui você pode integrar email/CRM futuramente)
  console.log('\n📨 Novo contato recebido:');
  console.log('─'.repeat(40));
  console.log(`👤 Nome:     ${name}`);
  console.log(`📧 E-mail:   ${email}`);
  console.log(`📱 Telefone: ${phone || 'não informado'}`);
  console.log(`🔧 Serviço:  ${service || 'não especificado'}`);
  console.log(`💬 Mensagem: ${message}`);
  console.log('─'.repeat(40));

  // Resposta de sucesso
  return res.status(200).json({
    success: true,
    message: 'Mensagem recebida com sucesso! Entraremos em contato em breve.',
  });
});

module.exports = router;
