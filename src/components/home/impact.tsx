import { ArrowUpRight } from 'lucide-react';

const images = [
  { src: 'https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/WhatsApp Image 2026-04-22 at 11.44.18 (11).jpeg', alt: 'Recuperadores y aliados en una jornada comunitaria de reconocimiento', width: 1568, height: 1176 },
  { src: 'https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/IMAGEN 5.jpeg', alt: 'Niños participan en una actividad de educación ambiental de ASOREDC', width: 960, height: 1280 },
  { src: 'https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/WhatsApp Image 2026-04-22 at 11.44.18 (2).jpeg', alt: 'Integrantes de ASOREDC en una actividad con aliados ambientales', width: 1176, height: 1568 },
];

const captions = ['Trabajo en comunidad', 'Educación para el futuro', 'Alianzas que transforman'];

const ESTILOS = `@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Nunito:wght@400;500;600;700;800&display=swap');
.asr-im { --v9: #0d3b22; --v8: #145a32; --v7: #1b7a3d; --v1: #e3f2cf; --lima: #8cc63f; --o5: #f58220; --o7: #c2560b; --o3: #ffb066; --o2: #ffd6a8; --papel: #fffaf1; position: relative; overflow: hidden; color: #fff; font-family: 'Nunito', system-ui, sans-serif; padding: clamp(110px, 12vw, 170px) 0 clamp(120px, 13vw, 180px); background: linear-gradient(180deg, #145a32 0%, #0d3b22 100%); isolation: isolate; }
/* Ondas arriba y abajo, en el color del papel de la página */
.asr-im::before, .asr-im::after { content: ''; position: absolute; left: 0; right: 0; height: clamp(44px, 6.4vw, 92px); background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 80' preserveAspectRatio='none'%3E%3Cpath d='M0 80V46C120 14 240 0 360 14c160 18 240 62 420 60 200-2 280-58 460-62 80-2 140 8 200 24V80Z' fill='%23fffaf1'/%3E%3C/svg%3E") center / 100% 100% no-repeat; z-index: 2; pointer-events: none; }
.asr-im::before { top: -1px; transform: scaleY(-1); }
.asr-im::after { bottom: -1px; }
.asr-im-glow { position: absolute; z-index: -1; top: 30%; left: -160px; width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(circle, rgba(140,198,63,.28) 0%, transparent 68%); }
.asr-im-glow-2 { position: absolute; z-index: -1; bottom: 6%; right: -140px; width: 480px; height: 480px; border-radius: 50%; background: radial-gradient(circle, rgba(245,130,32,.34) 0%, transparent 68%); }
.asr-im-rail { max-width: 1240px; margin: 0 auto; padding: 0 24px; }
/* Encabezado centrado */
.asr-im-copy { max-width: 800px; margin: 0 auto clamp(48px, 6vw, 80px); text-align: center; display: flex; flex-direction: column; align-items: center; }
.asr-im-title { margin: 0; font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-weight: 800; font-size: clamp(2.4rem, 5.6vw, 4.6rem); line-height: 1; letter-spacing: -.035em; color: #fff; }
.asr-im-title em { font-style: normal; color: var(--o5); }
.asr-im-text { margin: 22px 0 0; max-width: 40rem; font-size: 1.12rem; line-height: 1.75; color: rgba(255,255,255,.88); }
.asr-im-link { display: inline-flex; align-items: center; gap: 12px; margin-top: 30px; padding: 8px 8px 8px 26px; border-radius: 999px; background: var(--o5); color: var(--v9); font-weight: 800; text-decoration: none; box-shadow: 0 16px 28px -14px rgba(245,130,32,.9); transition: background-color .2s ease, transform .2s ease; }
.asr-im-link i { display: inline-flex; align-items: center; justify-content: center; width: 42px; height: 42px; border-radius: 50%; background: #fff; color: var(--o7); transition: transform .25s ease; }
.asr-im-link:hover { background: #ff9a45; transform: translateY(-3px); }
.asr-im-link:hover i { transform: rotate(45deg); }
.asr-im-link:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
/* Galería: tres formas distintas, escalonadas */
.asr-im-board { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 28px; align-items: start; }
.asr-im-photo { position: relative; margin: 0; overflow: hidden; background: var(--v1); transition: transform .4s cubic-bezier(.16,1,.3,1); }
.asr-im-photo img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .6s ease; }
.asr-im-photo:hover { transform: translateY(-8px); }
.asr-im-photo:hover img { transform: scale(1.05); }
.asr-im-photo figcaption { position: absolute; left: 18px; bottom: 18px; right: 18px; width: fit-content; max-width: calc(100% - 36px); padding: 9px 16px; border-radius: 999px; background: var(--o5); color: var(--v9); font-weight: 800; font-size: .92rem; box-shadow: 0 10px 20px -10px rgba(0,0,0,.6); }
.asr-im-p1 { grid-column: 1 / span 6; align-self: end; border-radius: 40px 40px 40px 8px; border: 6px solid #fff; }
.asr-im-p1 img { aspect-ratio: 4 / 3; }
.asr-im-p2 { grid-column: 7 / span 3; border-radius: 999px 999px 32px 32px; border: 6px solid var(--lima); }
.asr-im-p3 { grid-column: 10 / span 3; margin-top: 56px; border-radius: 32px 32px 999px 999px; border: 6px solid var(--o5); }
.asr-im-p2 img, .asr-im-p3 img { aspect-ratio: 3 / 4; }
.asr-im-p2 figcaption, .asr-im-p3 figcaption { left: 50%; right: auto; transform: translateX(-50%); text-align: center; width: max-content; max-width: calc(100% - 24px); font-size: .82rem; }
.asr-im-p3 figcaption { bottom: auto; top: 22px; }
@media (max-width: 900px) {
  .asr-im-board { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .asr-im-p1 { grid-column: 1 / -1; }
  .asr-im-p2, .asr-im-p3 { grid-column: auto; margin-top: 0; }
}
@media (max-width: 520px) {
  .asr-im-board { grid-template-columns: 1fr; }
  .asr-im-p2, .asr-im-p3 { max-width: 340px; margin-inline: auto; width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .asr-im-photo, .asr-im-photo img, .asr-im-link, .asr-im-link i { transition: none; }
  .asr-im-photo:hover, .asr-im-photo:hover img, .asr-im-link:hover, .asr-im-link:hover i { transform: none; }
}
`;

export function Impact() {
  return (
    <section className="asr-im" id="impacto" aria-labelledby="impact-title">
      <style>{ESTILOS}</style>
      <span className="asr-im-glow" aria-hidden="true" />
      <span className="asr-im-glow-2" aria-hidden="true" />
      <div className="asr-im-rail">
        <div className="asr-im-copy">
          <h2 id="impact-title" className="asr-im-title">
            El valor está en las <em>personas.</em>
          </h2>
          <p className="asr-im-text">
            Detrás de cada material recuperado hay una historia de trabajo, conocimiento y compromiso. Visibilizamos a quienes hacen posible una Colombia más sostenible.
          </p>
          <a href="#contacto" className="asr-im-link">
            Súmate a nuestra labor
            <i aria-hidden="true">
              <ArrowUpRight size={21} strokeWidth={2.6} />
            </i>
          </a>
        </div>
        <div className="asr-im-board">
          {images.map((image, i) => (
            <figure key={image.src} className={`asr-im-photo asr-im-p${i + 1}`}>
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.visibility = 'hidden';
                }}
              />
              <figcaption>{captions[i]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}