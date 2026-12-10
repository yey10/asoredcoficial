import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react';

const EXPLORA = [
  { href: '#quienes-somos', texto: 'Quiénes somos' },
  { href: '#portafolio', texto: 'Portafolio de servicios' },
  { href: '#labor-social', texto: 'Labor social' },
  { href: '#rutas', texto: 'Rutas y frecuencias' },
  { href: '#reporte-toneladas', texto: 'Impacto ambiental' },
];

const ATENCION = [
  { href: '#macrorrutas', texto: 'Macrorrutas por comuna' },
  { href: '#tarifas', texto: 'Tarifas' },
  { href: '#normatividad', texto: 'Normatividad' },
];

const ESTILOS = `@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Nunito:wght@400;500;600;700;800&display=swap');
.asr-ft { --v9: #0d3b22; --v8: #145a32; --v7: #1b7a3d; --lima: #8cc63f; --o5: #f58220; --o7: #c2560b; --o3: #ffb066; --o2: #ffd6a8; --papel: #fffaf1; position: relative; isolation: isolate; overflow: hidden; color: #fff; font-family: 'Nunito', system-ui, sans-serif; background: linear-gradient(180deg, #0d3b22 0%, #082a18 100%); padding-top: clamp(40px, 6vw, 76px); }
/* Onda superior, en el color del papel de la página */
.asr-ft::before { content: ''; position: absolute; z-index: 0; top: -1px; left: 0; right: 0; height: clamp(40px, 6vw, 84px); background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 80' preserveAspectRatio='none'%3E%3Cpath d='M0 80V46C120 14 240 0 360 14c160 18 240 62 420 60 200-2 280-58 460-62 80-2 140 8 200 24V80Z' fill='%23fffaf1'/%3E%3C/svg%3E") center / 100% 100% no-repeat; transform: scaleY(-1); pointer-events: none; }
.asr-ft::after { content: ''; position: absolute; z-index: -1; bottom: -140px; left: -120px; width: 460px; height: 460px; border-radius: 50%; background: radial-gradient(circle, rgba(140,198,63,.22) 0%, transparent 70%); pointer-events: none; }
.asr-ft-rail { position: relative; z-index: 1; max-width: 1240px; margin: 0 auto; padding: 0 24px; }
/* Llamado a la acción: tarjeta naranja */
.asr-ft-cta { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 24px 40px; padding: clamp(28px, 4vw, 48px) clamp(26px, 4.4vw, 56px); border-radius: 40px; background: linear-gradient(120deg, #f58220 0%, #ff9a45 100%); color: var(--v9); box-shadow: 0 34px 50px -30px rgba(0,0,0,.7); position: relative; overflow: hidden; }
.asr-ft-cta::before { content: ''; position: absolute; right: -60px; top: -80px; width: 260px; height: 260px; border-radius: 50%; background: rgba(255,255,255,.22); }
.asr-ft-cta p { position: relative; margin: 0; font-size: 1.05rem; line-height: 1.65; font-weight: 600; max-width: 38rem; }
.asr-ft-cta p b { display: block; margin-bottom: 6px; font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-size: clamp(1.7rem, 3.2vw, 2.5rem); font-weight: 800; line-height: 1.05; letter-spacing: -.025em; }
.asr-ft-btn { position: relative; display: inline-flex; align-items: center; gap: 14px; padding: 8px 8px 8px 28px; border-radius: 999px; background: var(--v9); color: #fff; font-weight: 800; font-size: 1.02rem; white-space: nowrap; transition: background-color .2s ease, transform .2s ease; }
.asr-ft-btn i { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 50%; background: var(--lima); color: var(--v9); transition: transform .25s ease; }
.asr-ft-btn:hover { background: #000; transform: translateY(-3px); }
.asr-ft-btn:hover i { transform: rotate(45deg); }
/* Cuadrícula principal */
.asr-ft-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.2fr); gap: 40px clamp(28px, 4vw, 56px); padding: clamp(44px, 6vw, 72px) 0 clamp(36px, 5vw, 56px); }
.asr-ft-brand { display: flex; align-items: center; gap: 14px; margin-bottom: 22px; }
.asr-ft-brand img { width: 56px; height: 56px; object-fit: contain; padding: 5px; background: #fff; border-radius: 50%; }
.asr-ft-brand strong { font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-size: 1.9rem; font-weight: 800; letter-spacing: -.02em; line-height: 1; }
.asr-ft-statement { margin: 0; font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-weight: 800; font-size: clamp(2.2rem, 3.8vw, 3.2rem); line-height: 1; letter-spacing: -.03em; color: #fff; max-width: 9em; }
.asr-ft-statement::after { content: ''; display: block; width: 90px; height: 8px; margin-top: 16px; border-radius: 999px; background: linear-gradient(90deg, var(--o5) 0 62%, var(--lima) 62% 100%); }
.asr-ft-col h3 { margin: 0 0 20px; font-family: 'Nunito', sans-serif; font-size: .82rem; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; color: var(--o3); }
.asr-ft-col ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 13px; }
.asr-ft-link { display: inline-flex; align-items: center; gap: 9px; color: rgba(255,255,255,.86); font-size: .98rem; font-weight: 600; transition: color .2s ease, transform .2s ease; }
.asr-ft-link::before { content: ''; width: 8px; height: 8px; border-radius: 50% 50% 50% 2px; background: var(--lima); flex-shrink: 0; transition: background-color .2s ease; }
.asr-ft-link:hover { color: #fff; transform: translateX(4px); }
.asr-ft-link:hover::before { background: var(--o5); }
.asr-ft-link:focus-visible, .asr-ft-btn:focus-visible, .asr-ft-up:focus-visible { outline: 3px solid var(--o5); outline-offset: 3px; border-radius: 8px; }
.asr-ft-mail { color: var(--o2); font-weight: 800; }
/* Dirección */
.asr-ft-ticket { margin: 0; padding: 18px 20px; font-style: normal; border-radius: 22px; background: rgba(255,255,255,.08); border: 2px solid rgba(255,255,255,.14); }
.asr-ft-ticket strong { display: flex; align-items: center; gap: 8px; font-size: 1.02rem; }
.asr-ft-ticket strong svg { color: var(--o5); flex-shrink: 0; }
.asr-ft-ticket span { display: block; margin: 6px 0 0 26px; font-size: .94rem; line-height: 1.5; color: rgba(255,255,255,.84); }
.asr-ft-nat { display: inline-block; margin-top: 16px; padding: 7px 14px; border-radius: 999px; background: var(--lima); color: var(--v9); font-weight: 800; font-size: .76rem; letter-spacing: .06em; text-transform: uppercase; }
/* Fila inferior */
.asr-ft-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px 24px; padding: 24px 0 34px; border-top: 1px solid rgba(255,255,255,.16); font-size: .86rem; line-height: 1.6; color: rgba(255,255,255,.7); }
.asr-ft-bottom span { max-width: 62rem; }
.asr-ft-up { display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 50%; background: var(--o5); color: var(--v9); transition: background-color .2s ease, transform .2s ease; flex-shrink: 0; }
.asr-ft-up:hover { background: #fff; transform: translateY(-4px); }
@media (max-width: 960px) {
  .asr-ft-cta { grid-template-columns: 1fr; border-radius: 32px; }
  .asr-ft-btn { justify-self: start; }
  .asr-ft-grid { grid-template-columns: 1fr 1fr; }
  .asr-ft-grid > div:first-child { grid-column: 1 / -1; }
}
@media (max-width: 560px) {
  .asr-ft-grid { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .asr-ft-link, .asr-ft-btn, .asr-ft-btn i, .asr-ft-up { transition: none; }
  .asr-ft-link:hover, .asr-ft-btn:hover, .asr-ft-btn:hover i, .asr-ft-up:hover { transform: none; }
}
`;

