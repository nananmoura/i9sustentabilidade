import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, target) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="navbar" style={{ boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.3)' : 'none' }}>
      <div className="navbar-inner">
        <div className="logo" onClick={(e) => handleNavClick(e, '#inicio')}>
          I9<span>sustentabilidade</span>
        </div>

        <ul className="nav-links">
          {[
            ['Início', '#inicio'],
            ['Serviços', '#servicos'],
            ['Equipe', '#equipe'],
            ['Parceiros', '#parceiros'],
            ['Contato', '#contato'],
          ].map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={(e) => handleNavClick(e, href)}>{label}</a>
            </li>
          ))}
        </ul>

        <a href="#contato" className="nav-cta" onClick={(e) => handleNavClick(e, '#contato')}>
          Fale Conosco
        </a>

        <button
          className="nav-toggle"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      <div className={`nav-mobile-menu ${menuOpen ? 'open' : ''}`}>
        {[
          ['Início', '#inicio'],
          ['Serviços', '#servicos'],
          ['Equipe', '#equipe'],
          ['Parceiros', '#parceiros'],
          ['Contato', '#contato'],
        ].map(([label, href]) => (
          <a key={href} href={href} onClick={(e) => handleNavClick(e, href)}>
            {label}
          </a>
        ))}
      </div>
    </header>
  );
}
