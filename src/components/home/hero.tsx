import type { SyntheticEvent } from 'react';
import { ArrowDownRight, ArrowUpRight, MapPin, Recycle, Route } from 'lucide-react';

const BASE_IMG = 'https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL';

const STATS = [
  { id: 'rutas', Icono: Route, valor: '5', texto: 'Macrorrutas en Montería' },
  { id: 'barrios', Icono: MapPin, valor: '73', texto: 'Barrios atendidos' },
  { id: 'materiales', Icono: Recycle, valor: '7', texto: 'Materiales aprovechables' },
];

const IMAGENES = {
  principal: { src: `${BASE_IMG}/nuevaimg1.jpeg`, alt: 'Labor social ASOREDC' },
  circulo: { src: `${BASE_IMG}/7.jpeg`, alt: 'Trabajo de reciclaje' },
  pequena: { src: `${BASE_IMG}/2.jpeg`, alt: 'Equipo ASOREDC' },
};

const ESTILOS = `@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Nunito:wght@400;500;600;700;800&display=swap');
.asr-hero { --v9: #0d3b22; --v8: #145a32; --v7: #1b7a3d; --v1: #e3f2cf; --lima: #8cc63f; --o5: #f58220; --o7: #c2560b; --o3: #ffb066; --o2: #ffd6a8; --o1: #ffe9d1; --papel: #fffaf1; position: relative; overflow: hidden; color: #fff; font-family: 'Nunito', system-ui, sans-serif; background: linear-gradient(155deg, #0d3b22 0%, #145a32 58%, #1b7a3d 100%); isolation: isolate; }
/* Foto de fondo muy tenue + luces de color */
.asr-hero-bg { position: absolute; inset: 0; z-index: -1; background-image: url('https://images.hostinger.com/2d953b93-2761-4c9c-b54a-7b9c2eb49df7.png'); background-size: cover; background-position: center; opacity: .16; mix-blend-mode: luminosity; }
.asr-hero::before { content: ''; position: absolute; z-index: -1; top: -160px; right: -120px; width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(circle, rgba(245,130,32,.45) 0%, transparent 68%); }
/* Borde ondulado inferior, en el color del papel de la página */
.asr-hero::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: clamp(44px, 6.4vw, 92px); background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 80' preserveAspectRatio='none'%3E%3Cpath d='M0 80V46C120 14 240 0 360 14c160 18 240 62 420 60 200-2 280-58 460-62 80-2 140 8 200 24V80Z' fill='%23fffaf1'/%3E%3C/svg%3E") center bottom / 100% 100% no-repeat; z-index: 3; pointer-events: none; }
.asr-hero-rail { max-width: 1240px; margin: 0 auto; padding: clamp(40px, 6vw, 80px) 24px 0; display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); gap: clamp(28px, 5vw, 72px); align-items: center; }
/* Texto */
.asr-hero-title { margin: 0; font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-weight: 800; font-size: clamp(3.1rem, 7.4vw, 6.3rem); line-height: .96; letter-spacing: -.035em; color: #fff; }
.asr-hero-title span { display: block; }
.asr-hero-title .asr-l2 { position: relative; width: fit-content; color: var(--o5); }
.asr-hero-title .asr-l2::after { content: ''; position: absolute; left: 0; right: 0; bottom: -.08em; height: .2em; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 10'%3E%3Cpath d='M0 6Q10 0 20 5T40 5' fill='none' stroke='%238cc63f' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E") left center / 40px 100% repeat-x; }
.asr-hero-lead { margin: clamp(26px, 3.4vw, 40px) 0 0; max-width: 31rem; font-size: clamp(1.05rem, 1.6vw, 1.22rem); line-height: 1.7; color: rgba(255,255,255,.9); }
.asr-hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 28px; margin-top: 34px; }
.asr-hero-btn { display: inline-flex; align-items: center; gap: 14px; padding: 8px 8px 8px 26px; border-radius: 999px; background: var(--o5); color: var(--v9); font-weight: 800; font-size: 1.02rem; text-decoration: none; box-shadow: 0 16px 28px -14px rgba(245,130,32,.9); transition: background-color .2s ease, transform .2s ease, box-shadow .2s ease; }
.asr-hero-btn i { display: inline-flex; align-items: center; justify-content: center; width: 42px; height: 42px; border-radius: 50%; background: #fff; color: var(--o7); transition: transform .25s ease; }
.asr-hero-btn:hover { background: #ff9a45; transform: translateY(-3px); box-shadow: 0 22px 32px -14px rgba(245,130,32,1); }
.asr-hero-btn:hover i { transform: rotate(45deg); }
.asr-hero-link { display: inline-flex; align-items: center; gap: 6px; color: #fff; font-weight: 800; text-decoration: none; padding-bottom: 4px; border-bottom: 3px solid var(--lima); transition: color .2s ease, border-color .2s ease; }
.asr-hero-link:hover { color: var(--o2); border-color: var(--o5); }
.asr-hero-btn:focus-visible, .asr-hero-link:focus-visible, .asr-hero-more:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
/* Composición de imágenes: mancha orgánica + círculo + ficha */
.asr-hero-visual { position: relative; width: 100%; max-width: 540px; margin-left: auto; aspect-ratio: 1 / 1.02; }
.asr-hero-visual::before { content: ''; position: absolute; z-index: 0; inset: 16% -3% -2% 22%; background: var(--o5); border-radius: 46% 54% 42% 58% / 54% 42% 58% 46%; transform: rotate(8deg); }
.asr-hero-blob { position: absolute; z-index: 1; top: 2%; right: 4%; width: 80%; height: 88%; border-radius: 58% 42% 46% 54% / 46% 56% 44% 54%; overflow: hidden; background: var(--v1); border: 8px solid #fff; box-shadow: 0 34px 60px -24px rgba(0,0,0,.65); }
.asr-hero-circle { position: absolute; z-index: 2; left: 0; bottom: 4%; width: 37%; aspect-ratio: 1; border-radius: 50%; overflow: hidden; background: var(--o1); border: 7px solid #fff; box-shadow: 0 22px 34px -16px rgba(0,0,0,.6); }
.asr-hero-tile { position: absolute; z-index: 2; right: -2%; top: 0; width: 29%; aspect-ratio: 1; border-radius: 26px 26px 26px 6px; overflow: hidden; background: var(--v1); border: 6px solid #fff; transform: rotate(7deg); box-shadow: 0 20px 30px -16px rgba(0,0,0,.6); }
.asr-hero-blob img, .asr-hero-circle img, .asr-hero-tile img { width: 100%; height: 100%; object-fit: cover; display: block; }
/* Sello giratorio */
.asr-hero-stamp { position: absolute; z-index: 3; top: 8%; left: -1%; width: 128px; height: 128px; }
.asr-hero-stamp .asr-spin { transform-origin: 66px 66px; animation: asrHeroSpin 26s linear infinite; }
.asr-hero-stamp text { font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-weight: 800; font-size: 12px; letter-spacing: 0; fill: #0d3b22; }
@keyframes asrHeroSpin { to { transform: rotate(360deg); } }
/* Cifras: tarjetas claras que flotan sobre la onda */
.asr-hero-band-in { position: relative; z-index: 2; max-width: 1240px; margin: 0 auto; padding: 0 24px; }
.asr-hero-stats { list-style: none; margin: clamp(34px, 5vw, 56px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.asr-hero-stat { display: flex; align-items: center; gap: 16px; padding: 20px 24px; border-radius: 26px; background: #fff; color: var(--v9); box-shadow: 0 24px 40px -22px rgba(0,0,0,.6); transition: transform .25s ease; }
.asr-hero-stat:hover { transform: translateY(-5px); }
.asr-hero-stat svg { flex-shrink: 0; padding: 12px; box-sizing: content-box; border-radius: 18px; background: var(--v1); color: var(--v7); }
.asr-hero-stat:nth-child(2) svg { background: var(--o1); color: var(--o7); }
.asr-hero-stat strong { display: block; font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-size: clamp(2.2rem, 3.6vw, 3rem); font-weight: 800; line-height: 1; color: var(--v7); }
.asr-hero-stat:nth-child(2) strong { color: var(--o7); }
.asr-hero-stat span { display: block; margin-top: 4px; font-size: .92rem; font-weight: 700; color: #4a5a4c; }
.asr-hero-foot { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px 20px; padding: 26px 0 clamp(86px, 10vw, 138px); font-size: .8rem; font-weight: 800; letter-spacing: .1em; color: rgba(255,255,255,.78); }
.asr-hero-more { display: inline-flex; align-items: center; gap: 6px; color: var(--o2); text-decoration: none; transition: color .2s ease; }
.asr-hero-more:hover { color: #fff; }
/* Entrada: una sola secuencia al cargar */
.asr-hero-in { animation: asrHeroIn .7s cubic-bezier(.16,1,.3,1) both; }
.asr-hero-in-2 { animation-delay: .1s; }
.asr-hero-in-3 { animation-delay: .2s; }
@keyframes asrHeroIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@media (max-width: 900px) {
  .asr-hero-rail { grid-template-columns: 1fr; }
  .asr-hero-visual { margin: 0 auto; max-width: 440px; }
}
@media (max-width: 640px) {
  .asr-hero-stats { grid-template-columns: 1fr; }
  .asr-hero-stamp { width: 100px; height: 100px; }
  .asr-hero-foot > span { max-width: 22ch; }
}
@media (prefers-reduced-motion: reduce) {
  .asr-hero-in, .asr-hero-stamp .asr-spin { animation: none; }
  .asr-hero-btn, .asr-hero-btn i, .asr-hero-link, .asr-hero-more, .asr-hero-stat { transition: none; }
  .asr-hero-btn:hover, .asr-hero-btn:hover i, .asr-hero-stat:hover { transform: none; }
}
`;

