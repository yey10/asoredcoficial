import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Route,
  FileText,
  Calendar,
  Maximize2,
  Trash2,
  X,
  Truck,
  FileCheck,
  GraduationCap,
  Coins,
  Users,
  HeartHandshake,
  BookOpenCheck,
  Leaf,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Recycle,
  Package,
  GlassWater,
  Cylinder,
  Wine,
  Presentation,
  type LucideIcon,
} from "lucide-react";
interface Macrorruta {
  id: string;
  nombre: string;
  dia: string;
  horario: string;
  barrios: string[];
  color: string;
}
type MaterialId = "papel" | "plasticos" | "metales" | "vidrios";
interface RegistroMaterial {
  aprovechadas: string;
  rechazo: string;
}
interface PeriodoToneladas {
  mes: string; // ENE, FEB, ...
  materiales: Partial<Record<MaterialId, RegistroMaterial>>;
  total: string; // "Total de toneladas transportadas" tal como lo reporta el informe
}
interface MaterialInfo {
  id: MaterialId;
  nombre: string;
  Icono: LucideIcon;
}
interface Documento {
  id: string;
  titulo: string;
  paginas: number;
  formato: string;
  href: string;
  pdfSrc: string | null;
}
type TipoNorma = "Ley" | "Decreto" | "Resolución";
interface NormaDocumento {
  id: string;
  titulo: string;
  tipo: TipoNorma;
  numero: string;
  anio: string;
  src: string | null;
}
interface Servicio {
  id: string;
  titulo: string;
  descripcion: string;
  color: string;
  icono: ReactNode;
}
interface LaborItem {
  id: string;
  titulo: string;
  descripcion: string;
  icono: ReactNode;
  imagen: string;
}
interface Factor {
  id: string;
  titulo: string;
  texto: string;
  color: string;
  Icono: LucideIcon;
}
const AZUL = "#c2560b";
const VERDE = "#1b7a3d";
const SERVICIOS = [
  {
    id: "gestion-integral",
    titulo: "Gestión Integral",
    descripcion: [
      "Recolección y clasificación eficiente",
      "Valorización de materiales reciclables",
      "Transporte seguro y regulado",
      "Optimización de recursos",
    ],
    color: "#1b7a3d",
    icono: <Recycle size={30} strokeWidth={2} />,
  },
  {
    id: "certificacion-pgirs",
    titulo: "Certificación PGIRS",
    descripcion: [
      "Consultoría para el cumplimiento normativo",
      "Elaboración del Plan Integral (PGIRS)",
      "Monitoreo de indicadores de gestión",
      "Informes de cumplimiento",
    ],
    color: "#c2560b",
    icono: <FileCheck size={30} strokeWidth={2} />,
  },
  {
    id: "capacitacion",
    titulo: "Capacitación",
    descripcion: [
      "Talleres sobre clasificación de residuos",
      "Formación para personal de aseo",
      "Cursos de economía circular",
      "Seminarios de sostenibilidad",
    ],
    color: "#d9a000",
    icono: <Presentation size={30} strokeWidth={2} />,
  },
  {
    id: "recoleccion-selectiva",
    titulo: "Recolección Selectiva",
    descripcion: [
      "Diseño de rutas específicas",
      "Sistemas de separación en origen",
      "Suministro de contenedores adecuados",
      "Campañas de sensibilización",
    ],
    color: "#5f8f1f",
    icono: <Trash2 size={30} strokeWidth={2} />,
  },
];
const LABOR_SOCIAL: LaborItem[] = [
  {
    id: "recuperadores",
    titulo: "Formalización de recuperadores",
    descripcion:
      "Acompañamos a las personas recicladoras de oficio para que su trabajo sea reconocido y remunerado con dignidad.",
    icono: <Users size={28} strokeWidth={2} />,
    imagen: "https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/nuevaimg5.jpeg",
  },
  {
    id: "educacion",
    titulo: "Educación ambiental",
    descripcion:
      "Jornadas en barrios y colegios para aprender a separar en la fuente y entender el recorrido del material.",
    icono: <GraduationCap size={28} strokeWidth={2} />,
    imagen: "https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/nuevaimg4.jpeg",
  },
  {
    id: "comunidad",
    titulo: "Trabajo con la comunidad",
    descripcion:
      "Espacios de encuentro con vecinos para resolver dudas, recibir sugerencias y mejorar el servicio.",
    icono: <HeartHandshake size={28} strokeWidth={2} />,
    imagen: "https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/nuevaimg2.jpeg",
  },
];
const MAPA_SRC: string | null = "https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/mapa2.png";
const MACRORRUTAS: Macrorruta[] = [
  {
    id: "monte01",
    nombre: "MONTE01",
    dia: "Lunes, Miércoles, Viernes",
    horario: "2:00 a. m. – 2:00 p. m. (02:00 - 14:00)",
    barrios: [
      "La esperanza",
      "Villa luz",
      "El rosario",
      "Campo alegre",
      "Casita nueva",
      "Las viñas",
      "El dorado",
      "El poblado",
      "Villareal",
      "El Amparo",
      "Nueva Holanda",
      "La rivera",
      "Mi ranchito",
      "Rancho Grande",
      "La palma",
      "Los colores",
      "Urb. La vid",
      "Santa fe",
      "La coquera",
      "Santa lucia",
      "San martin",
      "Pastrana borrero",
    ],
    color: "#1b7a3d",
  },
  {
    id: "monte02",
    nombre: "MONTE02",
    dia: "Martes, Jueves, Sábado",
    horario: "2:00 a. m. – 2:00 p. m. (02:00 - 14:00)",
    barrios: [
      "Garzones",
      "Urb. Paz del norte",
      "20 de julio",
      "Camilo Torres",
      "Mocarí",
      "7 de mayo",
      "El ceibal",
      "La esmeralda",
      "Bosques de sevilla",
      "El bosque",
      "Canta claro",
      "Villa natalia",
      "El paraíso",
      "Urb. Villa ana",
      "Urb. Las acacias",
      "Urb. Los nogales",
    ],
    color: "#e8650f",
  },
  {
    id: "monte03",
    nombre: "MONTE03",
    dia: "Lunes, Miércoles, Viernes",
    horario: "2:00 p. m. – 2:00 a. m. (14:00 - 02:00)",
    barrios: [
      "Seis de marzo",
      "Granada",
      "Urbina",
      "Urb. guadalajara",
      "Boston",
      "El Prado",
      "Galilea",
      "Mogambo",
      "Robinson Pitalúa",
      "Nuevo Horizonte",
      "Panzenú",
      "La Campiña",
      "Alfonso López",
      "Pablo VI",
      "Los araujos",
      "Ranchitos",
      "Paz del Río",
    ],
    color: "#2f7fb8",
  },
  {
    id: "monte04",
    nombre: "MONTE04",
    dia: "Martes, Jueves, Sábado",
    horario: "2:00 p. m. – 2:00 a. m. (14:00 - 02:00)",
    barrios: [
      "Urb. San francisco",
      "Urb. sevilla",
      "El recreo",
      "Los bongos",
      "La castellana",
      "Urb. versalles",
      "Brizalia",
      "Sucre",
      "Ospina pérez",
      "San José",
      "El edén",
      "Los álamos",
      "Costa de oro",
      "Balboa",
      "Urb. Lacharme",
      "25 de agosto",
      "Santa bárbara",
      "Caribe",
      "Villa caribe",
      "Urb. Villa cielo",
    ],
    color: "#6b7a6c",
  },
  {
    id: "monte05",
    nombre: "MONTE05",
    dia: "Lunes a Sábado",
    horario: "2:00 p. m. – 2:00 a. m. (14:00 - 02:00)",
    barrios: [
      "El centro",
    ],
    color: "#d9a000",
  },
];
const MATERIALES: MaterialInfo[] = [
  { id: "papel", nombre: "Papel y cartón", Icono: Package },
  { id: "plasticos", nombre: "Plásticos", Icono: GlassWater },
  { id: "metales", nombre: "Metales", Icono: Cylinder },
  { id: "vidrios", nombre: "Vidrios", Icono: Wine },
];
const MESES_COMPLETOS: Record<string, string> = {
  ENE: "enero",
  FEB: "febrero",
  MAR: "marzo",
  ABR: "abril",
  MAY: "mayo",
  JUN: "junio",
  JUL: "julio",
  AGO: "agosto",
  SEP: "septiembre",
  OCT: "octubre",
  NOV: "noviembre",
  DIC: "diciembre",
};
type Par = [aprovechadas: string, rechazo: string];
/* Formatos (van antes de los datos porque los usan al inicializarse) */
const aNumero = (valor: string): number => parseFloat(valor.replace(",", "."));
const formatoDecimal = (n: number, decimales = 2): string =>
  n.toLocaleString("es-CO", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  });
const formatoPct = (n: number): string => formatoDecimal(n, 1);
/* Periodo del "Informe de reporte" en Excel (año 2026): solo papel, plásticos y metales.
   Escribe los valores tal como vienen en el Excel (con coma decimal): aquí se redondean
   a 2 decimales para mostrarlos y el total se calcula como aprovechadas + rechazo. */
