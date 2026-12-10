import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Menu, X } from 'lucide-react';

// "Servicios" apuntaba a #servicios, que no existe: el portafolio vive en #portafolio.
const links: [string, string][] = [
  ['Inicio', '#inicio'],
  ['Quiénes somos', '#quienes-somos'],
  ['Servicios', '#portafolio'],
  ['Rutas y frecuencias', '#rutas'],
  ['Impacto social', '#impacto'],
  ['Tarifas', '#tarifas'],
  ['Contacto', '#contacto'],
];

const ESTILOS = `@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Nunito:wght@400;500;600;700;800&display=swap');
.asr-hd { --v9: #0d3b22; --v7: #1b7a3d; --lima: #8cc63f; --o5: #f58220; --o7: #c2560b; --o1: #ffe9d1; --o2: #ffd6a8; --ink: #11321f; --ink-3: #6b7a6c; position: sticky; top: 0; z-index: 50; background: #fff; box-shadow: 0 8px 26px -16px rgba(13,59,34,.55); font-family: 'Nunito', system-ui, sans-serif; }
/* Franja de color de marca (verde · lima · naranja) */
.asr-hd::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 4px; background: linear-gradient(90deg, var(--v7) 0 40%, var(--lima) 40% 70%, var(--o5) 70% 100%); }
/* Franja superior naranja */
.asr-hd-strip { background: var(--o5); color: var(--v9); font-size: .82rem; font-weight: 700; max-height: 44px; overflow: hidden; transition: max-height .3s ease; }
.asr-hd[data-scrolled="true"] .asr-hd-strip { max-height: 0; }
.asr-hd-strip-in { max-width: 1240px; margin: 0 auto; padding: 8px 24px; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.asr-hd-strip span { display: inline-flex; align-items: center; gap: 8px; }
.asr-hd-strip svg { flex-shrink: 0; }
.asr-hd-strip b { padding: 3px 12px; border-radius: 999px; background: var(--v9); color: var(--o2); font-weight: 800; font-size: .74rem; letter-spacing: .06em; text-transform: uppercase; }
/* Barra principal */
.asr-hd-bar { max-width: 1240px; margin: 0 auto; padding: 12px 24px 16px; display: flex; align-items: center; gap: 24px; transition: padding .25s ease; }
.asr-hd[data-scrolled="true"] .asr-hd-bar { padding-top: 8px; padding-bottom: 12px; }
.asr-hd-brand { display: flex; align-items: center; gap: 12px; color: var(--ink); min-width: 0; flex-shrink: 0; }
.asr-hd-brand img { width: 54px; height: 54px; object-fit: contain; flex-shrink: 0; transition: transform .3s ease; }
.asr-hd-brand:hover img { transform: rotate(-8deg) scale(1.05); }
.asr-hd-name { display: flex; flex-direction: column; line-height: 1.05; min-width: 0; }
.asr-hd-name strong { font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-size: 1.7rem; font-weight: 800; letter-spacing: -.02em; color: var(--v7); }
.asr-hd-name small { display: none; font-size: .64rem; font-weight: 600; color: var(--ink-3); max-width: 230px; margin-top: 3px; line-height: 1.3; }
.asr-hd-nav { display: none; align-items: center; justify-content: center; gap: 2px; margin: 0 auto; }
.asr-hd-nav a { padding: 10px 13px; border-radius: 999px; font-size: .93rem; font-weight: 700; color: var(--ink); white-space: nowrap; transition: color .2s ease, background-color .2s ease; }
.asr-hd-nav a:hover { background: var(--o1); color: var(--o7); }
.asr-hd-cta { display: none; align-items: center; gap: 10px; padding: 6px 6px 6px 22px; border-radius: 999px; background: var(--v7); color: #fff; font-weight: 800; font-size: .95rem; white-space: nowrap; transition: background-color .2s ease, transform .2s ease; flex-shrink: 0; }
.asr-hd-cta i { display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 50%; background: var(--o5); color: var(--v9); transition: transform .25s ease; }
.asr-hd-cta:hover { background: var(--v9); transform: translateY(-2px); }
.asr-hd-cta:hover i { transform: rotate(45deg); }
.asr-hd-toggle { margin-left: auto; display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 16px; border: 0; background: var(--o5); color: var(--v9); cursor: pointer; transition: background-color .2s ease; }
.asr-hd-toggle:hover { background: var(--o2); }
/* Menú móvil: panel lateral */
.asr-hd-overlay { position: fixed; inset: 0; z-index: 60; background: rgba(13,59,34,.55); backdrop-filter: blur(3px); animation: asrHdFade .2s ease both; }
.asr-hd-mobile { position: fixed; top: 0; right: 0; bottom: 0; z-index: 70; width: min(86vw, 380px); display: flex; flex-direction: column; gap: 6px; padding: 20px 20px 28px; background: var(--v9); color: #fff; overflow-y: auto; box-shadow: -24px 0 50px -20px rgba(0,0,0,.6); animation: asrHdSlide .3s cubic-bezier(.16,1,.3,1) both; }
.asr-hd-mobile-top { display: flex; justify-content: flex-end; margin-bottom: 8px; }
.asr-hd-close { display: inline-flex; align-items: center; justify-content: center; width: 46px; height: 46px; border-radius: 50%; border: 2px solid rgba(255,255,255,.35); background: transparent; color: #fff; cursor: pointer; transition: background-color .2s ease, color .2s ease; }
.asr-hd-close:hover { background: var(--o5); border-color: var(--o5); color: var(--v9); }
.asr-hd-mobile a { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 16px 6px; border-bottom: 1px solid rgba(255,255,255,.14); color: #fff; font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-size: 1.35rem; font-weight: 700; transition: color .2s ease, padding-left .2s ease; }
.asr-hd-mobile a svg { color: var(--o5); }
.asr-hd-mobile a:hover { color: var(--o2); padding-left: 12px; }
.asr-hd-mobile a.asr-hd-mobile-cta { margin-top: 18px; padding: 16px 22px; border: 0; border-radius: 999px; background: var(--o5); color: var(--v9); font-family: 'Nunito', sans-serif; font-size: 1.05rem; font-weight: 800; }
.asr-hd-mobile a.asr-hd-mobile-cta svg { color: var(--v9); }
.asr-hd-mobile a.asr-hd-mobile-cta:hover { background: var(--o2); padding-left: 22px; color: var(--v9); }
@keyframes asrHdFade { from { opacity: 0; } to { opacity: 1; } }
@keyframes asrHdSlide { from { transform: translateX(100%); } to { transform: none; } }
.asr-hd a:focus-visible, .asr-hd button:focus-visible { outline: 3px solid var(--o5); outline-offset: 2px; }
.asr-hd-mobile a:focus-visible, .asr-hd-close:focus-visible { outline-color: var(--o2); }
@media (min-width: 1100px) {
  .asr-hd-nav { display: flex; }
  .asr-hd-cta { display: inline-flex; }
  .asr-hd-toggle { display: none; }
  .asr-hd-name small { display: block; }
}
@media (min-width: 1100px) and (max-width: 1259px) {
  .asr-hd-name small { display: none; }
}
@media (max-width: 640px) {
  .asr-hd-strip-in { justify-content: center; }
  .asr-hd-strip-nat { display: none !important; }
  .asr-hd-bar { padding-left: 16px; padding-right: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .asr-hd-strip, .asr-hd-bar, .asr-hd-nav a, .asr-hd-cta, .asr-hd-cta i, .asr-hd-brand img, .asr-hd-mobile a { transition: none; }
  .asr-hd-overlay, .asr-hd-mobile { animation: none; }
  .asr-hd-cta:hover, .asr-hd-cta:hover i, .asr-hd-brand:hover img { transform: none; }
}
`;

