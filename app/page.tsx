/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "./site-chrome";
import { HeroVideoPlayer } from "./hero-video-player";

export const metadata: Metadata = {
  title: "BEE SMART | Inteligencia Artificial para Todos",
  description: "Educación e implementación de inteligencia artificial para personas, profesionales y empresas en Panamá.",
  alternates: { canonical: "https://bee-smart.ai/" },
};

const CLIENT_LOGOS = [
  {
    name: "Ingredienta",
    sector: "Alimentos & Operaciones",
    src: "/images/client-ingredienta.png",
    width: 255,
    height: 65,
    wellVariant: "well-taupe",
  },
  {
    name: "Casa Mahana",
    sector: "Hospitalidad",
    src: "/images/client-casa-mahana.webp",
    width: 204,
    height: 192,
    wellVariant: "well-light",
  },
  {
    name: "Soluciones Express",
    sector: "Servicios Corporativos",
    src: "/images/client-soluciones-express.png",
    width: 211,
    height: 219,
    wellVariant: "well-light",
  },
  {
    name: "Mahana Tours",
    sector: "Turismo Receptivo",
    src: "/images/client-mahana-tours.png",
    width: 148,
    height: 148,
    wellVariant: "well-charcoal",
  },
  {
    name: "Clínica de la Piel López",
    sector: "Salud & Dermatología",
    src: "/images/client-clinica-piel-lopez-640.webp",
    width: 640,
    height: 213,
    wellVariant: "well-light",
  },
  {
    name: "Frutas Hoy Panamá",
    sector: "Agroindustria & Distribución",
    src: "/images/client-frutas-hoy-panama-640.webp",
    width: 640,
    height: 213,
    wellVariant: "well-light",
  },
  {
    name: "Abonos Industriales del Istmo",
    sector: "Insumos & Industria",
    src: "/images/client-abonos-industriales-istmo-640.webp",
    width: 640,
    height: 213,
    wellVariant: "well-light",
  },
  {
    name: "Grupo Martínez Acuacultura",
    sector: "Acuacultura · Chame",
    src: "/images/client-grupo-martinez-acuacultura-chame-640.webp",
    width: 640,
    height: 213,
    wellVariant: "well-light",
  },
] as const;

const PILLARS = [
  {
    num: "01 / ESTRATEGIA",
    heading: "Aprender y organizar",
    desc: "Investigar, resumir fuentes complejas, planificar proyectos y convertir flujos de datos en decisiones ejecutivas precisas.",
    imgSrc: "/images/home-learning-path-v1-1280.webp",
    imgSrcSet: "/images/home-learning-path-v1-640.webp 640w, /images/home-learning-path-v1-1280.webp 1280w",
    imgAlt: "Ejecutivo en Ciudad de Panamá organizando estrategia e investigación en su computador portátil",
    imgWidth: 1280,
    imgHeight: 853,
    focalPoint: "38% 24%",
  },
  {
    num: "02 / PRODUCCIÓN",
    heading: "Crear contenido",
    desc: "Pasar de una idea a texto, imagen, voz, video y publicación multicanal manteniendo identidad de marca y tono editorial.",
    imgSrc: "/images/home-content-v1-1003.webp",
    imgSrcSet: "/images/home-content-v1-640.webp 640w, /images/home-content-v1-1003.webp 1003w",
    imgAlt: "Estudio de producción multimedia con cámara profesional, micrófono, audífonos y guion gráfico",
    imgWidth: 1003,
    imgHeight: 1568,
    focalPoint: "50% 38%",
  },
  {
    num: "03 / CONTROL",
    heading: "Automatizar trabajo",
    desc: "Conectar herramientas existentes (ERP, CRM, correo, hojas) y ejecutar procesos repetitivos con reglas y validación humana.",
    imgSrc: "/images/home-agents-v1-1122.webp",
    imgSrcSet: "/images/home-agents-v1-640.webp 640w, /images/home-agents-v1-1122.webp 1122w",
    imgAlt: "Criterio humano organizando módulos de flujo y compuertas de control junto a un portátil",
    imgWidth: 1122,
    imgHeight: 1402,
    focalPoint: "52% 40%",
  },
  {
    num: "04 / INGENIERÍA",
    heading: "Construir soluciones",
    desc: "Desarrollar paneles de control a medida, micro-aplicaciones internas, flujos de agentes y productos asistidos por IA.",
    imgSrc: "/images/home-coding-v1-1122.webp",
    imgSrcSet: "/images/home-coding-v1-640.webp 640w, /images/home-coding-v1-1122.webp 1122w",
    imgAlt: "Manos de ingeniero desarrollando código y soluciones asistidas por inteligencia artificial",
    imgWidth: 1122,
    imgHeight: 1402,
    focalPoint: "50% 45%",
  },
] as const;