const periodoInforme = (
  mes: string,
  papel: Par,
  plasticos: Par,
  metales: Par,
): PeriodoToneladas => {
  const pares: Par[] = [papel, plasticos, metales];
  const total = pares.reduce(
    (suma, [aprov, rech]) => suma + aNumero(aprov) + aNumero(rech),
    0,
  );
  const ajustar = ([aprov, rech]: Par): RegistroMaterial => ({
    aprovechadas: formatoDecimal(aNumero(aprov)),
    rechazo: formatoDecimal(aNumero(rech)),
  });
  return {
    mes,
    total: formatoDecimal(total),
    materiales: {
      papel: ajustar(papel),
      plasticos: ajustar(plasticos),
      metales: ajustar(metales),
    },
  };
};
// Para agregar un mes nuevo, añade otra línea al año que corresponda.
const TONELADAS_POR_ANIO: Record<string, PeriodoToneladas[]> = {
  // Datos del "Informe de reporte" en Excel (enero a julio de 2026)
  "2026": [
    periodoInforme("ENE", ["108,9205", "0,834"], ["60,3656", "0,4711"], ["4,586", "0,0353"]),
    periodoInforme("FEB", ["109,4831", "0,8433"], ["60,6771", "0,4557"], ["4,6101", "0,0324"]),
    periodoInforme("MAR", ["108,5442", "0,8472"], ["60,1562", "0,4228"], ["4,5703", "0,039"]),
    periodoInforme("ABR", ["109,1706", "0,8119"], ["60,5035", "0,4335"], ["4,596", "0,041"]),
    periodoInforme("MAY", ["109,7966", "0,8496"], ["60,8515", "0,4206"], ["4,622", "0,034"]),
    periodoInforme("JUN", ["109,2971", "0,7952"], ["60,5656", "0,5019"], ["4,601", "0,0348"]),
    periodoInforme("JUL", ["109,987", "0,839"], ["60,9561", "0,4754"], ["4,63", "0,031"]),
  ],
};
const ANIOS = Object.keys(TONELADAS_POR_ANIO).sort();
const DOCUMENTOS: Documento[] = [
  {
    id: "legalidad",
    titulo: "Concepto de Legalidad Montería",
    paginas: 1,
    formato: "PDF",
    href: "https://yey10.github.io/ARC/ASOREDC/9.Concepto de Legalidad monteria.pdf",
    pdfSrc: "https://yey10.github.io/ARC/ASOREDC/9.Concepto de Legalidad monteria.pdf",
  },
  {
    id: "portafolio",
    titulo: "Portafolio ASOREDC",
    paginas: 14,
    formato: "PDF",
    href: "https://yey10.github.io/ARC/ASOREDC/portafolio2.pdf",
    pdfSrc: "https://yey10.github.io/ARC/ASOREDC/portafolio2.pdf",
  }
];
const NORMAS: NormaDocumento[] = [
  {
    id: "decreto1381",
    titulo: "Decreto 1381 de 2024",
    tipo: "Decreto",
    numero: "1381",
    anio: "2024",
    src: "https://yey10.github.io/ARC/Decreto-1381-2024.pdf",
  },
  {
    id: "decreto596",
    titulo: "Decreto 596 de 2016",
    tipo: "Decreto",
    numero: "596",
    anio: "2016",
    src: "https://yey10.github.io/ARC/Decreto-596-de-2016.pdf",
  },
  {
    id: "res720",
    titulo: "Resolución CRA 720 de 2015",
    tipo: "Resolución",
    numero: "CRA 720",
    anio: "2015",
    src: "https://yey10.github.io/ARC/RESOLUCION-CRA-720-DE-2015.pdf",
  },
  {
    id: "decreto1713",
    titulo: "Decreto 1713 de 2002",
    tipo: "Decreto",
    numero: "1713",
    anio: "2002",
    src: "https://yey10.github.io/ARC/Decreto-1713-de-2002.pdf",
  },
  {
    id: "ley689",
    titulo: "Ley 689 de 2001",
    tipo: "Ley",
    numero: "689",
    anio: "2001",
    src: "https://yey10.github.io/ARC/LEY-689-DE-2001.pdf",
  },
  {
    id: "ley505",
    titulo: "Ley 505 de 1999",
    tipo: "Ley",
    numero: "505",
    anio: "1999",
    src: "https://yey10.github.io/ARC/LEY-505-DE-1999.pdf",
  },
  {
    id: "ley142-doc",
    titulo: "Ley 142 de 1994",
    tipo: "Ley",
    numero: "142",
    anio: "1994",
    src: "https://yey10.github.io/ARC/LEY-142-DE-1994.pdf",
  },
];
const COLOR_TIPO: Record<TipoNorma, string> = {
  Ley: "#1b7a3d",
  Decreto: "#c2560b",
  Resolución: "#d9a000",
};
const FUENTE_TITULOS = "'Bricolage Grotesque', 'Nunito', system-ui, sans-serif";
const DIAS_RECOLECCION: string[] = Array.from(
  new Set(MACRORRUTAS.map((r) => r.dia)),
);
const ANCHOS_PREVIEW = ["92%", "72%", "88%", "62%", "90%", "70%", "80%"];
/* ---------- Tarifas ---------- */
// ESPACIO PARA EL LOGO: sube el archivo a tu repositorio de GitHub Pages (ARC)
// con este nombre (urbaser.png), o cambia la URL por la de tu imagen. Si la imagen no carga,
// se muestra automáticamente un logotipo de texto.
const LOGO_URBASER_SRC: string | null =
  "https://yey10.github.io/ARC/urbaser.png";
