import React from 'react';
import heroImg from '../assets/hero-nature.jpg';

export default function Hero() {
  const handleClick = (e, target) => {
    e.preventDefault();
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="inicio">
      {/* Animated contour lines */}
      <svg
        className="contour-svg"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="contour-line contour-animated"
          d="M-50,600 C200,520 350,650 600,560 C850,470 950,600 1250,520"
          stroke="#22a596"
          opacity="0.35"
        />
        <path
          className="contour-line contour-animated"
          d="M-50,660 C220,600 380,700 620,630 C860,560 970,660 1250,590"
          stroke="#22a596"
          opacity="0.22"
        />
        <path
          className="contour-line"
          d="M-50,720 C240,680 400,750 640,700 C880,650 990,720 1250,660"
          stroke="#ef7d1a"
          opacity="0.18"
        />
      </svg>

      <div className="wrap hero-grid">
        {/* Left column */}
        <div>
          <div className="eyebrow">Consultoria Ambiental · Recife, PE</div>
          <h1>
            Segurança técnica e <em>jurídica</em> para viabilizar projetos com o meio ambiente
          </h1>
          <p className="lede">
            Atuamos como parceiros estratégicos de grandes empreendimentos desde 2014,
            conduzindo licenciamento, estudos técnicos e gestão ambiental com agilidade e
            conformidade.
          </p>

          <div className="hero-ctas">
            <a
              href="#contato"
              className="btn-primary"
              onClick={(e) => handleClick(e, '#contato')}
            >
              Comece agora
            </a>
            <a
              href="#servicos"
              className="btn-ghost"
              onClick={(e) => handleClick(e, '#servicos')}
            >
              Conheça os serviços
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <b>10+</b>
              <span>anos de atuação</span>
            </div>
            <div>
              <b>200+</b>
              <span>projetos entregues</span>
            </div>
            <div>
              <b>50+</b>
              <span>clientes atendidos</span>
            </div>
          </div>
        </div>

        {/* Right column — image panel */}
        <div className="hero-panel">
          <img
            src={heroImg}
            alt="Estudo de campo em área de preservação ambiental"
          />
          <div className="hero-tag">
            <span>RECIFE · PE</span>
            <span>EST. 2014</span>
          </div>
        </div>
      </div>
    </section>
  );
}
