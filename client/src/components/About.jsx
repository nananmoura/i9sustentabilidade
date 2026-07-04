import React from 'react';

export default function About() {
  return (
    <section id="quem-somos">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Desde 2014</div>
          <h2>Quem somos</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              A I9 Sustentabilidade é a interface estratégica entre meio ambiente,
              tecnologia e negócios. Traduzimos exigências regulatórias complexas em
              planos de ação claros, para que empreendimentos avancem sem parar por
              questões ambientais.
            </p>
            <p>
              Nossa equipe multidisciplinar acompanha cada etapa — do diagnóstico
              inicial ao pós-projeto — com rastreabilidade técnica e comunicação direta
              com os órgãos competentes.
            </p>
            <div className="about-location">📍 Recife · PE — Excelência Ambiental</div>
          </div>

          <div className="about-stats">
            <div>
              <b>10+</b>
              <span>Anos de experiência</span>
            </div>
            <div>
              <b>200+</b>
              <span>Projetos realizados</span>
            </div>
            <div>
              <b>50+</b>
              <span>Clientes atendidos</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
