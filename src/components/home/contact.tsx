import { ArrowUpRight, MapPin, Send, Sparkles } from 'lucide-react';

const ESTILOS = `@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Nunito:wght@400;500;600;700;800&display=swap');
.asr-ct { --v9: #0d3b22; --v8: #145a32; --v7: #1b7a3d; --v1: #e3f2cf; --lima: #8cc63f; --o5: #f58220; --o6: #e8650f; --o7: #c2560b; --o3: #ffb066; --o2: #ffd6a8; --o1: #ffe9d1; --papel: #fffaf1; --linea: #f1e4cc; position: relative; overflow: hidden; padding: clamp(72px, 9vw, 120px) 0; background: var(--papel); font-family: 'Nunito', system-ui, sans-serif; scroll-margin-top: 90px; }
.asr-ct::before { content: ''; position: absolute; top: -140px; right: -160px; width: 520px; height: 520px; border-radius: 50%; background: radial-gradient(circle, rgba(140,198,63,.26) 0%, transparent 70%); pointer-events: none; }
.asr-ct-rail { position: relative; max-width: 1240px; margin: 0 auto; padding: 0 24px; }
/* Tarjeta única: panel naranja + formulario */
.asr-ct-card { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); border-radius: 44px; overflow: hidden; background: #fff; box-shadow: 0 50px 80px -44px rgba(13,59,34,.65); border: 2px solid var(--linea); }
.asr-ct-intro { position: relative; display: flex; flex-direction: column; align-items: flex-start; padding: clamp(32px, 4.4vw, 60px); color: var(--v9); background: linear-gradient(155deg, #f58220 0%, #ff9a45 100%); overflow: hidden; isolation: isolate; }
.asr-ct-intro::before { content: ''; position: absolute; z-index: -1; right: -90px; bottom: -90px; width: 300px; height: 300px; border-radius: 50%; background: rgba(13,59,34,.14); }
.asr-ct-intro::after { content: ''; position: absolute; z-index: -1; right: 40px; bottom: 120px; width: 90px; height: 90px; border-radius: 50% 50% 50% 12px; background: rgba(255,255,255,.28); }
.asr-ct-badge { display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px; border-radius: 999px; background: var(--v9); color: var(--o2); font-weight: 800; font-size: .76rem; letter-spacing: .12em; }
.asr-ct-intro h2 { margin: 24px 0 18px; font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-size: clamp(2.3rem, 4.2vw, 3.6rem); line-height: 1; letter-spacing: -.035em; font-weight: 800; color: var(--v9); }
.asr-ct-intro h2 em { font-style: normal; color: #fff; }
.asr-ct-intro > p { margin: 0; max-width: 30rem; font-size: 1.08rem; line-height: 1.7; font-weight: 600; color: var(--v9); }
.asr-ct-location { display: flex; align-items: flex-start; gap: 14px; margin-top: 36px; padding: 18px 20px; border-radius: 22px; background: rgba(255,255,255,.34); }
.asr-ct-location > svg { flex-shrink: 0; margin-top: 2px; color: var(--v9); }
.asr-ct-location div { display: grid; gap: 4px; }
.asr-ct-location strong { font-size: 1rem; }
.asr-ct-location span { font-size: .93rem; line-height: 1.6; font-weight: 600; }
.asr-ct-top { margin-top: auto; padding-top: 36px; display: inline-flex; align-items: center; gap: 8px; color: var(--v9); font-size: .8rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; border-bottom: 2px solid var(--v9); padding-bottom: 4px; align-self: flex-start; transition: gap .2s ease; }
.asr-ct-top:hover { gap: 14px; }
/* Formulario */
.asr-ct-form-wrap { padding: clamp(28px, 4.4vw, 60px); background: #fff; }
.asr-ct-form-wrap h3 { margin: 0 0 8px; font-family: 'Bricolage Grotesque', 'Nunito', sans-serif; font-size: 2.1rem; font-weight: 800; letter-spacing: -.025em; color: var(--v9); }
.asr-ct-form-wrap > p { margin: 0 0 30px; font-size: 1rem; line-height: 1.6; color: #4a5a4c; }
.asr-ct-form-wrap form { display: grid; gap: 20px; }
.asr-ct-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.asr-ct-form-wrap label { display: block; color: var(--v9); font-size: .88rem; font-weight: 800; }
.asr-ct-form-wrap label span { color: var(--o6); }
.asr-ct-form-wrap input, .asr-ct-form-wrap textarea { display: block; width: 100%; margin-top: 8px; padding: 15px 18px; border: 2px solid var(--linea); border-radius: 18px; outline: none; background: var(--papel); color: var(--v9); font-size: .98rem; font-weight: 600; transition: border-color .2s ease, box-shadow .2s ease, background-color .2s ease; }
.asr-ct-form-wrap textarea { resize: vertical; min-height: 140px; }
.asr-ct-form-wrap input:focus, .asr-ct-form-wrap textarea:focus { background: #fff; border-color: var(--v7); box-shadow: 0 0 0 5px rgba(27,122,61,.16); }
.asr-ct-form-wrap input::placeholder, .asr-ct-form-wrap textarea::placeholder { color: #9aa89b; font-weight: 500; }
.asr-ct-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px 20px; }
.asr-ct-bottom span { color: #6b7a6c; font-size: .82rem; font-weight: 600; }
.asr-ct-bottom button { display: inline-flex; align-items: center; gap: 12px; padding: 8px 8px 8px 26px; border: 0; border-radius: 999px; background: var(--v7); color: #fff; font-weight: 800; font-size: 1rem; white-space: nowrap; box-shadow: 0 16px 28px -14px rgba(27,122,61,.9); transition: background-color .2s ease, transform .2s ease; }
.asr-ct-bottom button i { display: inline-flex; align-items: center; justify-content: center; width: 42px; height: 42px; border-radius: 50%; background: var(--o5); color: var(--v9); transition: transform .25s ease; }
.asr-ct-bottom button:hover:not(:disabled) { background: var(--v9); transform: translateY(-3px); }
.asr-ct-bottom button:hover:not(:disabled) i { transform: translateX(3px) rotate(-12deg); }
.asr-ct-bottom button:disabled { opacity: .65; cursor: wait; }
.asr-ct-status { margin: 0; padding: 14px 18px; border-radius: 16px; font-size: .92rem; font-weight: 700; line-height: 1.5; }
.asr-ct-status.success { color: #14532d; background: var(--v1); border: 2px solid #b5dc86; }
.asr-ct-status.error { color: #a72d2d; background: #fceaea; border: 2px solid #f5c2c2; }
.asr-ct-status.notice { color: var(--o7); background: var(--o1); border: 2px solid var(--o2); }
.asr-ct-fieldset { display: grid; gap: 20px; min-width: 0; margin: 0; padding: 0; border: 0; }
.asr-ct-bottom button:disabled { cursor: not-allowed; }
@media (max-width: 960px) {
  .asr-ct-card { grid-template-columns: 1fr; border-radius: 34px; }
}
@media (max-width: 560px) {
  .asr-ct-row { grid-template-columns: 1fr; }
  .asr-ct-bottom { flex-direction: column; align-items: stretch; }
  .asr-ct-bottom button { justify-content: space-between; }
  .asr-ct-top { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .asr-ct-bottom button, .asr-ct-bottom button i, .asr-ct-top { transition: none; }
  .asr-ct-bottom button:hover:not(:disabled), .asr-ct-bottom button:hover:not(:disabled) i { transform: none; }
}
`;

