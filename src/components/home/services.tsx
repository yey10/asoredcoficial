import { useState } from 'react';
import { ArrowUpRight, ClipboardCheck, Recycle, UsersRound, Sparkles, type LucideIcon } from 'lucide-react';

interface Servicio {
  num: string;
  icon: LucideIcon;
  title: string;
  text: string;
  color: string;
  color2: string;
  soft: string;
}

const services: Servicio[] = [
  {
    num: '01',
    icon: Recycle,
    title: 'Recolección de aprovechables',
    text: 'Articulamos la recuperación de materiales reciclables para darles una nueva vida dentro de la economía circular.',
    color: '#1b7a3d',
    color2: '#2f9e55',
    soft: '#e3f2cf',
  },
  {
    num: '02',
    icon: ClipboardCheck,
    title: 'Gestión y acompañamiento',
    text: 'Orientamos a organizaciones, comercios y comunidades en la separación en la fuente y la gestión responsable de residuos.',
    color: '#e8650f',
    color2: '#f58220',
    soft: '#ffe9d1',
  },
  {
    num: '03',
    icon: UsersRound,
    title: 'Educación ambiental',
    text: 'Compartimos conocimientos y promovemos hábitos sostenibles que hacen posible un cambio real en el territorio.',
    color: '#5f8f1f',
    color2: '#8cc63f',
    soft: '#eef7d9',
  },
];

const FUENTE_TITULOS = "'Bricolage Grotesque', 'Nunito', system-ui, sans-serif";

export function Services() {
  const [activo, setActivo] = useState<string | null>(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Nunito:wght@400;500;600;700;800&display=swap');
        /* --- ESTILOS DE LA SECCIÓN SERVICIOS --- */
        .services-section {
          position: relative;
          overflow: hidden;
          padding: clamp(72px, 9vw, 120px) 0;
          background: #fffaf1;
          font-family: 'Nunito', system-ui, sans-serif;
        }
        .services-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
          position: relative;
          z-index: 1;
        }
        /* Manchas de color de fondo */
        .services-blob-1 {
          position: absolute;
          top: -120px;
          left: -140px;
          width: 440px;
          height: 440px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(245, 130, 32, 0.16) 0%, transparent 70%);
          pointer-events: none;
        }
        .services-blob-2 {
          position: absolute;
          bottom: -160px;
          right: -120px;
          width: 480px;
          height: 480px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(140, 198, 63, 0.24) 0%, transparent 70%);
          pointer-events: none;
        }
        /* Encabezado a dos columnas */
        .services-header {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
          gap: 24px clamp(32px, 6vw, 88px);
          align-items: end;
          margin: 0 0 clamp(40px, 5vw, 64px);
        }
        .services-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 14px;
          border-radius: 999px;
          background: #ffe9d1;
          color: #c2560b;
          font-weight: 800;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
        }
        .services-title {
          margin: 18px 0 0;
          font-family: ${FUENTE_TITULOS};
          font-size: clamp(2.5rem, 5.4vw, 4.4rem);
          line-height: 1;
          letter-spacing: -0.035em;
          font-weight: 800;
          color: #0d3b22;
        }
        .services-title span {
          color: #1b7a3d;
          background: linear-gradient(transparent 70%, rgba(245, 130, 32, 0.35) 70%);
        }
        .services-description {
          margin: 0;
          font-size: 1.1rem;
          line-height: 1.75;
          color: #4a5a4c;
        }
        /* Tarjetas en tres columnas */
        .services-list {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          align-items: stretch;
        }
        .service-row {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 18px;
          padding: 30px 28px 28px;
          background: #ffffff;
          border-radius: 32px;
          border: 2px solid #f1e4cc;
          overflow: hidden;
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease;
        }
        /* Pestaña de color en la parte superior */
        .service-row::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 10px;
          background: var(--c);
          transition: height 0.3s ease;
        }
        .service-row[data-on='true']::before { height: 16px; }
        .service-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 6px;
        }
        .service-num {
          font-family: ${FUENTE_TITULOS};
          font-size: 4.2rem;
          font-weight: 800;
          line-height: 0.9;
          letter-spacing: -0.04em;
          transition: color 0.3s ease;
        }
        .service-icon-box {
          width: 68px;
          height: 68px;
          border-radius: 50% 50% 50% 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        .service-content {
          flex: 1;
        }
        .service-item-title {
          margin: 0 0 10px;
          font-family: ${FUENTE_TITULOS};
          font-size: 1.6rem;
          line-height: 1.12;
          letter-spacing: -0.02em;
          font-weight: 800;
          color: #0d3b22;
        }
        .service-item-text {
          margin: 0;
          font-size: 1rem;
          line-height: 1.7;
          color: #4a5a4c;
        }
        .service-arrow {
          align-self: flex-start;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        @media (max-width: 960px) {
          .services-header { grid-template-columns: 1fr; }
          .services-list { grid-template-columns: 1fr; max-width: 560px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .service-row, .service-row::before, .service-icon-box, .service-arrow, .service-num { transition: none; }
        }
      `}</style>
      <section className="services-section" id="servicios">
        <span className="services-blob-1" aria-hidden="true" />
        <span className="services-blob-2" aria-hidden="true" />
        <div className="services-container">
          <div className="services-header">
            <div>
              <span className="services-badge">
                <Sparkles size={14} aria-hidden="true" /> 02 / LO QUE HACEMOS
              </span>
              <h2 className="services-title">
                Soluciones que<br />
                <span>cierran el ciclo.</span>
              </h2>
            </div>
            <p className="services-description">
              Trabajamos en cada eslabón de la cadena de aprovechamiento, desde la separación en la fuente hasta la transformación social.
            </p>
          </div>

          <div className="services-list">
            {services.map(({ num, icon: Icon, title, text, color, color2, soft }) => {
              const on = activo === num;
              return (
                <article
                  className="service-row"
                  key={num}
                  data-on={on}
                  onMouseEnter={() => setActivo(num)}
                  onMouseLeave={() => setActivo(null)}
                  style={{
                    ['--c' as string]: color,
                    borderColor: on ? color : '#f1e4cc',
                    boxShadow: on ? `0 30px 44px -22px ${color}99` : '0 10px 24px -18px rgba(13,59,34,0.35)',
                    transform: on ? 'translateY(-8px)' : 'none',
                  }}
                >
                  <div className="service-top">
                    <span
                      className="service-num"
                      style={{
                        color: on ? color : 'transparent',
                        WebkitTextStroke: `2px ${color}`,
                      }}
                    >
                      {num}
                    </span>
                    <div
                      className="service-icon-box"
                      style={{
                        background: on ? `linear-gradient(135deg, ${color}, ${color2})` : soft,
                        transform: on ? 'rotate(-8deg) scale(1.06)' : 'none',
                      }}
                    >
                      <Icon size={30} strokeWidth={2} color={on ? '#ffffff' : color} aria-hidden="true" />
                    </div>
                  </div>
                  <div className="service-content">
                    <h3 className="service-item-title">{title}</h3>
                    <p className="service-item-text">{text}</p>
                  </div>
                  <div
                    className="service-arrow"
                    aria-hidden="true"
                    style={{
                      background: on ? color : soft,
                      transform: on ? 'rotate(45deg)' : 'none',
                    }}
                  >
                    <ArrowUpRight size={24} strokeWidth={2.4} color={on ? '#ffffff' : color} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}