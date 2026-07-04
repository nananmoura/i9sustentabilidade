import React from 'react';

const services = [
  {
    num: '01',
    title: 'Licenciamento Ambiental',
    desc: 'Condução completa junto aos órgãos competentes, com conformidade legal e agilidade nos processos.',
  },
  {
    num: '02',
    title: 'Gestão Ambiental',
    desc: 'Estratégia e conformidade contínua com normas vigentes, reduzindo riscos operacionais.',
  },
  {
    num: '03',
    title: 'Gestão de Resíduos',
    desc: 'PGRS e adequação à Política Nacional de Resíduos Sólidos, com soluções práticas de destinação.',
  },
  {
    num: '04',
    title: 'Fauna e Flora',
    desc: 'Diagnóstico, monitoramento e preservação da biodiversidade local em áreas de interesse.',
  },
  {
    num: '05',
    title: 'Análises Gerais',
    desc: 'Análises físico-químicas e microbiológicas de água, solo e ar para caracterização ambiental.',
  },
  {
    num: '06',
    title: 'Estudos Ambientais',
    desc: 'Elaboração de EIA, RIMA, RCA e PBA exigidos nos processos de licenciamento.',
  },
  {
    num: '07',
    title: 'Estudos Aquáticos',
    desc: 'Monitoramento de recursos hídricos, ecossistemas aquáticos e zonas costeiras.',
  },
  {
    num: '08',
    title: 'Outros Serviços',
    desc: 'Treinamentos, auditorias e consultoria jurídico-ambiental sob medida.',
  },
];

export default function Services() {
  const handleContactClick = (e) => {
    e.preventDefault();
    document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="servicos" style={{ background: 'var(--paper-card)' }}>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">O que oferecemos</div>
          <h2>Nossos serviços</h2>
          <p>Consultoria ambiental completa, da viabilidade técnica à conformidade legal.</p>
        </div>

        <div className="services-grid">
          {services.map((s) => (
            <div className="service-card" key={s.num}>
              <span className="service-num">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a href="#contato" onClick={handleContactClick}>
                Ver mais →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
