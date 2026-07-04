import React from 'react';

const testimonials = [
  {
    id: 'ajam',
    quote:
      'Conduziram todo o licenciamento do nosso empreendimento com extrema competência e comunicação clara em cada etapa.',
    initials: 'AE',
    name: 'Ajam Empreendimentos',
    label: 'Cliente I9',
  },
  {
    id: 'vipair',
    quote:
      'Parceria excelente — nos ajudaram a alcançar metas de sustentabilidade com soluções personalizadas e tecnicamente sólidas.',
    initials: 'VA',
    name: 'Vip Air Eco Solutions',
    label: 'Cliente I9',
  },
  {
    id: 'profarma',
    quote:
      'Elaboraram o nosso PGRS dentro do prazo, com toda a documentação necessária para conformidade ambiental.',
    initials: 'PF',
    name: 'Profarma',
    label: 'Cliente I9',
  },
  {
    id: 'due',
    quote:
      'Profundo conhecimento técnico nos estudos ambientais e aquáticos, com diagnóstico preciso para o projeto.',
    initials: 'DU',
    name: 'DUE',
    label: 'Cliente I9',
  },
  {
    id: 'portoneto',
    quote:
      'Resolveram uma questão complexa de licenciamento em tempo recorde, com dedicação e expertise.',
    initials: 'PN',
    name: 'Porto Neto',
    label: 'Cliente I9',
  },
  {
    id: 'ing',
    quote:
      'Estudos de fauna e flora com rigor científico impressionante — o relatório superou as expectativas.',
    initials: 'IV',
    name: 'ING Vinhos Finos',
    label: 'Cliente I9',
  },
];

export default function Testimonials() {
  return (
    <section id="parceiros" style={{ background: 'var(--paper-card)' }}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Quem confia na I9</div>
          <h2>Nossos parceiros e clientes</h2>
        </div>

        <div className="testi-grid">
          {testimonials.map((t) => (
            <div className="testi-card" key={t.id}>
              <p className="quote">{t.quote}</p>
              <div className="testi-who">
                <div className="testi-avatar">{t.initials}</div>
                <div>
                  <b>{t.name}</b>
                  <span>{t.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