export function SiteHeader(){ 
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="asr-hd" data-scrolled={scrolled}>
      <style>{ESTILOS}</style>
      <div className="asr-hd-strip">
        <div className="asr-hd-strip-in">
          <span>
            <MapPin size={15} aria-hidden="true" /> Calle 13 #9-100 Local 2, Montería – Córdoba
          </span>
          <span className="asr-hd-strip-nat">
            <b>Alcance nacional</b>
          </span>
        </div>
      </div>
      <div className="asr-hd-bar">
        <a href="#inicio" className="asr-hd-brand" aria-label="ASOREDC, ir al inicio" onClick={() => setOpen(false)}>
          <img
            src="https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/logo.png"
            alt="Logotipo de la Asociación de Empresas de Reciclaje, Aprovechamiento y Fortalecimiento Ambiental de Colombia"
            width="54"
            height="54"
          />
          <span className="asr-hd-name">
            <strong>ASOREDC</strong>
            <small>
              Asociación de Empresas de Reciclaje, Aprovechamiento y Fortalecimiento Ambiental de Colombia
            </small>
          </span>
        </a>
        <nav className="asr-hd-nav" aria-label="Navegación principal">
          {links.slice(0, -1).map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className="asr-hd-cta" href="#contacto">
          Hablemos
          <i aria-hidden="true">
            <ArrowUpRight size={18} strokeWidth={2.6} />
          </i>
        </a>
        <button
          className="asr-hd-toggle"
          type="button"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <>
          <div className="asr-hd-overlay" onClick={() => setOpen(false)} aria-hidden="true" />
          <nav className="asr-hd-mobile" aria-label="Navegación móvil">
            <div className="asr-hd-mobile-top">
              <button className="asr-hd-close" type="button" aria-label="Cerrar menú" onClick={() => setOpen(false)}>
                <X size={22} />
              </button>
            </div>
            {links.slice(0, -1).map(([label, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
                <ArrowUpRight size={20} aria-hidden="true" />
              </a>
            ))}
            <a className="asr-hd-mobile-cta" href="#contacto" onClick={() => setOpen(false)}>
              Hablemos
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </nav>
        </>
      )}
    </header>
  );
}