const URL_TARIFAS = "https://urbaser.co/monteria/tarifas/";
const FACTORES: Factor[] = [
  {
    id: "ubicacion",
    titulo: "Ubicación",
    texto:
      "La atención cambia según la zona y la macrorruta en la que te encuentres.",
    color: "#1b7a3d",
    Icono: MapPin,
  },
  {
    id: "material",
    titulo: "Tipo de material",
    texto:
      "Papel, cartón, plástico o metal: cada material tiene sus propias condiciones.",
    color: "#e8650f",
    Icono: Recycle,
  },
  {
    id: "organizacion",
    titulo: "Tu organización",
    texto:
      "Ajustamos la propuesta a las necesidades de cada organización o comunidad.",
    color: "#d9a000",
    Icono: Users,
  },
];
const card: CSSProperties = {
  background: "#ffffff",
  borderRadius: 28,
  border: "2px solid #f1e4cc",
  boxShadow: "0 22px 36px -28px rgba(13, 59, 34, 0.5)",
  transition: "transform 0.25s ease, box-shadow 0.25s ease",
};
const label: CSSProperties = {
  display: "block",
  fontSize: "0.8rem",
  color: "#6b7a6c",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  fontWeight: 600,
};
const th: CSSProperties = {
  padding: "16px 20px",
  fontWeight: 600,
  color: "#0d3b22",
};
const td: CSSProperties = { padding: "16px 20px", color: "#34463a" };
const ESTILOS_EXTRA = `@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Nunito:wght@400;500;600;700;800&display=swap');
.norma-tile { transition: all .25s cubic-bezier(0.4, 0, 0.2, 1); }
.norma-tile:hover { transform: translateY(-4px); box-shadow: 0 20px 34px -16px rgba(27, 122, 61, 0.35); border-color: #1b7a3d; }
.norma-tile:focus-visible { outline: 3px solid #f58220; outline-offset: 3px; }
.norma-tile:hover .norma-flecha { background: #f58220; color: #0d3b22; transform: rotate(45deg); }
/* Tarjetas del reporte de toneladas */
.impact-card { position: relative; background: #fff; border: 2px solid #f1e4cc; border-radius: 30px; padding: 30px 26px 28px; overflow: hidden; box-shadow: 0 22px 36px -28px rgba(13, 59, 34, 0.5); transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.impact-card::before { content: ''; position: absolute; top: -46px; right: -46px; width: 150px; height: 150px; border-radius: 50%; background: radial-gradient(circle, #e3f2cf 0%, rgba(227, 242, 207, 0) 70%); transition: transform .4s ease; }
.impact-card::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 8px; background: linear-gradient(90deg, #1b7a3d 0 55%, #8cc63f 55% 80%, #f58220 80% 100%); }
.impact-card:hover { transform: translateY(-8px); border-color: #f58220; box-shadow: 0 30px 44px -26px rgba(245, 130, 32, 0.6); }
.impact-card:hover::before { transform: scale(1.4); }
.pulse-badge { display: inline-flex; align-items: center; gap: 8px; padding: 7px 14px; background: #ffe9d1; color: #c2560b; border-radius: 999px; font-weight: 800; font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; border: 0; }
/* ----- Impacto ambiental ----- */
.periodo-pill { cursor: pointer; font-family: inherit; font-weight: 800; font-size: 0.95rem; letter-spacing: 0.03em; padding: 9px 22px; border-radius: 999px; border: 2px solid #cfe8a9; background: #fff; color: #1b7a3d; transition: all .2s ease; }
.periodo-pill:hover { background: #e3f2cf; border-color: #1b7a3d; transform: translateY(-2px); }
.periodo-pill[aria-pressed="true"] { background: #1b7a3d; border-color: #1b7a3d; color: #fff; box-shadow: 0 12px 22px -10px rgba(27, 122, 61, 0.7); }
.periodo-pill:focus-visible { outline: 3px solid #f58220; outline-offset: 3px; }
.impacto-panel { animation: impactoFade .35s ease both; }
@keyframes impactoFade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
/* ----- Tarifas ----- */
.tarifas-blob { position: absolute; border-radius: 50%; filter: blur(50px); pointer-events: none; animation: tarifasFloat 9s ease-in-out infinite; }
.tarifas-blob-1 { top: 60px; right: -80px; width: 380px; height: 380px; background: rgba(245, 130, 32, 0.45); }
.tarifas-blob-2 { bottom: 40px; left: -100px; width: 440px; height: 440px; background: rgba(140, 198, 63, 0.35); animation-delay: -4s; }
@keyframes tarifasFloat { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(24px, -20px) scale(1.08); } }
.tarifas-btn { display: inline-flex; align-items: center; gap: 8px; padding: 15px 28px; border-radius: 999px; font-weight: 800; font-size: 0.98rem; text-decoration: none; transition: transform .2s ease, box-shadow .2s ease, background-color .2s ease, color .2s ease; }
.tarifas-btn:hover { transform: translateY(-3px); }
.tarifas-btn:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
.tarifas-btn-lime { background: #f58220; color: #0d3b22; box-shadow: 0 16px 28px -12px rgba(245, 130, 32, 0.85); }
.tarifas-btn-lime:hover { background: #ff9a45; box-shadow: 0 20px 32px -12px rgba(245, 130, 32, 1); }
.tarifas-btn-ghost { border: 2px solid rgba(255, 255, 255, 0.8); color: #fff; }
.tarifas-btn-ghost:hover { background: #fff; color: #145a32; }
.tarifas-btn-teal { width: 100%; justify-content: center; color: #fff; background: linear-gradient(90deg, #1b7a3d, #2f9e55, #1b7a3d); background-size: 200% 100%; box-shadow: 0 16px 28px -12px rgba(27, 122, 61, 0.7); }
.tarifas-btn-teal:hover { background-position: 100% 0; box-shadow: 0 20px 32px -12px rgba(27, 122, 61, 0.9); }
.tarifas-operador { background: #fff; border-radius: 40px; padding: 34px; box-shadow: 0 34px 60px -26px rgba(0, 0, 0, 0.5); border-bottom: 10px solid #f58220; transition: transform .3s ease, box-shadow .3s ease; }
.tarifas-operador:hover { transform: translateY(-6px) rotate(-.6deg); box-shadow: 0 40px 70px -26px rgba(0, 0, 0, 0.6); }
.tarifas-info { background: #fff; border-radius: 30px; padding: 28px; box-shadow: 0 20px 36px -22px rgba(0, 0, 0, 0.5); transition: transform .25s ease, box-shadow .25s ease; }
.tarifas-info:hover { transform: translateY(-6px); box-shadow: 0 28px 44px -22px rgba(0, 0, 0, 0.6); }
@media (prefers-reduced-motion: reduce) {
  .norma-tile, .impact-card { transition: none; }
  .norma-tile:hover, .impact-card:hover { transform: none; }
  .tarifas-blob { animation: none; }
  .periodo-pill { transition: none; }
  .periodo-pill:hover { transform: none; }
  .impacto-panel { animation: none; }
  .tarifas-btn, .tarifas-operador, .tarifas-info { transition: none; }
  .tarifas-btn:hover, .tarifas-operador:hover, .tarifas-info:hover { transform: none; }
}`;
const ESTILOS_RUTAS = `
.asr-routes { --v9:#0d3b22; --v7:#1b7a3d; --lima:#8cc63f; --o5:#f58220; --o2:#ffd6a8; --papel:#fffaf1; position:relative; isolation:isolate; overflow:hidden; color:var(--v9); background:linear-gradient(160deg,#f58220 0%,#ff9a45 100%); padding:clamp(110px,12vw,170px) 0 clamp(120px,13vw,180px); font-family:'Nunito',system-ui,sans-serif; }
.asr-routes * { box-sizing:border-box; }
/* Ondas arriba y abajo, en el color del papel de la página */
.asr-routes::before,.asr-routes::after { content:''; position:absolute; left:0; right:0; height:clamp(44px,6.4vw,92px); background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 80' preserveAspectRatio='none'%3E%3Cpath d='M0 80V46C120 14 240 0 360 14c160 18 240 62 420 60 200-2 280-58 460-62 80-2 140 8 200 24V80Z' fill='%23fffaf1'/%3E%3C/svg%3E") center/100% 100% no-repeat; z-index:2; pointer-events:none; }
.asr-routes::before { top:-1px; transform:scaleY(-1); }
.asr-routes::after { bottom:-1px; }
.asr-routes .asr-wrap { position:relative; z-index:1; max-width:1240px; margin:auto; padding:0 24px; }
.asr-routes .asr-heading { display:grid; grid-template-columns:1.2fr .8fr; gap:48px; align-items:end; margin-bottom:54px; }
.asr-routes .asr-kicker { display:inline-block; margin-bottom:22px; padding:7px 14px; border-radius:999px; background:var(--v9); color:var(--o2); font-size:.76rem; letter-spacing:.12em; font-weight:800; text-transform:uppercase; }
.asr-routes h2 { margin:0; max-width:14ch; font-family:'Bricolage Grotesque','Nunito',sans-serif; font-weight:800; font-size:clamp(2.6rem,5.8vw,4.8rem); line-height:1; letter-spacing:-.035em; color:var(--v9); }
.asr-routes h2 span { color:var(--o2); background:var(--v9); padding:0 .16em; border-radius:.18em; -webkit-box-decoration-break:clone; box-decoration-break:clone; line-height:1.18; }
.asr-routes .asr-intro { max-width:400px; margin:0 0 22px; color:var(--v9); font-size:1.12rem; font-weight:600; line-height:1.75; }
.asr-routes .asr-link { display:inline-flex; align-items:center; gap:14px; padding:8px 26px 8px 8px; border-radius:999px; background:var(--v9); text-decoration:none; font-weight:800; color:#fff; transition:transform .2s, background-color .2s; }
.asr-routes .asr-link:hover { transform:translateY(-3px); background:#000; }
.asr-routes .asr-link i { width:44px; height:44px; display:grid; place-items:center; background:var(--lima); color:var(--v9); border-radius:50%; transition:transform .25s; }
.asr-routes .asr-link:hover i { transform:rotate(45deg); }
/* Banner ancho con el mapa y dos tarjetas debajo */
.asr-routes .asr-composition { display:grid; grid-template-columns:1fr 1fr; gap:22px; }
.asr-routes .asr-feature { grid-column:1 / -1; position:relative; min-height:420px; overflow:hidden; border-radius:48px; background:var(--v9); border:8px solid #fff; box-shadow:0 40px 60px -34px rgba(13,59,34,.8); }
.asr-routes .asr-feature img { width:100%; height:100%; position:absolute; inset:0; object-fit:cover; transition:transform .5s; }
.asr-routes .asr-feature:hover img { transform:scale(1.04); }
.asr-routes .asr-feature:after { content:''; position:absolute; inset:0; background:linear-gradient(0deg,rgba(13,59,34,.92),rgba(13,59,34,.1) 70%); }
.asr-routes .asr-feature-content { position:absolute; z-index:1; bottom:34px; left:clamp(26px,5vw,56px); right:28px; color:#fff; }
.asr-routes .asr-feature-content strong { display:block; font:800 clamp(1.8rem,3.4vw,2.8rem) 'Bricolage Grotesque','Nunito',sans-serif; letter-spacing:-.025em; margin-bottom:8px; }
.asr-routes .asr-feature-content p { margin:0; max-width:460px; line-height:1.65; color:var(--o2); font-weight:600; }
.asr-routes .asr-panel { background:var(--v9); border-radius:36px; padding:32px; color:#fff; display:flex; flex-direction:column; justify-content:space-between; gap:24px; min-height:220px; border-bottom:10px solid var(--lima); }
.asr-routes .asr-panel svg { color:var(--o5); }
.asr-routes .asr-panel strong { font:800 1.9rem 'Bricolage Grotesque','Nunito',sans-serif; letter-spacing:-.02em; display:block; margin:14px 0 8px; }
.asr-routes .asr-panel p { margin:0; color:rgba(255,255,255,.88); line-height:1.65; }
.asr-routes .asr-mini { background:#fff; border-radius:36px; padding:32px; border-bottom:10px solid var(--v9); }
.asr-routes .asr-mini strong { font:800 1.6rem 'Bricolage Grotesque','Nunito',sans-serif; letter-spacing:-.02em; color:var(--v9); }
.asr-routes .asr-mini p { color:#4a5a4c; line-height:1.65; margin:10px 0 18px; }
.asr-routes .asr-tags { display:flex; gap:8px; flex-wrap:wrap; }
.asr-routes .asr-tags span { padding:8px 14px; background:#e3f2cf; border-radius:999px; color:#14532d; font-size:.82rem; font-weight:800; }
@media(max-width:800px){ .asr-routes .asr-heading,.asr-routes .asr-composition {grid-template-columns:1fr;} .asr-routes .asr-feature {min-height:340px;} .asr-routes .asr-intro{max-width:650px;} }
@media(prefers-reduced-motion:reduce){.asr-routes .asr-feature img,.asr-routes .asr-link i,.asr-routes .asr-link{transition:none!important;transform:none!important;}}
`;
const ESTILOS_LAYOUT = `
.routesandrates-redesign { --v9:#0d3b22; --v8:#145a32; --v7:#1b7a3d; --v1:#e3f2cf; --lima:#8cc63f; --o5:#f58220; --o7:#c2560b; --o1:#ffe9d1; --papel:#fffaf1; --linea:#f1e4cc; font-family:'Nunito',system-ui,sans-serif; background:var(--papel); }
.routesandrates-redesign .page-rail { width:auto; max-width:1240px; margin:0 auto; padding-left:24px; padding-right:24px; }
.routesandrates-redesign h2,.routesandrates-redesign h3 { letter-spacing:-.02em!important; }
/* Fondos de sección: todos en papel para que las ondas encajen */
.routesandrates-redesign #portafolio,.routesandrates-redesign #labor-social,.routesandrates-redesign #macrorrutas,.routesandrates-redesign #reporte-toneladas,.routesandrates-redesign #normatividad { background:var(--papel)!important; padding-top:clamp(64px,8vw,104px)!important; padding-bottom:clamp(64px,8vw,104px)!important; }
/* Encabezados: alineados a la izquierda, con título grande */
.routesandrates-redesign :is(#portafolio,#labor-social,#macrorrutas,#normatividad) .page-rail>div:first-child { text-align:left!important; max-width:860px; }
.routesandrates-redesign :is(#portafolio,#labor-social,#macrorrutas,#normatividad) .page-rail>div:first-child>div { justify-content:flex-start!important; }
.routesandrates-redesign :is(#portafolio,#labor-social,#macrorrutas,#normatividad) .page-rail>div:first-child p { margin-left:0!important; color:#4a5a4c!important; font-size:1.12rem!important; line-height:1.75!important; }
.routesandrates-redesign :is(#portafolio,#labor-social,#macrorrutas,#normatividad,#reporte-toneladas) h2 { font-family:'Bricolage Grotesque','Nunito',sans-serif!important; font-weight:800!important; font-size:clamp(2.4rem,5vw,4.2rem)!important; line-height:1!important; letter-spacing:-.035em!important; color:var(--v9)!important; }
/* Reporte de toneladas */
.routesandrates-redesign #reporte-toneladas .page-rail { text-align:left!important; }
.routesandrates-redesign #reporte-toneladas .page-rail>div:not(.impacto-panel) { justify-content:flex-start!important; }
.routesandrates-redesign #reporte-toneladas .page-rail>p { margin-left:0!important; color:#4a5a4c!important; font-size:1.1rem!important; line-height:1.75!important; }
/* PORTAFOLIO: cuatro tarjetas en fila */
.routesandrates-redesign #portafolio .page-rail>div:nth-child(2) { grid-template-columns:repeat(4,minmax(0,1fr))!important; gap:20px!important; }
.routesandrates-redesign #portafolio article { border-radius:34px!important; border:2px solid var(--linea)!important; box-shadow:0 22px 36px -28px rgba(13,59,34,.5)!important; transition:transform .3s cubic-bezier(.16,1,.3,1),box-shadow .3s ease!important; }
.routesandrates-redesign #portafolio article:hover { transform:translateY(-8px); box-shadow:0 32px 44px -26px rgba(13,59,34,.55)!important; }
.routesandrates-redesign #portafolio article>div:first-child { height:12px!important; }
.routesandrates-redesign #portafolio article>div:nth-child(2) { padding:28px 24px 30px!important; }
.routesandrates-redesign #portafolio article h3 { font-family:'Bricolage Grotesque','Nunito',sans-serif!important; font-weight:800!important; font-size:1.4rem!important; line-height:1.15!important; color:var(--v9)!important; }
/* LABOR SOCIAL: filas en zigzag, imagen a un lado y texto al otro */
.routesandrates-redesign #labor-social .page-rail>div:nth-child(2) { display:flex!important; flex-direction:column!important; gap:28px!important; }
.routesandrates-redesign #labor-social article { display:grid!important; grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr); border-radius:48px!important; overflow:hidden!important; border:2px solid var(--linea)!important; background:#fff!important; box-shadow:0 28px 44px -32px rgba(13,59,34,.55)!important; }
.routesandrates-redesign #labor-social article:nth-child(even)>:first-child { order:2; }
.routesandrates-redesign #labor-social article>div:first-child { height:auto!important; min-height:320px; position:relative!important; background:var(--v1)!important; }
.routesandrates-redesign #labor-social article>div:first-child img { position:absolute!important; inset:0; width:100%!important; height:100%!important; object-fit:cover; }
.routesandrates-redesign #labor-social article>div:nth-child(2) { padding:clamp(28px,4vw,56px)!important; align-self:center; }
.routesandrates-redesign #labor-social article h3 { font-family:'Bricolage Grotesque','Nunito',sans-serif!important; font-weight:800!important; font-size:clamp(1.6rem,2.6vw,2.2rem)!important; line-height:1.1!important; color:var(--v9)!important; }
.routesandrates-redesign #labor-social article p { font-size:1.05rem!important; line-height:1.7!important; }
/* MACRORRUTAS: tres tarjetas en fila y el plano a todo el ancho */
.routesandrates-redesign #macrorrutas .page-rail>div:nth-child(2) { display:flex!important; flex-direction:column!important; align-items:stretch!important; gap:28px!important; }
.routesandrates-redesign #macrorrutas .page-rail>div:nth-child(2)>div:first-child { display:grid!important; grid-template-columns:repeat(3,minmax(0,1fr)); gap:22px!important; }
.routesandrates-redesign #macrorrutas .page-rail>div:nth-child(2)>div:nth-child(2) { border-radius:40px!important; padding:clamp(22px,3vw,36px)!important; }
.routesandrates-redesign #macrorrutas article { border-radius:34px!important; border:2px solid var(--linea)!important; box-shadow:0 22px 36px -28px rgba(13,59,34,.5)!important; }
.routesandrates-redesign #macrorrutas .page-rail>div:nth-child(3) { border-radius:36px!important; }
/* TARIFAS: banda verde con ondas */
.routesandrates-redesign #tarifas { background:linear-gradient(165deg,#0d3b22 0%,#145a32 55%,#1b7a3d 100%)!important; padding-top:clamp(120px,13vw,180px)!important; padding-bottom:clamp(120px,13vw,180px)!important; }
.routesandrates-redesign #tarifas::before,.routesandrates-redesign #tarifas::after { content:''; position:absolute; left:0; right:0; height:clamp(44px,6.4vw,92px); background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 80' preserveAspectRatio='none'%3E%3Cpath d='M0 80V46C120 14 240 0 360 14c160 18 240 62 420 60 200-2 280-58 460-62 80-2 140 8 200 24V80Z' fill='%23fffaf1'/%3E%3C/svg%3E") center/100% 100% no-repeat; z-index:2; pointer-events:none; }
.routesandrates-redesign #tarifas::before { top:-1px; transform:scaleY(-1); }
.routesandrates-redesign #tarifas::after { bottom:-1px; }
.routesandrates-redesign #tarifas h2 { font-family:'Bricolage Grotesque','Nunito',sans-serif!important; font-weight:800!important; font-size:clamp(2.4rem,5vw,4.2rem)!important; line-height:1!important; letter-spacing:-.035em!important; color:#fff!important; }
.routesandrates-redesign #tarifas h2 span { color:var(--o5)!important; }
.routesandrates-redesign #tarifas h3 { font-family:'Bricolage Grotesque','Nunito',sans-serif!important; font-weight:800!important; color:var(--v9)!important; }
/* NORMATIVIDAD */
.routesandrates-redesign #normatividad article { border-radius:34px!important; border:2px solid var(--linea)!important; box-shadow:0 22px 36px -28px rgba(13,59,34,.5)!important; }
.routesandrates-redesign button:focus-visible,.routesandrates-redesign a:focus-visible { outline:3px solid #f58220; outline-offset:3px; }
@media(max-width:1080px){ .routesandrates-redesign #portafolio .page-rail>div:nth-child(2) { grid-template-columns:repeat(2,minmax(0,1fr))!important; } .routesandrates-redesign #macrorrutas .page-rail>div:nth-child(2)>div:first-child { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media(max-width:760px){ .routesandrates-redesign #portafolio .page-rail>div:nth-child(2),.routesandrates-redesign #macrorrutas .page-rail>div:nth-child(2)>div:first-child { grid-template-columns:1fr!important; } .routesandrates-redesign #labor-social article { grid-template-columns:1fr; border-radius:34px!important; } .routesandrates-redesign #labor-social article:nth-child(even)>:first-child { order:0; } .routesandrates-redesign #labor-social article>div:first-child { min-height:240px; } }
@media(prefers-reduced-motion:reduce){ .routesandrates-redesign #portafolio article { transition:none!important; } .routesandrates-redesign #portafolio article:hover { transform:none; } }
`;
function RutasFrecuencias() {
  return (
    <section className="asr-routes" id="rutas" aria-labelledby="rutas-titulo">
      <style>{ESTILOS_RUTAS}</style>
      <div className="asr-wrap">
        <div className="asr-heading">
          <div>
            <span className="asr-kicker">Rutas y horarios · Montería</span>
            <h2 id="rutas-titulo">Cada recorrido. <span>Una oportunidad de transformar.</span></h2>
          </div>
          <div>
            <p className="asr-intro">Coordinamos la recolección de materiales aprovechables en Montería, conectando barrios, recuperadores y comunidades.</p>
            <a href="#macrorrutas" className="asr-link"><i aria-hidden="true"><ArrowUpRight size={21}/></i> Explorar rutas y horarios</a>
          </div>
        </div>
        <div className="asr-composition">
          <div className="asr-feature">
            <img src="https://yey10.github.io/ARC/ASOREDC/FOTOS LABOR SOCIAL/mapa2.png" alt="Mapa de las macrorrutas de recolección de Montería" loading="lazy" />
            <div className="asr-feature-content"><strong>Montería en movimiento</strong><p>Conoce los sectores que recorremos y descubre qué día pasa la recolección por tu barrio.</p></div>
          </div>
          <div className="asr-panel"><Route size={32} aria-hidden="true"/><div><strong>{MACRORRUTAS.length} macrorrutas</strong><p>Recorridos organizados por zonas, con horarios y barrios detallados.</p></div></div>
          <div className="asr-mini"><strong>Encuentra tu barrio</strong><p>Consulta el día de recolección y el listado completo de barrios.</p><div className="asr-tags">{DIAS_RECOLECCION.map(d => <span key={d}>{d}</span>)}</div></div>
        </div>
      </div>
    </section>
  );
}
function PortafolioServicios() {
  return (
    <section
      id="portafolio"
      aria-labelledby="portafolio-titulo"
      style={{ padding: "5rem 0", backgroundColor: "#fffaf1" }}
    >
      <div className="page-rail">
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "12px",
            }}
          >
            <span className="pulse-badge">
              <Sparkles size={14} /> PORTAFOLIO DE SERVICIOS
            </span>
          </div>
          <h2
            id="portafolio-titulo"
            style={{
              fontSize: "clamp(1.94rem, 4vw, 2.46rem)",
              margin: "0 0 1rem",
              color: "#11321f",
              fontFamily: FUENTE_TITULOS,
              letterSpacing: "0.02em",
            }}
          >
            Soluciones integrales para la gestión y aprovechamiento de residuos
          </h2>
          <p
            style={{
              color: "#4a5a4c",
              maxWidth: 680,
              margin: "0 auto",
              lineHeight: 1.7,
              fontSize: "1.05rem",
            }}
          >
            Servicios orientados a la recolección, aprovechamiento y educación
            ambiental diseñados para organizaciones, constructoras y comunidades
            comprometidas con el planeta.
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 24,
          }}
        >
          {SERVICIOS.map((item) => (
            <article
              key={item.id}
              style={{
                ...card,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ height: 6, background: item.color }} />
              <div
                style={{
                  padding: "30px 24px",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 12,
                    background: `${item.color}15`,
                    color: item.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    boxShadow: `0 8px 16px -4px ${item.color}25`,
                  }}
                >
                  {item.icono}
                </div>
                <h3
                  style={{
                    margin: "0 0 12px",
                    color: "#11321f",
                    fontSize: "1.25rem",
                    lineHeight: 1.3,
                    fontWeight: 700,
                  }}
                >
                  {item.titulo}
                </h3>
                
                {/* Lista con saltos de línea reales */}
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "1.2rem",
                    color: "#4a5a4c",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px", // Espacio opcional entre cada viñeta
                  }}
                >
                  {item.descripcion.map((texto, index) => (
                    <li key={index}>{texto}</li>
                  ))}
                </ul>

              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function LaborSocial() {
  return (
    <section
      id="labor-social"
      aria-labelledby="labor-titulo"
      style={{ padding: "5rem 0", backgroundColor: "#ffffff" }}
    >
      <div className="page-rail">
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "12px",
            }}
          >
            <span
              className="pulse-badge"
              style={{
                background: "rgba(232, 101, 15, 0.1)",
                color: "#c2560b",
                borderColor: "rgba(232, 101, 15, 0.2)",
              }}
            >
              <HeartHandshake size={14} /> ACTIVIDADES DE SENSIBILIZACIÓN
            </span>
          </div>
          <h2
            id="labor-titulo"
            style={{
              fontSize: "clamp(1.94rem, 4vw, 2.46rem)",
              margin: "0 0 1rem",
              color: "#11321f",
              fontFamily: FUENTE_TITULOS,
              letterSpacing: "0.02em",
            }}
          >
            Nuestro trabajo también transforma comunidades.
          </h2>
          <p
            style={{
              color: "#4a5a4c",
              maxWidth: 680,
              margin: "0 auto",
              lineHeight: 1.7,
              fontSize: "1.05rem",
            }}
          >
            Acciones reales que fortalecen la labor de los recuperadores de
            oficio y promueven una cultura activa de separación en la fuente.
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {LABOR_SOCIAL.map((item) => (
            <article
              key={item.id}
              style={{
                ...card,
                overflow: "hidden",
                padding: 0,
                background: "linear-gradient(145deg, #ffffff 0%, #fdf3e3 100%)",
                borderColor: "rgba(232, 101, 15, 0.15)",
              }}
            >
              {/* Imagen */}
              <div
                style={{
                  width: "100%",
                  height: 220,
                  overflow: "hidden",
                  background: "#f1e4cc",
                  position: "relative",
                }}
              >
                <img
                  src={item.imagen}
                  alt={item.titulo}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                {/* Capa decorativa */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(232, 101, 15,0.35), transparent 55%)",
                    pointerEvents: "none",
                  }}
                />
              </div>
              {/* Contenido */}
              <div style={{ padding: "28px 28px 32px" }}>
                <div
                  aria-hidden="true"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 12,
                    background: "rgba(232, 101, 15, 0.1)",
                    color: "#c2560b",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 20,
                    boxShadow: "0 8px 16px -4px rgba(232, 101, 15, 0.15)",
                  }}
                >
                  {item.icono}
                </div>
                <h3
                  style={{
                    margin: "0 0 12px",
                    color: "#11321f",
                    fontSize: "1.25rem",
                    lineHeight: 1.3,
                    fontWeight: 700,
                  }}
                >
                  {item.titulo}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "#4a5a4c",
                    fontSize: "0.95rem",
                    lineHeight: 1.6,
                  }}
                >
                  {item.descripcion}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function RutaCard({ ruta }: { ruta: Macrorruta }) {
  const [expandido, setExpandido] = useState<boolean>(false);
  const hayMas = ruta.barrios.length > 6;
  const visibles = expandido ? ruta.barrios : ruta.barrios.slice(0, 6);
  return (
    <article style={{ ...card, overflow: "hidden" }}>
      <div
        style={{
          background: `linear-gradient(135deg, ${ruta.color}, #11321f)`,
          color: "#fff",
          padding: "18px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div>
          <span
            style={{
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontSize: "0.7rem",
              opacity: 0.85,
              fontWeight: 700,
            }}
          >
            Macro ruta
          </span>
          <h3
            style={{
              margin: "2px 0 0",
              fontSize: "1.19rem",
              textTransform: "uppercase",
              fontFamily: FUENTE_TITULOS,
              letterSpacing: "0.03em",
            }}
          >
            {ruta.nombre}
          </h3>
        </div>
        <span
          style={{
            background: "rgba(255,255,255,0.2)",
            padding: "6px 12px",
            borderRadius: 14,
            fontSize: "0.8rem",
            fontWeight: 600,
            whiteSpace: "nowrap",
            backdropFilter: "blur(4px)",
          }}
        >
          {ruta.dia}
        </span>
      </div>
      <div style={{ padding: 24 }}>
        <div
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 16,
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              background: `${ruta.color}15`,
              padding: 8,
              borderRadius: 10,
              color: ruta.color,
            }}
          >
            <Calendar size={18} aria-hidden="true" />
          </div>
          <div>
            <strong style={label}>Día de recolección</strong>
            <span
              style={{ color: "#11321f", fontWeight: 600, fontSize: "0.95rem" }}
            >
              {ruta.dia}
            </span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 12,
            marginBottom: 20,
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              background: `${ruta.color}15`,
              padding: 8,
              borderRadius: 10,
              color: ruta.color,
            }}
          >
            <Clock3 size={18} aria-hidden="true" />
          </div>
          <div>
            <strong style={label}>Horario</strong>
            <span
              style={{ color: "#11321f", fontWeight: 700, fontSize: "1.05rem" }}
            >
              {ruta.horario}
            </span>
          </div>
        </div>
        <div style={{ borderTop: "1px solid #fbf1e0", paddingTop: 16 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <strong style={label}>Barrios cubiertos</strong>
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                background: "#fbf1e0",
                padding: "2px 8px",
                borderRadius: 6,
                color: "#4a5a4c",
              }}
            >
              {ruta.barrios.length} total
            </span>
          </div>
          {ruta.barrios.length > 0 ? (
            <p
              style={{
                fontSize: "0.9rem",
                color: "#4a5a4c",
                margin: 0,
                lineHeight: 1.5,
              }}
            >
              {visibles.join(", ")}
              {!expandido && hayMas ? "…" : ""}
            </p>
          ) : (
            <p style={{ fontSize: "0.9rem", color: "#9aa89b", margin: 0 }}>
              Listado de barrios próximamente.
            </p>
          )}
          {hayMas && (
            <button
              type="button"
              onClick={() => setExpandido((v) => !v)}
              aria-expanded={expandido}
              style={{
                background: "none",
                border: 0,
                padding: 0,
                marginTop: 10,
                color: "#1b7a3d",
                fontSize: "0.85rem",
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              {expandido
                ? "Ver menos barrios"
                : `Ver todos (${ruta.barrios.length})`}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
function MapaPlaceholder() {
  return MAPA_SRC ? (
    <img
      src={MAPA_SRC}
      alt="Plano de macrorrutas de recolección en Montería, Córdoba"
      style={{ width: "100%", height: "100%", objectFit: "contain" }}
    />
  ) : (
    <div style={{ textAlign: "center", color: "#6b7a6c" }}>
      <MapPin
        size={48}
        style={{ opacity: 0.5, marginBottom: 8 }}
        aria-hidden="true"
      />
      <p style={{ margin: 0, fontWeight: 600 }}>Plano de macrorrutas</p>
      <small style={{ color: "#9aa89b" }}>Montería, Córdoba</small>
    </div>
  );
}
function useModalBehavior(onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
}
function MapaModal({ onClose }: { onClose: () => void }) {
  useModalBehavior(onClose);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Plano de macrorrutas ampliado"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(17, 50, 31, 0.8)",
        backdropFilter: "blur(6px)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          background: "#ffffff",
          borderRadius: 14,
          width: "min(1000px, 100%)",
          height: "min(85vh, 750px)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        }}
      >
        <div
          style={{
            padding: "16px 24px",
            borderBottom: "1px solid #f1e4cc",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#fffaf1",
          }}
        >
          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "1.1rem",
                color: "#11321f",
                fontWeight: 700,
              }}
            >
              Plano detallado de macrorrutas
            </h3>
            <span style={{ fontSize: "0.8rem", color: "#6b7a6c" }}>
              Montería, Córdoba
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            style={{
              background: "#ffffff",
              border: "1px solid #ecd9b5",
              borderRadius: 10,
              padding: 8,
              cursor: "pointer",
              display: "flex",
              color: "#34463a",
              transition: "background 0.2s",
            }}
          >
            <X size={18} />
          </button>
        </div>
        <div
          style={{
            flex: 1,
            background: "#fbf1e0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "auto",
            padding: 16,
          }}
        >
          <MapaPlaceholder />
        </div>
      </div>
    </div>
  );
}
function DocumentoModal({
  norma,
  onClose,
}: {
  norma: NormaDocumento;
  onClose: () => void;
}) {
  useModalBehavior(onClose);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={norma.titulo}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(17, 50, 31, 0.8)",
        backdropFilter: "blur(6px)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#ffffff",
          borderRadius: 16,
          width: "min(1000px, 100%)",
          height: "min(90vh, 850px)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            padding: "18px 24px",
            background: "#fffaf1",
            borderBottom: "1px solid #f1e4cc",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                color: COLOR_TIPO[norma.tipo],
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {norma.tipo} · Año {norma.anio}
            </span>
            <h3
              style={{
                margin: "2px 0 0",
                fontSize: "1.15rem",
                fontWeight: 700,
                color: "#11321f",
              }}
            >
              {norma.titulo}
            </h3>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {norma.src && (
              <a
                href={norma.src}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  border: "1px solid #ecd9b5",
                  borderRadius: 10,
                  padding: "8px 16px",
                  fontSize: "0.85rem",
                  color: "#34463a",
                  background: "#ffffff",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                Abrir externamente <ArrowUpRight size={14} />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              style={{
                background: "#ffffff",
                border: "1px solid #ecd9b5",
                borderRadius: 10,
                padding: 8,
                cursor: "pointer",
                display: "flex",
                color: "#34463a",
              }}
            >
              <X size={18} />
            </button>
          </div>
        </header>
        <div
          style={{
            flex: 1,
            background: "#fbf1e0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {norma.src ? (
            <iframe
              src={`${norma.src}#view=FitH`}
              title={norma.titulo}
              style={{ width: "100%", height: "100%", border: 0 }}
            />
          ) : (
            <div style={{ textAlign: "center", color: "#6b7a6c", padding: 20 }}>
              <FileText
                size={48}
                style={{ opacity: 0.5, marginBottom: 12 }}
                aria-hidden="true"
              />
              <p style={{ margin: 0, fontWeight: 600, fontSize: "1.05rem" }}>
                Este documento estará disponible próximamente.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
function NormativaPanel({
  onSelect,
}: {
  onSelect: (n: NormaDocumento) => void;
}) {
  return (
    <div
      style={{
        marginTop: 50,
        background: "linear-gradient(135deg, #1b7a3d 0%, #0d3b22 100%)",
        borderRadius: 20,
        padding: "clamp(32px, 5vw, 56px)",
        boxShadow: "0 25px 50px -12px rgba(27, 122, 61, 0.25)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          marginBottom: 16,
          flexWrap: "wrap",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: "rgba(255,255,255,0.2)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            backdropFilter: "blur(6px)",
          }}
        >
          <BookOpenCheck size={30} />
        </span>
        <div>
          <span
            style={{
              fontSize: "0.8rem",
              color: "#f1e4cc",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              fontWeight: 700,
            }}
          >
            Marco Legal
          </span>
          <h3
            style={{
              margin: 0,
              fontFamily: FUENTE_TITULOS,
              color: "#fff",
              fontSize: "clamp(1.76rem, 3.5vw, 2.29rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "0.02em",
            }}
          >
            Normativa aplicable al servicio
          </h3>
        </div>
      </div>
      <p
        style={{
          margin: "0 0 36px",
          color: "rgba(255,255,255,0.9)",
          fontSize: "1.1rem",
          lineHeight: 1.6,
          maxWidth: 640,
        }}
      >
        Leyes, decretos y resoluciones vigentes que regulan el aprovechamiento
        de residuos. Elige cualquier documento para leerlo de forma interactiva
        aquí mismo.
      </p>
      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 16,
        }}
      >
        {NORMAS.map((n) => (
          <li key={n.id} style={{ display: "flex" }}>
            <button
              type="button"
              className="norma-tile"
              onClick={() => onSelect(n)}
              aria-haspopup="dialog"
              aria-label={`Abrir ${n.titulo}`}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                textAlign: "left",
                cursor: "pointer",
                background: "#fff",
                border: 0,
                borderLeft: `6px solid ${COLOR_TIPO[n.tipo]}`,
                borderRadius: 12,
                padding: "20px 20px 20px 22px",
                boxShadow: "0 10px 25px -10px rgba(0,0,0,0.15)",
              }}
            >
              <span
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: COLOR_TIPO[n.tipo],
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  {n.tipo}
                </span>
                <span
                  style={{
                    fontFamily: FUENTE_TITULOS,
                    color: "#11321f",
                    fontSize: "1.58rem",
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "0.02em",
                  }}
                >
                  {n.numero}
                </span>
                <span
                  style={{
                    fontSize: "0.85rem",
                    color: "#6b7a6c",
                    fontWeight: 500,
                  }}
                >
                  Año {n.anio}
                </span>
              </span>
              <span
                className="norma-flecha"
                aria-hidden="true"
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "#fbf1e0",
                  color: "#c2560b",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all .2s ease",
                }}
              >
                <FileText size={20} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 24,
          marginTop: 32,
          color: "#fff",
          fontSize: "0.9rem",
          fontWeight: 600,
          background: "rgba(0,0,0,0.15)",
          padding: "16px 24px",
          borderRadius: 16,
          backdropFilter: "blur(6px)",
        }}
        aria-hidden="true"
      >
        <span style={{ opacity: 0.9 }}>Tipos de norma:</span>
        {(Object.keys(COLOR_TIPO) as TipoNorma[]).map((tipo) => (
          <span
            key={tipo}
            style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
          >
            <span
              style={{
                width: 24,
                height: 6,
                borderRadius: 3,
                background: COLOR_TIPO[tipo],
              }}
            />
            {tipo}
          </span>
        ))}
      </div>
    </div>
  );
}
function DocumentoCard({ doc }: { doc: Documento }) {
  return (
    <article
      style={{
        background: "#ffffff",
        border: "1px solid rgba(232, 101, 15, 0.15)",
        borderRadius: 16,
        boxShadow: "0 12px 30px -8px rgba(232, 101, 15, 0.08)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <header
        style={{
          background: "linear-gradient(135deg, #fff6e8 100%, #f5e6cc 0%)",
          padding: "18px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          borderBottom: "1px solid rgba(232, 101, 15, 0.1)",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "1.05rem",
            fontWeight: 700,
            color: "#0d3b22",
            fontFamily: FUENTE_TITULOS,
            letterSpacing: "0.02em",
          }}
        >
          {doc.titulo}
        </h3>
        <span
          style={{
            fontSize: "0.8rem",
            color: "#c2560b",
            whiteSpace: "nowrap",
            fontWeight: 700,
            background: "#ffffff",
            padding: "4px 10px",
            borderRadius: 12,
            boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
          }}
        >
          {doc.paginas} págs
        </span>
      </header>
      <div
        style={{
          padding: "24px 20px",
          display: "flex",
          justifyContent: "center",
          flex: 1,
          background: "#fffcf6",
        }}
      >
        {doc.pdfSrc ? (
          <iframe
            src={`${doc.pdfSrc}#toolbar=0&navpanes=0&view=FitH`}
            title={`Vista previa: ${doc.titulo}`}
            loading="lazy"
            style={{
              width: "100%",
              maxWidth: 420,
              height: 360,
              border: "1px solid #ecd9b5",
              borderRadius: 16,
              background: "#fff",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          />
        ) : (
          <div
            aria-hidden="true"
            style={{
              width: "100%",
              maxWidth: 290,
              background: "#fff",
              border: "1px solid #ecd9b5",
              borderRadius: 16,
              padding: "24px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 12,
                alignItems: "flex-start",
                marginBottom: 20,
              }}
            >
              <FileText
                size={20}
                color="#c2560b"
                style={{ marginTop: 2, flexShrink: 0 }}
              />
              <strong
                style={{
                  fontFamily: FUENTE_TITULOS,
                  fontSize: "1.15rem",
                  lineHeight: 1.3,
                  color: "#c2560b",
                }}
              >
                {doc.titulo}
              </strong>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {ANCHOS_PREVIEW.map((w, i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    height: 6,
                    width: w,
                    borderRadius: 3,
                    background: "#fbf1e0",
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      <footer
        style={{
          borderTop: "1px solid #fbf1e0",
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "#ffffff",
        }}
      >
        <span
          style={{ fontSize: "0.85rem", color: "#6b7a6c", fontWeight: 600 }}
        >
          Formato {doc.formato}
        </span>
        <a
          href={doc.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir documento: ${doc.titulo}`}
          style={{
            border: "1px solid #ecd9b5",
            borderRadius: 10,
            padding: "8px 18px",
            fontSize: "0.85rem",
            color: "#c2560b",
            background: "#ffffff",
            textDecoration: "none",
            fontWeight: 700,
            transition: "all 0.2s",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          Abrir documento <ArrowUpRight size={15} />
        </a>
      </footer>
    </article>
  );
}
/* Impacto ambiental: toneladas por año y por mes */
function ImpactoAmbiental() {
  const ultimoAnio = ANIOS[ANIOS.length - 1];
  const [anio, setAnio] = useState<string>(ultimoAnio);
  const [mes, setMes] = useState<string>(() => {
    const lista = TONELADAS_POR_ANIO[ultimoAnio];
    return lista[lista.length - 1].mes;
  });
  const periodos = TONELADAS_POR_ANIO[anio];
  const actual =
    periodos.find((p) => p.mes === mes) ?? periodos[periodos.length - 1];
  const elegirAnio = (a: string) => {
    setAnio(a);
    const lista = TONELADAS_POR_ANIO[a];
    setMes(lista[lista.length - 1].mes);
  };
  return (
    <section
      className="tonnage-section"
      id="reporte-toneladas"
      style={{
        padding: "6rem 0",
        background: "linear-gradient(180deg, #fffaf1 0%, #e3f2cf 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "400px",
          height: "400px",
          background: "rgba(27, 122, 61, 0.05)",
          borderRadius: "50%",
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "-100px",
          width: "400px",
          height: "400px",
          background: "rgba(232, 101, 15, 0.04)",
          borderRadius: "50%",
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
      />
      <div
        className="page-rail"
        style={{ textAlign: "center", position: "relative", zIndex: 1 }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "16px",
          }}
        >
          <span className="pulse-badge">
            <Leaf size={15} /> IMPACTO AMBIENTAL VIVO
          </span>
        </div>
        <h2
          style={{
            fontSize: "clamp(2.11rem, 4.5vw, 2.82rem)",
            margin: "0 0 1rem",
            color: "#11321f",
            fontFamily: FUENTE_TITULOS,
            letterSpacing: "0.02em",
            lineHeight: 1.15,
          }}
        >
          Toneladas que se convierten en vida y futuro
        </h2>
        <p
          style={{
            color: "#4a5a4c",
            maxWidth: 700,
            margin: "0 auto 2.5rem",
            fontSize: "1.1rem",
            lineHeight: 1.7,
          }}
        >
          Cada kilogramo recuperado representa un respiro para nuestros
          ecosistemas en Montería. Elige el año y el mes para conocer el balance
          del material aprovechado frente al rechazo.
        </p>
        {/* Selector de año */}
        <div
          role="group"
          aria-label="Año"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            marginBottom: 16,
            flexWrap: "wrap",
          }}
        >
          {ANIOS.map((a) => (
            <button
              key={a}
              type="button"
              className="periodo-pill"
              aria-pressed={a === anio}
              onClick={() => elegirAnio(a)}
            >
              {a}
            </button>
          ))}
        </div>
        {/* Selector de mes */}
        <div
          role="group"
          aria-label={`Meses de ${anio}`}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 10,
            marginBottom: "3rem",
            flexWrap: "wrap",
          }}
        >
          {periodos.map((p) => (
            <button
              key={p.mes}
              type="button"
              className="periodo-pill"
              aria-pressed={p.mes === actual.mes}
              aria-label={`${MESES_COMPLETOS[p.mes] ?? p.mes} de ${anio}`}
              onClick={() => setMes(p.mes)}
            >
              {p.mes}
            </button>
          ))}
        </div>
        {/* Contenido del periodo elegido */}
        <div key={`${anio}-${actual.mes}`} className="impacto-panel">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "24px",
              textAlign: "left",
            }}
          >
            {MATERIALES.map(({ id, nombre, Icono }) => {
              const dato = actual.materiales[id];
              if (!dato) return null;
              const aprov = aNumero(dato.aprovechadas);
              const rech = aNumero(dato.rechazo);
              const pct = (aprov / (aprov + rech)) * 100;
              return (
                <div key={id} className="impact-card">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "18px",
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        background: "rgba(27, 122, 61, 0.12)",
                        color: "#1b7a3d",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 8px 16px -4px rgba(27, 122, 61, 0.2)",
                      }}
                    >
                      <Icono size={28} strokeWidth={2} aria-hidden="true" />
                    </div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "#1b7a3d",
                        background: "rgba(27, 122, 61, 0.1)",
                        padding: "4px 10px",
                        borderRadius: 14,
                      }}
                    >
                      <TrendingUp size={12} aria-hidden="true" />{" "}
                      {formatoPct(pct)} % aprovechado
                    </span>
                  </div>
                  <h3
                    style={{
                      margin: "0 0 12px",
                      color: "#11321f",
                      fontSize: "1.14rem",
                      fontFamily: FUENTE_TITULOS,
                      letterSpacing: "0.02em",
                    }}
                  >
                    {nombre}
                  </h3>
                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: 16,
                      padding: "16px 18px",
                      border: "1px solid rgba(27, 122, 61, 0.15)",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        marginBottom: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.85rem",
                          color: "#6b7a6c",
                          fontWeight: 600,
                        }}
                      >
                        Aprovechadas
                      </span>
                      <span
                        style={{
                          fontSize: "1.19rem",
                          fontWeight: 800,
                          color: "#1b7a3d",
                          fontFamily: FUENTE_TITULOS,
                          letterSpacing: "0.02em",
                        }}
                      >
                        {dato.aprovechadas} T
                      </span>
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: "8px",
                        background: "#f1e4cc",
                        borderRadius: 4,
                        overflow: "hidden",
                        marginBottom: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: `${pct}%`,
                          height: "100%",
                          background:
                            "linear-gradient(90deg, #1b7a3d, #1b7a3d)",
                          borderRadius: 4,
                          transition: "width .4s ease",
                        }}
                      />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        borderTop: "1px solid #fbf1e0",
                        paddingTop: "10px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.8rem",
                          color: "#6b7a6c",
                          fontWeight: 600,
                        }}
                      >
                        Material de rechazo
                      </span>
                      <span
                        style={{
                          fontSize: "0.9rem",
                          fontWeight: 700,
                          color: "#dc2626",
                          background: "rgba(220, 38, 38, 0.08)",
                          padding: "2px 8px",
                          borderRadius: 6,
                        }}
                      >
                        {dato.rechazo} T
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Total transportado */}
          <div
            style={{
              marginTop: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              flexWrap: "wrap",
              background: "linear-gradient(120deg, #1b7a3d 0%, #145a32 55%, #0d3b22 100%)",
              borderRadius: 18,
              padding: "clamp(24px, 4vw, 36px)",
              boxShadow: "0 25px 50px -16px rgba(27, 122, 61, 0.45)",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 72,
                height: 72,
                borderRadius: 14,
                background: "rgba(255,255,255,0.2)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(6px)",
              }}
            >
              <Truck size={36} />
            </span>
            <div style={{ textAlign: "left" }}>
              <span
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                Total de toneladas transportadas ·{" "}
                {MESES_COMPLETOS[actual.mes] ?? actual.mes} {anio}
              </span>
              <span
                style={{
                  display: "block",
                  fontFamily: FUENTE_TITULOS,
                  fontSize: "clamp(2.64rem, 7vw, 4.05rem)",
                  fontWeight: 800,
                  lineHeight: 1,
                  color: "#fff",
                }}
              >
                {actual.total}{" "}
                <span
                  style={{
                    fontSize: "0.45em",
                    fontWeight: 700,
                    color: "#ffd6a8",
                  }}
                >
                  T
                </span>
              </span>
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: "3.5rem",
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            background: "#ffffff",
            padding: "16px 28px",
            borderRadius: 14,
            boxShadow: "0 10px 30px -5px rgba(27, 122, 61, 0.1)",
            border: "1px solid rgba(27, 122, 61, 0.15)",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "rgba(27, 122, 61, 0.1)",
              color: "#1b7a3d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ShieldCheck size={22} />
          </div>
          <div style={{ textAlign: "left" }}>
            <h4
              style={{
                margin: 0,
                fontSize: "1rem",
                color: "#11321f",
                fontWeight: 700,
              }}
            >
              Compromiso verificado con el medio ambiente
            </h4>
            <p
              style={{
                margin: "2px 0 0",
                fontSize: "0.85rem",
                color: "#6b7a6c",
              }}
            >
              Datos consolidados bajo estrictos estándares de trazabilidad y
              gestión ambiental.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
/* Logo de Urbaser con espacio reservado y respaldo de texto */
function LogoUrbaser() {
  const [fallo, setFallo] = useState<boolean>(false);
  if (LOGO_URBASER_SRC && !fallo) {
    return (
      <img
        src={LOGO_URBASER_SRC}
        alt="Urbaser"
        onError={() => setFallo(true)}
        style={{ maxWidth: "100%", maxHeight: 84, objectFit: "contain" }}
      />
    );
  }
  return (
    <span
      style={{
        fontFamily: FUENTE_TITULOS,
        fontSize: "2.29rem",
        fontWeight: 800,
        letterSpacing: "0.02em",
        color: "#11321f",
        textTransform: "lowercase",
      }}
    >
      urbaser
    </span>
  );
}
function Tarifas() {
  return (
    <section
      className="tarifas-section"
      id="tarifas"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "5.5rem 0",
        background:
          "linear-gradient(135deg, #c2560b 0%, #1b7a3d 60%, #8cc63f 100%)",
      }}
    >
      <span className="tarifas-blob tarifas-blob-1" aria-hidden="true" />
      <span className="tarifas-blob tarifas-blob-2" aria-hidden="true" />
      <div className="page-rail" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 48,
            alignItems: "center",
          }}
        >
          {/* Texto principal */}
          <div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 16px",
                borderRadius: 10,
                background: "rgba(255,255,255,0.18)",
                border: "1px solid rgba(255,255,255,0.35)",
                color: "#fff",
                fontWeight: 700,
                fontSize: "0.85rem",
                letterSpacing: "0.06em",
                backdropFilter: "blur(6px)",
              }}
            >
              <Sparkles size={14} aria-hidden="true" /> 04 / TARIFAS
            </span>
            <h2
              style={{
                margin: "18px 0 16px",
                fontFamily: FUENTE_TITULOS,
                fontSize: "clamp(2.29rem, 5vw, 3.52rem)",
                lineHeight: 1.03,
                fontWeight: 700,
                color: "#fff",
              }}
            >
              Información clara,
              <br />
              <span style={{ color: "#ffd6a8" }}>soluciones a tu medida.</span>
            </h2>
            <p
              style={{
                margin: 0,
                maxWidth: 560,
                fontSize: "1.1rem",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.92)",
              }}
            >
              Las condiciones de atención pueden variar según la ubicación, el
              tipo de material y las necesidades de cada organización o
              comunidad. Conoce el marco tarifario aplicable o consulta los
              detalles normativos directamente con los operadores aliados en la
              región.
            </p>
            <div
              style={{
                display: "flex",
                gap: 16,
                marginTop: 30,
                flexWrap: "wrap",
              }}
            >
              <a
                className="tarifas-btn tarifas-btn-lime"
                href={URL_TARIFAS}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={18} aria-hidden="true" /> Ver tarifas Urbaser
                Montería <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a className="tarifas-btn tarifas-btn-ghost" href="#contacto">
                Solicitar información personalizada{" "}
                <ArrowUpRight size={19} aria-hidden="true" />
              </a>
            </div>
          </div>
          {/* Tarjeta del operador aliado con espacio para el logo */}
          <aside className="tarifas-operador" aria-label="Operador aliado">
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 800,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#1b7a3d",
              }}
            >
              Operador aliado en la región
            </span>
            <div
              style={{
                margin: "16px 0 20px",
                minHeight: 110,
                borderRadius: 14,
                background: "linear-gradient(135deg, #f3f9ea 0%, #e3f2cf 100%)",
                border: "1px dashed #b5dc86",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 16,
              }}
            >
              <LogoUrbaser />
            </div>
            <h3
              style={{
                margin: "0 0 8px",
                fontFamily: FUENTE_TITULOS,
                fontSize: "1.67rem",
                fontWeight: 700,
                color: "#11321f",
                lineHeight: 1.1,
              }}
            >
              Urbaser Montería
            </h3>
            <p
              style={{
                margin: "0 0 22px",
                fontSize: "0.98rem",
                lineHeight: 1.6,
                color: "#4a5a4c",
              }}
            >
              Consulta el marco tarifario aplicable y los detalles normativos
              directamente con el operador.
            </p>
            <a
              className="tarifas-btn tarifas-btn-teal"
              href={URL_TARIFAS}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ir a las tarifas <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </aside>
        </div>
        {/* De qué depende la atención */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 20,
            marginTop: 56,
          }}
        >
          {FACTORES.map(({ id, titulo, texto, color, Icono }) => (
            <article
              key={id}
              className="tarifas-info"
              style={{ borderTop: `5px solid ${color}` }}
            >
              <span
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 16,
                  background: `${color}22`,
                  color,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 16,
                }}
              >
                <Icono size={26} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3
                style={{
                  margin: "0 0 8px",
                  fontFamily: FUENTE_TITULOS,
                  fontSize: "1.32rem",
                  fontWeight: 700,
                  color: "#11321f",
                }}
              >
                {titulo}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.96rem",
                  lineHeight: 1.6,
                  color: "#4a5a4c",
                }}
              >
                {texto}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function RoutesAndRates() {
  const [mapaAbierto, setMapaAbierto] = useState<boolean>(false);
  const [normaAbierta, setNormaAbierta] = useState<NormaDocumento | null>(null);
  return (
    <div className="routesandrates-redesign">
      <style>{ESTILOS_EXTRA}</style>
      <style>{ESTILOS_LAYOUT}</style>
      <PortafolioServicios />
      <LaborSocial />
      <RutasFrecuencias />
      <section
        className="macroroutes-section"
        id="macrorrutas"
        style={{ padding: "5rem 0" }}
      >
        <div className="page-rail">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "12px",
              }}
            >
              <span className="pulse-badge">
                <MapPin size={14} /> MACRORRUTAS EN MONTERÍA
              </span>
            </div>
            <h2
              style={{
                fontSize: "clamp(1.94rem, 4vw, 2.46rem)",
                margin: "0 0 1rem",
                color: "#11321f",
                fontFamily: FUENTE_TITULOS,
                letterSpacing: "0.02em",
              }}
            >
              Horarios y días de recolección por macrorruta
            </h2>
            <p
              style={{
                color: "#4a5a4c",
                maxWidth: 650,
                margin: "0 auto",
                fontSize: "1.05rem",
                lineHeight: 1.6,
              }}
            >
              Rutas estratégicas diseñadas para optimizar la recolección de
              materiales aprovechables por sectores y barrios.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 30,
              alignItems: "start",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {MACRORRUTAS.map((r) => (
                <RutaCard key={r.id} ruta={r} />
              ))}
            </div>
            <div style={{ ...card, padding: 24, background: "#ffffff" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 20,
                  gap: 10,
                }}
              >
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "1.2rem",
                      color: "#11321f",
                      fontWeight: 700,
                      fontFamily: FUENTE_TITULOS,
                      letterSpacing: "0.02em",
                    }}
                  >
                    Plano de macrorruta
                  </h3>
                  <small style={{ color: "#6b7a6c" }}>
                    Área de prestación · Montería, Córdoba
                  </small>
                </div>
                <button
                  type="button"
                  onClick={() => setMapaAbierto(true)}
                  style={{
                    background: "#fffaf1",
                    border: "1px solid #ecd9b5",
                    padding: "8px 16px",
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    cursor: "pointer",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "#c2560b",
                    whiteSpace: "nowrap",
                    transition: "all 0.2s",
                  }}
                >
                  <Maximize2 size={15} aria-hidden="true" /> Ampliar mapa
                </button>
              </div>
              <div
                style={{
                  background: "#fbf1e0",
                  borderRadius: 16,
                  height: 340,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  border: "1px solid #f1e4cc",
                  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.02)",
                }}
              >
                <MapaPlaceholder />
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                  marginTop: 20,
                }}
              >
                {MACRORRUTAS.map((r) => (
                  <span
                    key={r.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: "0.8rem",
                      background: "#fffaf1",
                      padding: "6px 12px",
                      borderRadius: 14,
                      border: "1px solid #f1e4cc",
                      fontWeight: 600,
                      color: "#34463a",
                    }}
                  >
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: r.color,
                      }}
                      aria-hidden="true"
                    />
                    {r.nombre} · {r.dia}
                  </span>
                ))}
              </div>
              <p
                style={{
                  fontSize: "0.8rem",
                  color: "#6b7a6c",
                  marginTop: 14,
                  marginBottom: 0,
                  lineHeight: 1.5,
                }}
              >
                El plano muestra las macrorrutas activas para residuos
                aprovechables. Toca “Ampliar mapa” para ver los detalles
                completos.
              </p>
            </div>
          </div>
          <div
            style={{
              ...card,
              marginTop: 40,
              overflow: "hidden",
              background: "#ffffff",
            }}
          >
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                  fontSize: "0.95rem",
                }}
              >
                <caption
                  style={{
                    background:
                      "linear-gradient(135deg, #fff6e8 100%, #f5e6cc 0%)",
                    padding: "18px 24px",
                    borderBottom: "1px solid rgba(232, 101, 15, 0.1)",
                    textAlign: "left",
                    color: "#0d3b22",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    fontFamily: FUENTE_TITULOS,
                    letterSpacing: "0.02em",
                  }}
                >
                  Tabla 1. Días y horarios para la prestación de la
                  actividad de aprovechamiento
                </caption>
                <thead>
                  <tr
                    style={{
                      borderBottom: "2px solid #f1e4cc",
                      background: "#fffaf1",
                    }}
                  >
                    <th scope="col" style={th}>
                      MACRORRUTA
                    </th>
                    <th scope="col" style={th}>
                      DÍA
                    </th>
                    <th scope="col" style={th}>
                      HORARIO
                    </th>
                    <th scope="col" style={th}>
                      BARRIOS
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MACRORRUTAS.map((r, i) => (
                    <tr
                      key={r.id}
                      style={{
                        borderBottom:
                          i < MACRORRUTAS.length - 1
                            ? "1px solid #fbf1e0"
                            : "none",
                        transition: "background 0.2s",
                      }}
                    >
                      <th
                        scope="row"
                        style={{ ...td, fontWeight: 700, color: "#11321f" }}
                      >
                        {r.nombre}
                      </th>
                      <td style={td}>{r.dia}</td>
                      <td style={td}>
                        <span style={{ fontWeight: 600, color: "#c2560b" }}>
                          {r.horario}
                        </span>
                      </td>
                      <td style={td}>
                        <span
                          style={{
                            background: "#fbf1e0",
                            padding: "4px 10px",
                            borderRadius: 8,
                            fontWeight: 600,
                          }}
                        >
                          {r.barrios.length} barrios
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <ImpactoAmbiental />
      <Tarifas />
      <section
        className="normativity-section"
        id="normatividad"
        style={{ padding: "5rem 0", backgroundColor: "#fffaf1" }}
      >
        <div className="page-rail">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "12px",
              }}
            >
              <span
                className="pulse-badge"
                style={{
                  background: "rgba(232, 101, 15, 0.1)",
                  color: "#c2560b",
                  borderColor: "rgba(232, 101, 15, 0.2)",
                }}
              >
                <BookOpenCheck size={14} /> DOCUMENTACIÓN Y LEYES
              </span>
            </div>
            <h2
              style={{
                fontSize: "clamp(1.94rem, 4vw, 2.46rem)",
                margin: "0 0 1rem",
                color: "#11321f",
                fontFamily: FUENTE_TITULOS,
                letterSpacing: "0.02em",
              }}
            >
              Marco normativo y reglamentos
            </h2>
            <p
              style={{
                color: "#4a5a4c",
                maxWidth: 650,
                margin: "0 auto",
                fontSize: "1.05rem",
                lineHeight: 1.6,
              }}
            >
              Accede a los documentos oficiales que rigen la prestación del
              servicio público de aprovechamiento.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {DOCUMENTOS.map((d) => (
              <DocumentoCard key={d.id} doc={d} />
            ))}
          </div>
          <NormativaPanel onSelect={setNormaAbierta} />
        </div>
      </section>
      {mapaAbierto && <MapaModal onClose={() => setMapaAbierto(false)} />}
      {normaAbierta && (
        <DocumentoModal
          norma={normaAbierta}
          onClose={() => setNormaAbierta(null)}
        />
      )}
    </div>
  );
}