export function SiteFooter() {
  const anio = new Date().getFullYear();

  return (
    <footer className="asr-ft">
      <style>{ESTILOS}</style>
      <div className="asr-ft-rail">
        <div className="asr-ft-cta">
          <p>
            <b>¿Listo para recuperar juntos?</b>
            Cuéntanos tu ubicación y necesidades, y coordinamos la recolección y aprovechamiento contigo.
          </p>
          <a className="asr-ft-btn" href="#contacto">
            Escríbenos
            <i aria-hidden="true">
              <ArrowUpRight size={22} strokeWidth={2.6} />
            </i>
          </a>
        </div>

        <div className="asr-ft-grid">
          <div>
            <div className="asr-ft-brand">
              <img src="https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/logo.png" alt="Logo ASOREDC" width="56" height="56" />
              <strong>ASOREDC</strong>
            </div>
            <h2 className="asr-ft-statement">Reciclar es transformar.</h2>
          </div>

          <nav className="asr-ft-col" aria-label="Explora">
            <h3>Explora</h3>
            <ul>
              {EXPLORA.map((l) => (
                <li key={l.href}>
                  <a className="asr-ft-link" href={l.href}>
                    {l.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="asr-ft-col" aria-label="Atención">
            <h3>Atención</h3>
            <ul>
              {ATENCION.map((l) => (
                <li key={l.href}>
                  <a className="asr-ft-link" href={l.href}>
                    {l.texto}
                  </a>
                </li>
              ))}
              <li>
                <a className="asr-ft-link asr-ft-mail" href="#contacto">
                  Escríbenos <Mail size={15} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          <div className="asr-ft-col">
            <h3>Visítanos</h3>
            <address className="asr-ft-ticket">
              <strong>
                <MapPin size={18} aria-hidden="true" /> Montería, Córdoba
              </strong>
              <span>Calle 13 #9-100 Local 2, Montería – Córdoba</span>
            </address>
            <span className="asr-ft-nat">Alcance nacional</span>
          </div>
        </div>

        <div className="asr-ft-bottom">
          <span>
            © {anio} ASOREDC. Asociación de Empresas de Reciclaje, Aprovechamiento y Fortalecimiento Ambiental de Colombia. Todos los derechos reservados.
          </span>
          <a className="asr-ft-up" href="#inicio" aria-label="Volver arriba">
            <ArrowUp size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}