import { useState, type KeyboardEvent } from 'react';
import { ArrowUpRight, ChevronDown, Leaf } from 'lucide-react';

const MISION =
  'ASOREDC tiene como misión promover la recuperación, recolección, clasificación y aprovechamiento de residuos sólidos reciclables, contribuyendo a la protección del medio ambiente, la conservación de los recursos naturales y la reducción de la contaminación. Asimismo, busca dignificar y fortalecer la labor de los recicladores, fomentando la inclusión social, la generación de oportunidades económicas y la cultura del reciclaje, mediante prácticas responsables y sostenibles que contribuyan al bienestar de la comunidad.';

const VISION =
  'Para el año 2030, ASOREDC será una asociación reconocida por su liderazgo en la actividad del reciclaje y el aprovechamiento de residuos sólidos, destacándose por su compromiso con la sostenibilidad ambiental, la responsabilidad social y el fortalecimiento de la economía circular. Trabajaremos para consolidar una organización sólida, eficiente y sostenible, que dignifique la labor de los recicladores, mejore su calidad de vida, promueva alianzas estratégicas con entidades públicas y privadas, y contribuya a la construcción de una sociedad más consciente, limpia y comprometida con la protección del medio ambiente.';

const DESCRIPCION =
  'Somos una organización comprometida con el desarrollo integral de la comunidad recicladora y la sostenibilidad ambiental. Promovemos y transformamos los recursos provenientes del reciclaje en nuevas oportunidades de desarrollo socioeconómico, dignificando la labor del reciclador e impulsando proyectos de impacto ambiental, inclusión social y economía circular en Colombia.';

type Pestana = 'mision' | 'vision';

const PESTANAS: { id: Pestana; etiqueta: string; texto: string }[] = [
  { id: 'mision', etiqueta: 'Misión', texto: MISION },
  { id: 'vision', etiqueta: 'Visión', texto: VISION },
];

