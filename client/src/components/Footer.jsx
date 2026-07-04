import React from 'react';

export default function Footer() {
  const handleClick = (e, target) => {
    e.preventDefault();
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="logo" style={{ color: '#f2f4f1', marginBottom: '14px' }}>
              I9<span>sustentabilidade</span>
            </div>
            <p style={{ maxWidth: '36ch' }}>
              Consultoria ambiental especializada em conformidade, estudos técnicos e
              sustentabilidade. Recife, PE.
            </p>
          </div>

          <div>
            <h4>Navegação</h4>
            <ul>
              {[
                ['Início', '#inicio'],
                ['Serviços', '#servicos'],
                ['Equipe', '#equipe'],
                ['Contato', '#contato'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} onClick={(e) => handleClick(e, href)}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contato</h4>
            <ul>
              <li>
                <a href="mailto:contato@i9sustentabilidade.com.br">
                  contato@i9sustentabilidade.com.br
                </a>
              </li>
              <li>
                <a href="https://wa.me/5581989637508" target="_blank" rel="noreferrer">
                  +55 81 98963-7508
                </a>
              </li>
              <li>José Mariano Filho, 156, Pina — Recife, PE</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} I9 Sustentabilidade. Todos os direitos reservados.</span>
          <span>Consultoria Ambiental — Recife, PE, Brasil</span>
        </div>
      </div>
    </footer>
  );
}
