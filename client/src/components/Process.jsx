import React from 'react';

const steps = [
  { num: '01', label: 'Comercial', active: true },
  { num: '02', label: 'Transferência', active: false },
  { num: '03', label: 'Planejamento', active: false },
  { num: '04', label: 'Execução', active: false },
  { num: '05', label: 'Qualidade', active: false },
  { num: '06', label: 'Entrega + pós-projeto', active: true },
];

export default function Process() {
  return (
    <section>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Metodologia</div>
          <h2>Fluxo operacional</h2>
          <p>Do primeiro contato ao pós-projeto, cada etapa é documentada e validada.</p>
        </div>

        <div className="process-line">
          {steps.map((step) => (
            <div
              key={step.num}
              className={`process-step${step.active ? ' active' : ''}`}
            >
              <div className="process-dot" />
              <span className="num">{step.num}</span>
              <h4>{step.label}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
