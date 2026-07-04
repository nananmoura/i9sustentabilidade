import React from 'react';

const members = [
  {
    id: 'rafael',
    name: 'Rafael Bispo',
    role: 'CEO / RT Meio Ambiente',
    bio: 'Biólogo e Gestor Ambiental, especialista em Oceanografia, com MBA em Gestão de Energias Renováveis.',
    imgSrc: 'https://i9sustentabilidade.com.br/team/rafael.jpeg',
  },
  {
    id: 'samuel',
    name: 'Samuel Katz',
    role: 'COO / CFO',
    bio: 'Pós-graduado em Georreferenciamento, Geoprocessamento e Sensoriamento Remoto.',
    imgSrc: 'https://i9sustentabilidade.com.br/team/samuel.svg',
  },
  {
    id: 'gilvan',
    name: 'Gilvan Duarte',
    role: 'CTO / CSO',
    bio: 'Biólogo, pós-graduado em Georreferenciamento, Geoprocessamento e Sensoriamento Remoto.',
    imgSrc: 'https://i9sustentabilidade.com.br/team/gilvan.jpeg',
  },
];

function TeamMemberPlaceholder({ name }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('');

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--charcoal)',
        color: 'var(--teal-light)',
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: '3rem',
        fontWeight: 700,
      }}
    >
      {initials}
    </div>
  );
}

function TeamCard({ member }) {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div className="team-card">
      <div className="team-photo">
        {imgError ? (
          <TeamMemberPlaceholder name={member.name} />
        ) : (
          <img
            src={member.imgSrc}
            alt={member.name}
            onError={() => setImgError(true)}
          />
        )}
      </div>
      <div className="team-info">
        <h3>{member.name}</h3>
        <span className="team-role">{member.role}</span>
        <p>{member.bio}</p>
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <section id="equipe" className="on-dark">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Profissionais especializados</div>
          <h2>Nossa equipe</h2>
        </div>

        <div className="team-grid">
          {members.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