export default function HomePage() {
  return (
    <main className="content-wrapper">
      <SiteHeader active="home" ctaHref="/agenda/" ctaLabel="Agendar 30 min" />

      {/* Home Hero */}
      <section className="home-hero">
        <div className="hero-left">
          <div className="eyebrow">CAPACITACIÓN & IMPLEMENTACIÓN EN PANAMÁ</div>
          <h1 className="hero-title">
            Inteligencia artificial aplicada, <em>con criterio humano.</em>
          </h1>
          <p className="hero-desc">
            Aprende a dirigir modelos y agentes o construye capacidad técnica interna en tu empresa. Formación ejecutiva e implementación a la medida de tu operación.
          </p>
          <div className="hero-buttons">
            <a href="/empresas/" className="btn btn-gold">
              Explorar Empresas →
            </a>
            <a href="/ai-para-todos/" className="btn btn-glass">
              Curso IA para Todos ↗
            </a>
          </div>
        </div>

        <div className="hero-right">
          <HeroVideoPlayer />
        </div>
      </section>

      {/* Clients Bar */}
      <section className="clients-section" aria-label="Empresas asesoradas">
        <div className="clients-label">EMPRESAS Y PROYECTOS QUE HAN CONFIADO EN NUESTRA VISIÓN</div>
        <div className="clients-grid">
          {CLIENT_LOGOS.map((client) => (
            <div key={client.name} className="client-badge">
              <div className={`client-logo-well ${client.wellVariant}`}>
                <img
                  src={client.src}
                  alt={`Logo de ${client.name}`}
                  width={client.width}
                  height={client.height}
                  loading="lazy"
                  decoding="async"
                  className="client-logo-img"
                />
              </div>
              <div className="client-meta">
                <span className="client-name">{client.name}</span>
                <small>{client.sector}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Capabilities */}
      <section className="pillars-section" aria-label="Capacidades centrales">
        <div className="pillars-header">
          <div className="eyebrow eyebrow-cyan">CAPACIDADES CENTRALES</div>
          <h2 className="section-title">Lo que desbloqueamos en tu equipo</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Cuatro frentes de trabajo complementarios para transformar conocimiento disperso en ejecución sistemática.
          </p>
        </div>

        <div className="pillars-grid">
          {PILLARS.map((pillar) => (
            <article key={pillar.num} className="pillar-card">
              <div className="pillar-card-media" aria-hidden="true">
                <img
                  src={pillar.imgSrc}
                  srcSet={pillar.imgSrcSet}
                  sizes="(max-width: 600px) 100vw, (max-width: 980px) 50vw, 25vw"
                  alt={pillar.imgAlt}
                  width={pillar.imgWidth}
                  height={pillar.imgHeight}
                  loading="lazy"
                  decoding="async"
                  className="pillar-card-img"
                  style={{ objectPosition: pillar.focalPoint }}
                />
              </div>
              <div className="pillar-card-body">
                <div className="pillar-num">{pillar.num}</div>
                <h3 className="pillar-heading">{pillar.heading}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2 Main Tracks */}
      <section className="routes-section" aria-label="Rutas formativas y de implementación">
        <div className="routes-grid">
          {/* Track 1: Empresas */}
          <article className="route-card highlight">
            <div className="route-media-stage">
              <img
                src="/images/ingredienta-session-1280.webp"
                srcSet="/images/ingredienta-session-640.webp 640w, /images/ingredienta-session-1280.webp 1280w, /images/ingredienta-session-1600.webp 1600w"
                sizes="(max-width: 980px) 100vw, 50vw"
                alt="Humberto Bouché dirigiendo una sesión de arquitectura de IA junto al equipo ejecutivo de Ingredienta en Panamá"
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="route-stage-img"
                style={{ objectPosition: "50% 38%" }}
              />
              <div className="route-stage-caption">
                <span className="route-caption-dot" aria-hidden="true" />
                Sesión real en comité · Ingredienta, Panamá
              </div>
              <div className="route-media-pip">
                <img
                  src="/images/home-business-path-v1-1280.webp"
                  srcSet="/images/home-business-path-v1-640.webp 640w, /images/home-business-path-v1-1280.webp 1280w"
                  sizes="160px"
                  alt="Equipo operativo revisando flujos de logística e inventario con supervisión humana"
                  width={1280}
                  height={853}
                  loading="lazy"
                  decoding="async"
                  className="route-pip-img"
                />
              </div>
            </div>

            <div className="route-card-body">
              <div>
                <div className="eyebrow">PARA EMPRESAS & EQUIPOS</div>
                <h2 className="route-title">BEE SMART Empresas</h2>
                <p className="route-desc">
                  Transformamos la operación de tu negocio mediante arquitectura ad hoc, compuertas de supervisión y formación del responsable interno.
                </p>
                <ul className="route-feature-list">
                  <li>Diagnóstico operativo y levantamiento de flujos</li>
                  <li>Orquestador Modular con supervisión humana</li>
                  <li>Integración a sistemas de gestión existentes</li>
                  <li>Acompañamiento directivo continuo</li>
                </ul>
              </div>
              <a href="/empresas/" className="btn btn-gold">
                Conoce la propuesta para empresas →
              </a>
            </div>
          </article>

          {/* Track 2: IA para Todos */}
          <article className="route-card">
            <div className="route-media-stage">
              <img
                src="/images/capacidad-interna-session.webp"
                srcSet="/images/capacidad-interna-session-640.webp 640w, /images/capacidad-interna-session.webp 770w"
                sizes="(max-width: 980px) 100vw, 50vw"
                alt="Humberto Bouché facilitando una sesión práctica presencial de capacidad interna con profesionales en Panamá"
                width={770}
                height={1600}
                loading="lazy"
                decoding="async"
                className="route-stage-img"
                style={{ objectPosition: "50% 47%" }}
              />
              <div className="route-stage-caption route-stage-caption--cyan">
                <span className="route-caption-dot route-caption-dot--cyan" aria-hidden="true" />
                Práctica en vivo · Humberto Bouché
              </div>
              <div className="route-media-pip">
                <img
                  src="/images/home-learning-path-v1-1280.webp"
                  srcSet="/images/home-learning-path-v1-640.webp 640w, /images/home-learning-path-v1-1280.webp 1280w"
                  sizes="160px"
                  alt="Profesional aplicando modelos de lenguaje y agentes en su flujo de trabajo diario en Ciudad de Panamá"
                  width={1280}
                  height={853}
                  loading="lazy"
                  decoding="async"
                  className="route-pip-img"
                />
              </div>
            </div>

            <div className="route-card-body">
              <div>
                <div className="eyebrow eyebrow-cyan">CURSO FORMATIVO INTENSIVO</div>
                <h2 className="route-title">IA para Todos</h2>
                <p className="route-desc">
                  Aprende a dirigir herramientas y modelos de inteligencia artificial desde cero en una sesión ejecutiva de 3 horas en vivo con Humberto Bouché.
                </p>
                <ul className="route-feature-list">
                  <li>Modalidad online o presencial en Ciudad de Panamá</li>
                  <li>Modelos de lenguaje, visión, agentes y automatización</li>
                  <li>Ejemplos prácticos aplicados a tu día a día</li>
                  <li>Sesiones reducidas con resolución de dudas</li>
                </ul>
              </div>
              <a href="/ai-para-todos/" className="btn btn-glass">
                Ver temario y fechas →
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Convocatorias Section */}
      <section className="section" id="fechas" style={{ paddingTop: 0 }} aria-label="Convocatorias de formación">
        <div className="glass-card highlight" style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", padding: "36px 28px" }}>
          <div className="eyebrow">CONVOCATORIA EN CIUDAD DE PANAMÁ</div>
          <h2 style={{ fontSize: "28px", fontWeight: 800, color: "var(--text-pure)", marginBottom: "12px" }}>
            Próximas Fechas por Confirmar
          </h2>
          <p style={{ fontSize: "15px", color: "var(--text-muted)", marginBottom: "20px" }}>
            Nuevas sesiones grupales y corporativas en coordinación. Consulta disponibilidad para sumarte a la lista de espera o coordinar un taller privado:
          </p>
          <div style={{ display: "inline-flex", flexDirection: "column", gap: "8px", background: "rgba(7, 21, 43, 0.7)", padding: "20px 30px", borderRadius: "var(--radius-md)", border: "1px solid var(--border-gold)", marginBottom: "20px" }}>
            <span style={{ fontSize: "18px", fontWeight: 800, color: "var(--gold-champagne)" }}>Modalidad Virtual y Presencial</span>
            <span style={{ fontSize: "14px", color: "var(--text-high)" }}>San Francisco, Ciudad de Panamá</span>
            <span style={{ fontSize: "12.5px", color: "var(--text-dim)" }}>Referencia de edición previa: 3 de octubre de 2026 (Finalizada)</span>
          </div>
          <div>
            <a href="/ai-para-todos/#fechas" className="btn btn-gold">
              Consultar convocatoria e inscripción →
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
