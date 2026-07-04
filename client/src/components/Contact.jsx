import React, { useState } from 'react';

const API_URL = 'http://localhost:3001/api/contact';

const SERVICES = [
  'Licenciamento Ambiental',
  'Gestão Ambiental',
  'Gestão de Resíduos',
  'Fauna e Flora',
  'Análises Gerais',
  'Estudos Ambientais',
  'Estudos Aquáticos',
  'Outros / Geral',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'
  const [statusMsg, setStatusMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setStatusMsg('');

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setStatusMsg(data.message);
        setForm(INITIAL_FORM);
      } else {
        setStatus('error');
        setStatusMsg(data.error || 'Erro ao enviar. Tente novamente.');
      }
    } catch {
      setStatus('error');
      setStatusMsg('Não foi possível conectar ao servidor. Tente pelo WhatsApp.');
    }
  };

  return (
    <section id="contato" className="on-dark">
      <div className="wrap contact-grid">
        {/* Left: info + form */}
        <div>
          <div className="eyebrow">Vamos conversar</div>
          <h2 style={{ margin: '16px 0 10px', fontSize: 'clamp(1.8rem, 3vw, 2.3rem)' }}>
            Entre em contato
          </h2>
          <p style={{ color: 'var(--muted-on-ink)', maxWidth: '44ch' }}>
            Vamos discutir como podemos ajudar a trazer vida às suas ideias e projetos.
          </p>

          <ul className="contact-list">
            <li>
              <span className="label">E-MAIL</span>
              <a href="mailto:contato@i9sustentabilidade.com.br">
                contato@i9sustentabilidade.com.br
              </a>
            </li>
            <li>
              <span className="label">WHATSAPP</span>
              <a href="https://wa.me/5581989637508" target="_blank" rel="noreferrer">
                +55 81 98963-7508
              </a>
            </li>
            <li>
              <span className="label">ENDEREÇO</span>
              <a
                href="https://maps.google.com/?q=Rua+José+Mariano+Filho+156+Pina+Recife+PE"
                target="_blank"
                rel="noreferrer"
              >
                José Mariano Filho, 156 — Pina, Recife/PE
              </a>
            </li>
          </ul>

          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Nome *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Seu nome completo"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">E-mail *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-phone">Telefone / WhatsApp</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="(81) 99999-0000"
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-service">Serviço de interesse</label>
                <select
                  id="contact-service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                >
                  <option value="">Selecione...</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Mensagem *</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Descreva seu projeto ou dúvida..."
                required
              />
            </div>

            {status && status !== 'loading' && (
              <div className={`form-status ${status}`}>{statusMsg}</div>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={status === 'loading'}
              style={{ alignSelf: 'flex-start' }}
            >
              {status === 'loading' ? 'Enviando...' : 'Enviar mensagem'}
            </button>
          </form>
        </div>

        {/* Right: map */}
        <div className="map-box">
          <iframe
            src="https://maps.google.com/maps?q=Rua+José+Mariano+Filho,156,Pina,Recife,PE,Brasil&output=embed&z=15&hl=pt-BR"
            loading="lazy"
            title="Mapa da localização I9 Sustentabilidade"
          />
        </div>
      </div>
    </section>
  );
}