function ocultarSiFalla(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = 'none';
}

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="asr-hero">
      <style>{ESTILOS}</style>
      <div className="asr-hero-bg" aria-hidden="true" />
      <div className="asr-hero-rail">
        <div>
          <h1 id="hero-title" className="asr-hero-title asr-hero-in">
            <span>Transformando</span>
            <span className="asr-l2">Residuos</span>
            <span>En oportunidades.</span>
          </h1>
          <p className="asr-hero-lead asr-hero-in asr-hero-in-2">
            Cada material recuperado representa la dignidad de nuestro trabajo y el sustento de nuestras familias. Convertimos lo que otros desechan en la fuerza que impulsa el desarrollo de nuestra comunidad. 
          </p>
          <div className="asr-hero-actions asr-hero-in asr-hero-in-3">
            <a className="asr-hero-btn" href="#quienes-somos">
              Conoce nuestra labor
              <i aria-hidden="true">
                <ArrowUpRight size={21} strokeWidth={2.6} />
              </i>
            </a>
            <a className="asr-hero-link" href="#contacto">
              Trabaja con nosotros <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="asr-hero-visual asr-hero-in asr-hero-in-2">
          <div className="asr-hero-blob">
            <img src={IMAGENES.principal.src} alt={IMAGENES.principal.alt} fetchPriority="high" onError={ocultarSiFalla} />
          </div>
          <div className="asr-hero-circle">
            <img src={IMAGENES.circulo.src} alt={IMAGENES.circulo.alt} loading="lazy" onError={ocultarSiFalla} />
          </div>
          <div className="asr-hero-tile">
            <img src={IMAGENES.pequena.src} alt={IMAGENES.pequena.alt} loading="lazy" onError={ocultarSiFalla} />
          </div>
          <svg className="asr-hero-stamp" viewBox="0 0 132 132" role="img" aria-label="Desde Montería para Colombia">
            <circle cx="66" cy="66" r="64" fill="#8cc63f" />
            <circle cx="66" cy="66" r="58" fill="none" stroke="#0d3b22" strokeWidth="1.2" strokeDasharray="3 4" />
            <defs>
              <path id="asr-stamp-path" d="M66,66 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
            </defs>
            <g className="asr-spin">
              <text>
                <textPath href="#asr-stamp-path" startOffset="0" textLength="276" lengthAdjust="spacing">
                  DESDE MONTERÍA · PARA COLOMBIA ·
                </textPath>
              </text>
            </g>
            <g transform="translate(50 50)" fill="none" stroke="#0d3b22" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 19H4.8a1.8 1.8 0 0 1-1.6-2.7L5 13" />
              <path d="m11 19h5.5a1.8 1.8 0 0 0 1.6-.9l1-1.7" />
              <path d="m14 16-3 3 3 3" />
              <path d="M8.3 10 7 7.6 9.6 6.5" />
              <path d="m10.7 5.6 1.2-1.9a1.8 1.8 0 0 1 3 0l1.7 3" />
              <path d="m17 10.5 2.2-.2.2 2.2" />
            </g>
          </svg>
        </div>
      </div>

      <div className="asr-hero-band-in">
        <ul className="asr-hero-stats">
          {STATS.map(({ id, Icono, valor, texto }) => (
            <li key={id} className="asr-hero-stat">
              <Icono size={30} aria-hidden="true" />
              <div>
                <strong>{valor}</strong>
                <span>{texto}</span>
              </div>
            </li>
          ))}
        </ul>
        <div className="asr-hero-foot">
          <span>ASOCIACIÓN DE EMPRESAS DE RECICLAJE (ASOREDC)</span>
          <a className="asr-hero-more" href="#quienes-somos">
            DESCUBRE MÁS <ArrowDownRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}