export function Contact() {
  return (
    <section className="asr-ct" id="contacto">
      <style>{ESTILOS}</style>
      <div className="asr-ct-rail">
        <div className="asr-ct-card">
          <div className="asr-ct-intro">
            <span className="asr-ct-badge">
              <Sparkles size={14} aria-hidden="true" /> 06 / ATENCIÓN Y CONTACTO
            </span>
            <h2>
              Hagamos que
              <br />
              algo bueno <em>circule.</em>
            </h2>
            <p>¿Quieres conocer nuestras rutas, solicitar información sobre tarifas o crear una alianza? Estamos listos para escucharte.</p>
            <div className="asr-ct-location">
              <MapPin size={22} aria-hidden="true" />
              <div>
                <strong>Encuéntranos en</strong>
                <span>
                  Calle 13 #9-100 Local 2, Montería – Córdoba
                  <br />
                  Con alcance nacional
                </span>
              </div>
            </div>
            <a className="asr-ct-top" href="#inicio">
              Volver arriba <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="asr-ct-form-wrap">
            <h3>Escríbenos</h3>
            <p>Completa el formulario y nos pondremos en contacto contigo.</p>
            <form onSubmit={event => event.preventDefault()}>
              <fieldset disabled className="asr-ct-fieldset">
              <div className="asr-ct-row">
                <label>
                  Nombre completo <span>*</span>
                  <input name="name" type="text" placeholder="Tu nombre" required maxLength={120} />
                </label>
                <label>
                  Correo electrónico <span>*</span>
                  <input name="email" type="email" placeholder="tucorreo@ejemplo.com" required />
                </label>
              </div>
              <div className="asr-ct-row">
                <label>
                  Teléfono
                  <input name="phone" type="tel" placeholder="Tu número de contacto" maxLength={30} />
                </label>
                <label>
                  Asunto <span>*</span>
                  <input name="subject" type="text" placeholder="¿En qué podemos ayudarte?" required maxLength={120} />
                </label>
              </div>
              <label>
                Mensaje <span>*</span>
                <textarea name="message" placeholder="Cuéntanos un poco más..." rows={4} required maxLength={3000} />
              </label>
              <div className="asr-ct-bottom">
                <span>Los campos marcados con * son obligatorios.</span>
                <button type="submit" disabled>
                  Enviar mensaje
                  <i aria-hidden="true">
                    <Send size={18} />
                  </i>
                </button>
              </div>
              </fieldset>
              <p className="asr-ct-status notice" role="status">
                El formulario de contacto no está disponible por el momento.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}