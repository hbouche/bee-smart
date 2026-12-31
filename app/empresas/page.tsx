/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../site-chrome";
import { EmpresasCanvas } from "./empresas-canvas";
import { businessFormUrl, whatsappLinks } from "../site-data";

export const metadata: Metadata = {
  title: "Transformar tu empresa con IA | BEE SMART",
  description: "Escoge una tarea que hoy les quita horas. La probamos con IA, tu equipo aprueba y aprende a manejarla. Desde Panamá, también para equipos de otros países.",
  alternates: { canonical: "https://bee-smart.ai/empresas/" },
};

export default function EmpresasPage() {
  return (
    <main className="content-wrapper">
      <SiteHeader active="business" ctaHref="/agenda/" ctaLabel="Agendar 30 min" />

      {/* Section 1: Hero Empresas */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="eyebrow">PARA EMPRESAS</div>
          <h1 className="hero-headline">
            Escoge una tarea que hoy les quita horas. <em>La resolvemos con IA.</em>
          </h1>
          <p className="hero-subhead">
            Empezamos con un solo proceso, como cotizaciones, facturas o inventario. Lo conectamos con lo que ya usas y tu gente aprueba antes de que algo salga.
          </p>

          <div className="hero-ctas">
            <a href="/agenda/" className="btn btn-gold">
              Agendar 30 minutos →
            </a>
            <a href="#mecanismo" className="btn btn-glass">
              Ver cómo funciona ↓
            </a>
          </div>

          <div className="hero-facts-bar">
            <div className="fact-item">
              <span className="fact-number" style={{ fontSize: "18px" }}>Tu gente</span>
              <span className="fact-label">Aprueba cada paso importante</span>
            </div>
            <div className="fact-item">
              <span className="fact-number" style={{ fontSize: "18px" }}>Tus sistemas</span>
              <span className="fact-label">Trabajamos sobre lo que ya usas</span>
            </div>
            <div className="fact-item">
              <span className="fact-number" style={{ fontSize: "18px" }}>Panamá</span>
              <span className="fact-label">Y equipos de otros países</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-card">
            <div className="visual-card-badge">
              <span>Ejemplo: una cotización</span>
              <span><span className="pulse-dot" /> Con revisión</span>
            </div>

            <div className="pipeline-preview">
              <div className="pipeline-step">
                <div className="step-icon">01</div>
                <div className="step-body">
                  <div className="step-title">Llega la solicitud</div>
                  <div className="step-desc">Por correo, WhatsApp o formulario</div>
                </div>
                <span className="step-badge">Entrada</span>
              </div>

              <div className="pipeline-step active-gate">
                <div className="step-icon">02</div>
                <div className="step-body">
                  <div className="step-title">Una persona revisa y aprueba</div>
                  <div className="step-desc">La IA prepara la cotización; tu equipo decide</div>
                </div>
                <span className="step-badge">Tú decides</span>
              </div>

              <div className="pipeline-step">
                <div className="step-icon">03</div>
                <div className="step-body">
                  <div className="step-title">Sale al cliente</div>
                  <div className="step-desc">Y queda registrada en tu sistema</div>
                </div>
                <span className="step-badge">Listo</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 6 Operational Opportunities */}
      <section className="section-container" style={{ padding: "70px 0" }}>
        <div className="section-header" style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 50px" }}>
          <div className="eyebrow eyebrow-cyan">POR DÓNDE EMPEZAR</div>
          <h2 className="section-title">Seis tareas donde la IA ayuda</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            No reemplazamos a tu gente. Le quitamos trabajo repetitivo.
          </p>
        </div>

        <div className="opportunities-grid">
          <div className="opp-card">
            <div className="opp-num">01 / ATENCIÓN</div>
            <h3 className="opp-title">Responder a tus clientes</h3>
            <p className="opp-text">
              Contesta las preguntas de siempre, toma los datos y pasa los casos delicados a una persona.
            </p>
          </div>

          <div className="opp-card">
            <div className="opp-num">02 / COTIZACIONES</div>
            <h3 className="opp-title">Cotizaciones y propuestas</h3>
            <p className="opp-text">
              Prepara la cotización con tu lista de precios y tus márgenes. Tu equipo la revisa y la envía.
            </p>
          </div>

          <div className="opp-card opp-card-visual">
            <img
              src="/images/bee-smart-empresas-precosto-v1-1280.webp"
              srcSet="/images/bee-smart-empresas-precosto-v1-640.webp 640w, /images/bee-smart-empresas-precosto-v1-1280.webp 1280w"
              sizes="(max-width: 980px) 100vw, 400px"
              alt="Equipo operativo conciliando facturas y órdenes de compra con asistencia de IA"
              loading="lazy"
              className="card-bg-photo"
            />
            <div className="card-bg-veil" aria-hidden="true" />
            <div className="card-visual-content">
              <div className="opp-num">03 / DOCUMENTOS</div>
              <h3 className="opp-title">Facturas</h3>
              <p className="opp-text">
                Compara cada factura con la orden y lo recibido, y avisa cuando algo no cuadra.
              </p>
            </div>
          </div>

          <div className="opp-card">
            <div className="opp-num">04 / COMPRAS</div>
            <h3 className="opp-title">Inventario</h3>
            <p className="opp-text">
              Muestra qué se está acabando y deja listo un borrador del pedido.
            </p>
          </div>

          <div className="opp-card opp-card-visual">
            <img
              src="/images/ingredienta-session-1280.webp"
              srcSet="/images/ingredienta-session-640.webp 640w, /images/ingredienta-session-1280.webp 1280w"
              sizes="(max-width: 980px) 100vw, 400px"
              alt="Equipo de Ingredienta en una sesión de trabajo de BEE SMART"
              loading="lazy"
              className="card-bg-photo"
              style={{ objectPosition: "center 35%" }}
            />
            <div className="card-bg-veil" aria-hidden="true" />
            <div className="card-visual-content">
              <div className="opp-num">05 / EQUIPO</div>
              <h3 className="opp-title">Entrenar al personal</h3>
              <p className="opp-text">
                El personal pregunta y recibe la respuesta de tus propios manuales.
              </p>
            </div>
          </div>

          <div className="opp-card">
            <div className="opp-num">06 / CONTROL</div>
            <h3 className="opp-title">Revisión y cumplimiento</h3>
            <p className="opp-text">
              Reúne la evidencia y marca lo raro para que alguien lo revise.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Anatomy Canvas */}
      <section className="anatomy-section" id="mecanismo" aria-label="Mecanismo de supervisión">
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto" }}>
          <div className="eyebrow">QUIÉN DECIDE</div>
          <h2 className="section-title">La IA prepara. Tu equipo aprueba.</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Así se mueve el trabajo, de la entrada a la salida.
          </p>
        </div>

        <EmpresasCanvas />

        <div className="anatomy-callouts-grid">
          <div className="callout-box">
            <div className="callout-header">01. ENTRA</div>
            <h4 className="callout-heading">La información</h4>
            <p className="callout-desc">
              Llega por correo, WhatsApp, formularios o archivos.
            </p>
          </div>

          <div className="callout-box gate-box">
            <div className="callout-header">02. SE REVISA</div>
            <h4 className="callout-heading">Una persona aprueba</h4>
            <p className="callout-desc">
              La IA propone. Nada importante sale sin un sí de tu equipo.
            </p>
          </div>

          <div className="callout-box">
            <div className="callout-header">03. SALE</div>
            <h4 className="callout-heading">A tus sistemas</h4>
            <p className="callout-desc">
              Queda guardado en las herramientas que ya usas.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: 3-Step Methodology */}
      <section className="section-container" style={{ padding: "70px 0" }}>
        <div className="section-header" style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 50px" }}>
          <div className="eyebrow">CÓMO TRABAJAMOS</div>
          <h2 className="section-title">Tres pasos</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Empezamos pequeño y seguimos solo si funciona.
          </p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-badge-large">01</div>
            <h3 className="step-card-title">Vemos y probamos</h3>
            <p className="step-card-text">
              Revisamos cómo se trabaja hoy, escogemos una tarea y hacemos una prueba. El alcance y el plazo se acuerdan antes.
            </p>
          </div>

          <div className="step-card step-card-visual">
            <img
              src="/images/ingredienta-session-1280.webp"
              srcSet="/images/ingredienta-session-640.webp 640w, /images/ingredienta-session-1280.webp 1280w"
              sizes="(max-width: 980px) 100vw, 420px"
              alt="Equipo de Ingredienta alrededor de la mesa durante una sesión de trabajo"
              loading="lazy"
              className="card-bg-photo"
              style={{ objectPosition: "55% 30%" }}
            />
            <div className="card-bg-veil" aria-hidden="true" />
            <div className="card-visual-content">
              <div className="step-badge-large">02</div>
              <h3 className="step-card-title">Lo ponemos a trabajar</h3>
              <p className="step-card-text">
                Lo conectamos con tus herramientas y enseñamos a tu equipo a usarlo y a revisarlo.
              </p>
            </div>
          </div>

          <div className="step-card">
            <div className="step-badge-large">03</div>
            <h3 className="step-card-title">Tu equipo se queda a cargo</h3>
            <p className="step-card-text">
              Dejamos todo explicado por escrito y una persona responsable. Luego seguimos con la próxima tarea.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: IA 101 Corp Card */}
      <section className="corp-training-card corp-training-showcase" aria-label="Capacitación corporativa">
        <div className="corp-training-copy">
          <div className="eyebrow eyebrow-cyan">PARA TU EQUIPO</div>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "var(--text-pure)", marginBottom: "14px" }}>
            Curso personalizado para tu empresa
          </h2>
          <p style={{ fontSize: "15px", color: "var(--text-high)", lineHeight: 1.65, marginBottom: "16px" }}>
            Tu equipo aprende con tareas de su propio trabajo. El contenido, la duración y el precio se acuerdan según el grupo.
          </p>
          <div className="corp-training-actions">
            <a href="/agenda/" className="btn btn-gold">
              Agendar 30 minutos
            </a>
            <a href={whatsappLinks.team} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
              Consultar por WhatsApp
            </a>
            <a href={businessFormUrl} target="_blank" rel="noreferrer" data-event="business_form_click" className="btn btn-glass">
              Pedir propuesta por escrito
            </a>
          </div>
        </div>

        <div className="corp-training-gallery" aria-label="Sesiones con empresas">
          <figure className="corp-session-frame corp-session-primary">
            <img
              src="/images/capacidad-interna-session.webp"
              srcSet="/images/capacidad-interna-session-640.webp 640w, /images/capacidad-interna-session.webp 960w"
              sizes="(max-width: 980px) 100vw, 280px"
              alt="Equipo directivo en una sesión de BEE SMART, con el facilitador al fondo"
              loading="lazy"
            />
            <figcaption className="corp-session-caption">Sesión con un equipo directivo</figcaption>
          </figure>
          <figure className="corp-session-frame corp-session-secondary">
            <img
              src="/images/ingredienta-session-1280.webp"
              srcSet="/images/ingredienta-session-640.webp 640w, /images/ingredienta-session-1280.webp 1280w"
              sizes="(max-width: 980px) 100vw, 280px"
              alt="Sesión de trabajo en las instalaciones de Ingredienta"
              loading="lazy"
            />
            <figcaption className="corp-session-caption">Sesión con Ingredienta</figcaption>
          </figure>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