const ESTILOS = `@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Nunito:wght@400;500;600;700;800&display=swap');
.asr-ab { --v9: #0d3b22; --v8: #145a32; --v7: #1b7a3d; --v1: #e3f2cf; --v0: #f3f9ea; --lima: #8cc63f; --o5: #f58220; --o7: #c2560b; --o2: #ffd6a8; --o1: #ffe9d1; --papel: #fffaf1; position: relative; padding: clamp(64px, 9vw, 120px) 0; background: var(--papel); overflow: hidden; font-family: 'Nunito', system-ui, sans-serif; }
.asr-ab::before { content: ''; position: absolute; top: 60px; right: -140px; width: 420px; height: 420px; border-radius: 50%; background: radial-gradient(circle, rgba(140,198,63,.22) 0%, transparent 70%); pointer-events: none; }
.asr-ab-rail { position: relative; max-width: 1240px; margin: 0 auto; padding: 0 24px; display: grid; grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr); gap: clamp(40px, 7vw, 100px); align-items: center; }
/* Foto en forma de hoja, con hoja naranja desplazada detrás */
.asr-ab-figure { position: relative; margin: 0 0 clamp(70px, 8vw, 90px) 0; }
.asr-ab-leaf { position: absolute; inset: 26px 26px -26px -26px; background: var(--o5); border-radius: 240px 28px 240px 28px; transform: rotate(-2deg); }
.asr-ab-photo { position: relative; aspect-ratio: 4 / 5; border-radius: 240px 28px 240px 28px; overflow: hidden; background: var(--v1); border: 8px solid #fff; box-shadow: 0 34px 60px -30px rgba(13,59,34,.6); }
.asr-ab-photo img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s cubic-bezier(.16,1,.3,1); }
.asr-ab-figure:hover .asr-ab-photo img { transform: scale(1.04); }
.asr-ab-badge { position: absolute; z-index: 2; top: 6%; right: -4%; width: 78px; height: 78px; display: grid; place-items: center; border-radius: 50%; background: var(--lima); color: var(--v9); border: 5px solid var(--papel); transform: rotate(10deg); }
/* Misión y Visión: una sola tarjeta con pestañas, sobre la foto */
.asr-ab-mission { position: absolute; z-index: 2; right: clamp(-48px, -3vw, -12px); bottom: clamp(-78px, -6vw, -44px); width: min(84%, 400px); padding: 20px 24px 22px; background: var(--v9); color: #fff; border-radius: 26px 26px 26px 6px; box-shadow: 0 30px 44px -24px rgba(13,59,34,.8); border-bottom: 7px solid var(--o5); }
.asr-ab-tabs { display: flex; gap: 8px; margin-bottom: 14px; }
.asr-ab-tab { padding: 7px 18px; border-radius: 999px; border: 2px solid rgba(255,255,255,.3); background: transparent; color: #fff; font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-size: .95rem; font-weight: 800; cursor: pointer; transition: background-color .2s ease, border-color .2s ease, color .2s ease; }
.asr-ab-tab:hover { border-color: var(--o2); color: var(--o2); }
.asr-ab-tab[aria-selected="true"] { background: var(--o5); border-color: var(--o5); color: var(--v9); }
.asr-ab-mission p { margin: 0; font-size: .95rem; line-height: 1.6; color: rgba(255,255,255,.9); }
/* Texto recortado con "Ver más" */
.asr-ab-clamp { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 4; line-clamp: 4; overflow: hidden; }
.asr-ab-clamp[data-open="true"] { display: block; -webkit-line-clamp: unset; line-clamp: unset; overflow: visible; }
.asr-ab-more { display: flex; width: fit-content; align-items: center; gap: 6px; margin-top: 10px; padding: 0; border: 0; background: none; color: var(--o2); font-family: inherit; font-size: .9rem; font-weight: 800; cursor: pointer; }
.asr-ab-more svg { transition: transform .25s ease; }
.asr-ab-more[aria-expanded="true"] svg { transform: rotate(180deg); }
.asr-ab-more:hover { text-decoration: underline; text-underline-offset: 4px; }
.asr-ab-more--claro { color: var(--o7); }
.asr-ab-tab:focus-visible, .asr-ab-more:focus-visible { outline: 3px solid var(--o5); outline-offset: 3px; border-radius: 6px; }
/* Texto */
.asr-ab-title { margin: 0; font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-weight: 800; font-size: clamp(2.5rem, 5.4vw, 4.4rem); line-height: 1; letter-spacing: -.035em; color: var(--v9); }
.asr-ab-title span { display: block; margin-top: .12em; color: var(--v7); }
.asr-ab-title span::after { content: ''; display: block; width: 120px; height: 10px; margin-top: 14px; border-radius: 999px; background: linear-gradient(90deg, var(--o5) 0 62%, var(--lima) 62% 100%); }
.asr-ab-lead { margin: 28px 0 0; max-width: 34rem; font-size: clamp(1.08rem, 1.5vw, 1.25rem); line-height: 1.75; color: #4a5a4c; }
.asr-ab-lead::first-line { font-weight: 800; color: var(--v9); }
.asr-ab-link { display: inline-flex; align-items: center; gap: 14px; margin-top: 32px; padding: 8px 8px 8px 26px; border-radius: 999px; background: var(--v7); color: #fff; font-weight: 800; font-size: 1.02rem; text-decoration: none; box-shadow: 0 16px 28px -14px rgba(27,122,61,.9); transition: background-color .2s ease, transform .2s ease; }
.asr-ab-link i { display: inline-flex; align-items: center; justify-content: center; width: 42px; height: 42px; border-radius: 50%; background: var(--o5); color: var(--v9); transition: transform .25s ease; }
.asr-ab-link:hover { background: var(--v9); transform: translateY(-3px); }
.asr-ab-link:hover i { transform: rotate(45deg); }
.asr-ab-link:focus-visible { outline: 3px solid var(--o5); outline-offset: 4px; }
@media (max-width: 900px) {
  .asr-ab-rail { grid-template-columns: 1fr; }
  .asr-ab-figure { max-width: 460px; margin-inline: 0 auto; width: 100%; padding-right: 26px; }
  /* En móvil la tarjeta va en el flujo, bajo la foto, para que al desplegar empuje el contenido */
  .asr-ab-figure { margin-bottom: 0; }
  .asr-ab-mission { position: relative; right: auto; bottom: auto; width: auto; margin: -64px 0 0 28px; }
}
@media (prefers-reduced-motion: reduce) {
  .asr-ab-photo img, .asr-ab-link, .asr-ab-link i, .asr-ab-tab, .asr-ab-more svg { transition: none; }
  .asr-ab-figure:hover .asr-ab-photo img, .asr-ab-link:hover, .asr-ab-link:hover i { transform: none; }
}
`;

