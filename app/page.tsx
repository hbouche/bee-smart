/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "./site-chrome";
import { posts } from "./blog-data";
import { PostCard } from "./blog/post-card";

export const metadata: Metadata = {
  title: "BEE SMART | Transformamos empresas con inteligencia artificial",
  description: "Ayudamos a las empresas a mejorar su trabajo diario con IA y formamos a sus equipos con cursos personalizados. Desde Panamá.",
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
    num: "01",
    heading: "Aprender y organizar",
    desc: "Resumir documentos largos, preparar reuniones y encontrar rápido la información de la empresa.",
    imgSrc: "/images/home-learning-path-v1-1280.webp",
    imgSrcSet: "/images/home-learning-path-v1-640.webp 640w, /images/home-learning-path-v1-1280.webp 1280w",
    imgAlt: "Ejecutivo en Ciudad de Panamá organizando estrategia e investigación en su computador portátil",
    imgWidth: 1280,
    imgHeight: 853,
    focalPoint: "38% 24%",
  },
  {
    num: "02",
    heading: "Crear contenido",
    desc: "Textos, imágenes y videos para tu marca, con tu estilo y tu aprobación.",
    imgSrc: "/images/home-content-v1-1003.webp",
    imgSrcSet: "/images/home-content-v1-640.webp 640w, /images/home-content-v1-1003.webp 1003w",
    imgAlt: "Estudio de producción multimedia con cámara profesional, micrófono, audífonos y guion gráfico",
    imgWidth: 1003,
    imgHeight: 1568,
    focalPoint: "50% 38%",
  },
  {
    num: "03",
    heading: "Automatizar trabajo",
    desc: "Cotizaciones, facturas, inventario y correos, conectados a lo que ya usas. Tu gente aprueba.",
    imgSrc: "/images/home-agents-v1-1122.webp",
    imgSrcSet: "/images/home-agents-v1-640.webp 640w, /images/home-agents-v1-1122.webp 1122w",
    imgAlt: "Criterio humano organizando módulos de flujo y compuertas de control junto a un portátil",
    imgWidth: 1122,
    imgHeight: 1402,
    focalPoint: "52% 40%",
  },
  {
    num: "04",
    heading: "Construir soluciones",
    desc: "Tableros y herramientas internas hechas para la forma en que trabaja tu empresa.",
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
          <div className="eyebrow">DESDE PANAMÁ · TRABAJO INTERNACIONAL</div>
          <h1 className="hero-title">
            Transformamos empresas con IA, <em>una tarea a la vez.</em>
          </h1>
          <p className="hero-desc">
            Buscamos lo que hoy le quita horas a tu equipo, lo resolvemos con inteligencia artificial y enseñamos a tu gente a manejarlo.
          </p>
          <div className="hero-buttons">
            <a href="/agenda/" className="btn btn-gold">
              Hablemos de tu empresa →
            </a>
            <a href="/empresas/" className="btn btn-glass">
              Ver cómo trabajamos
            </a>
          </div>
        </div>

        <div className="hero-right">
          <figure className="hero-photo">
            <img
              src="/images/ingredienta-session-1280.webp"
              srcSet="/images/ingredienta-session-640.webp 640w, /images/ingredienta-session-1280.webp 1280w"
              sizes="(max-width: 980px) 100vw, 50vw"
              alt="Equipo de una empresa en una sesión de trabajo de BEE SMART, con el facilitador al fondo"
              width={1280}
              height={720}
              loading="eager"
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      {/* Clients Bar */}
      <section className="clients-section" aria-label="Empresas asesoradas">
        <div className="clients-label">EMPRESAS QUE HAN CONFIADO EN BEE SMART</div>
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
          <div className="eyebrow eyebrow-cyan">QUÉ HACEMOS</div>
          <h2 className="section-title">En qué ayudamos a tu equipo</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Empezamos por una sola tarea. Cuando funciona, seguimos con la próxima.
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
                alt="Equipo de Ingredienta en una sesión de trabajo de BEE SMART"
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="route-stage-img"
                style={{ objectPosition: "50% 38%" }}
              />
              <div className="route-stage-caption">
                <span className="route-caption-dot" aria-hidden="true" />
                Sesión con el equipo de Ingredienta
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
                <div className="eyebrow">LO PRINCIPAL</div>
                <h2 className="route-title">Transformar tu empresa</h2>
                <p className="route-desc">
                  Nos sentamos con tu equipo, vemos cómo trabaja y ponemos la IA donde de verdad ahorra tiempo.
                </p>
                <ul className="route-feature-list">
                  <li>Revisamos cómo se hace el trabajo hoy</li>
                  <li>Probamos con una tarea concreta</li>
                  <li>Lo conectamos con tus sistemas</li>
                  <li>Una persona de tu equipo queda a cargo</li>
                </ul>
              </div>
              <a href="/empresas/" className="btn btn-gold">
                Ver cómo trabajamos →
              </a>
            </div>
          </article>

          {/* Track 2: Cursos personalizados */}
          <article className="route-card">
            <div className="route-media-stage">
              <img
                src="/images/capacidad-interna-session.webp"
                srcSet="/images/capacidad-interna-session-640.webp 640w, /images/capacidad-interna-session.webp 770w"
                sizes="(max-width: 980px) 100vw, 50vw"
                alt="Equipo directivo en una sesión práctica de BEE SMART, con el facilitador al fondo"
                width={770}
                height={1600}
                loading="lazy"
                decoding="async"
                className="route-stage-img"
                style={{ objectPosition: "50% 47%" }}
              />
              <div className="route-stage-caption route-stage-caption--cyan">
                <span className="route-caption-dot route-caption-dot--cyan" aria-hidden="true" />
                Práctica en vivo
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
                <div className="eyebrow eyebrow-cyan">FORMACIÓN PRIVADA</div>
                <h2 className="route-title">Cursos personalizados</h2>
                <p className="route-desc">
                  Un curso armado para tu empresa, o para ti si eres ejecutivo y prefieres aprender en privado.
                </p>
                <ul className="route-feature-list">
                  <li>Para equipos completos o uno a uno</li>
                  <li>Con ejemplos de tu propio trabajo</li>
                  <li>Desde cero, sin tecnicismos</li>
                  <li>Presencial u online, en la fecha que acordemos</li>
                </ul>
              </div>
              <a href="/ai-para-todos/" className="btn btn-glass">
                Ver los cursos →
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="blog-more" aria-label="Blog">
        <div className="eyebrow eyebrow-cyan">BLOG</div>
        <h2 className="section-title">Lo nuevo de la IA, explicado en simple</h2>
        <div className="post-grid">
          {posts.slice(0, 3).map((post) => <PostCard key={post.slug} post={post} heading="h3" />)}
        </div>
        <a href="/blog/" className="btn btn-glass" style={{ marginTop: "28px" }}>Ver todo el blog →</a>
      </section>

      <SiteFooter />
    </main>
  );
}
