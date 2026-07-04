import React from 'react';

const packages = [
  {
    id: 'basico',
    title: 'Básico',
    desc: 'Diagnóstico ambiental inicial, análise de viabilidade e mapeamento de riscos. Ideal para projetos em planejamento.',
    featured: false,
    tag: null,
  },
  {
    id: 'intermediario',
    title: 'Intermediário',
    desc: 'Execução completa de estudos, acompanhamento junto aos órgãos e gestão de condicionantes durante a implantação.',
    featured: true,
    tag: 'MAIS COMPLETO',
  },
  {
    id: 'premium',
    title: 'Premium',
    desc: 'Gestão ambiental integral, licenciamento completo, monitoramento contínuo e relatórios ESG.',
    featured: false,
    tag: null,
  },
  {
    id: 'sob-demanda',
    title: 'Sob demanda',
    desc: 'Escopo personalizado e atendimento dedicado para projetos de alta complexidade.',
    featured: false,
    tag: 'CUSTOMIZADO',
  },
];

export default function Packages() {
  return (
    <section className="on-dark">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Como contratar</div>
          <h2>Produtos e pacotes</h2>
          <p>Escolha o nível de atuação que melhor se alinha ao seu projeto.</p>
        </div>

        <div className="packages-grid">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`package-card${pkg.featured ? ' featured' : ''}`}
            >
              {pkg.tag && <span className="package-tag">{pkg.tag}</span>}
              <h3>{pkg.title}</h3>
              <p>{pkg.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