/* Párrafo recortado a 4 líneas con botón "Ver más / Ver menos" */
function TextoExpandible({ id, texto, className, claro = false }: { id: string; texto: string; className?: string; claro?: boolean }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <p id={id} className={`${className ?? ''} asr-ab-clamp`} data-open={abierto}>
        {texto}
      </p>
      <button
        type="button"
        className={`asr-ab-more${claro ? ' asr-ab-more--claro' : ''}`}
        aria-expanded={abierto}
        aria-controls={id}
        onClick={() => setAbierto(!abierto)}
      >
        {abierto ? 'Ver menos' : 'Ver más'}
        <ChevronDown size={17} strokeWidth={2.6} aria-hidden="true" />
      </button>
    </>
  );
}

export function About() {
  const [pestana, setPestana] = useState<Pestana>('mision');

  // Flechas izquierda/derecha para cambiar de pestaña con el teclado
  function alTeclear(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const otra: Pestana = pestana === 'mision' ? 'vision' : 'mision';
    setPestana(otra);
    document.getElementById(`about-tab-${otra}`)?.focus();
  }

  const activa = PESTANAS.find((p) => p.id === pestana)!;

  return (
    <section className="asr-ab" id="quienes-somos" aria-labelledby="about-title">
      <style>{ESTILOS}</style>
      <div className="asr-ab-rail">
        <figure className="asr-ab-figure">
          <div className="asr-ab-leaf" aria-hidden="true" />
          <div className="asr-ab-photo">
            <img
              src="https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/WhatsApp Image 2026-04-22 at 11.44.18 (6).jpeg"
              alt="Asociación de recuperadores de oficio ASOREDC"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <span className="asr-ab-badge" aria-hidden="true">
            <Leaf size={34} strokeWidth={2.2} />
          </span>
          <figcaption className="asr-ab-mission">
            <div className="asr-ab-tabs" role="tablist" aria-label="Misión y visión">
              {PESTANAS.map((p) => (
                <button
                  key={p.id}
                  id={`about-tab-${p.id}`}
                  type="button"
                  role="tab"
                  className="asr-ab-tab"
                  aria-selected={pestana === p.id}
                  aria-controls="about-panel"
                  tabIndex={pestana === p.id ? 0 : -1}
                  onClick={() => setPestana(p.id)}
                  onKeyDown={alTeclear}
                >
                  {p.etiqueta}
                </button>
              ))}
            </div>
            <div id="about-panel" role="tabpanel" aria-labelledby={`about-tab-${pestana}`}>
              {/* key: al cambiar de pestaña el texto vuelve a mostrarse recortado */}
              <TextoExpandible key={pestana} id={`about-texto-${pestana}`} texto={activa.texto} />
            </div>
          </figcaption>
        </figure>

        <div>
          <h2 id="about-title" className="asr-ab-title">
            El cambio empieza
            <span>En cada acción que reciclamos.</span>
          </h2>
          <TextoExpandible id="about-descripcion" texto={DESCRIPCION} className="asr-ab-lead" claro />
          <a href="#contacto" className="asr-ab-link">
            Conversemos
            <i aria-hidden="true">
              <ArrowUpRight size={21} strokeWidth={2.6} />
            </i>
          </a>
        </div>
      </div>
    </section>
  );
}