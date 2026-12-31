/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../site-chrome";
import { whatsappLinks } from "../site-data";

export const metadata: Metadata = {
  title: "Cursos de IA personalizados para empresas y ejecutivos | BEE SMART",
  description: "Cursos de inteligencia artificial hechos a la medida de tu empresa, o en privado para ejecutivos. Con ejemplos de tu propio trabajo, presencial u online.",
  alternates: { canonical: "https://bee-smart.ai/ai-para-todos/" },
};

const TOPICS = [
  ["01", "Pedirle bien las cosas a la IA", "Cómo explicarle lo que necesitas para que responda algo que sirva."],
  ["02", "Saber cuándo creerle", "Dónde se equivoca y cómo revisar antes de usar una respuesta."],
  ["03", "Escoger la herramienta", "ChatGPT, Claude, Gemini y otras: cuál conviene para cada tarea."],
  ["04", "Documentos y correos", "Resumir, comparar y escribir más rápido, sin perder tu estilo."],
  ["05", "Imágenes, voz y video", "Crear material para tu marca y saber qué no publicar."],
  ["06", "Una tarea tuya, de principio a fin", "Resolvemos un caso real de tu trabajo y te lo llevas listo para repetir."],
] as const;

const FAQS = [
  ["¿Hay que saber de tecnología?", "No. Empezamos desde cero y hablamos en español sencillo."],
  ["¿Cuándo es el próximo curso?", "No hay fechas abiertas al público. Cada curso es privado y se da cuando le queda bien a tu equipo o a ti."],
  ["¿Es presencial u online?", "Como prefieras. Presencial en Panamá u online para equipos en cualquier país."],
  ["¿Cuánto cuesta?", "Depende del grupo, la duración y lo que quieran resolver. Cuéntanos y te enviamos una cotización."],
  ["¿Y si queremos ir más allá del curso?", "Podemos ayudarles a poner la IA en el trabajo diario de la empresa. Eso está en la página de Empresas."],
] as const;

export default function CursosPersonalizadosPage() {
  return (
    <main className="content-wrapper">
      <SiteHeader active="learn" ctaHref="/agenda/" ctaLabel="Agendar 30 min" />

      <section className="hero-section">
        <div>
          <div className="eyebrow">CURSOS PERSONALIZADOS</div>
          <h1 className="hero-title">
            Aprende IA con <em>tu propio trabajo.</em>
          </h1>
          <p className="hero-desc">
            Armamos el curso para tu empresa, o para ti en privado. Practicas con tus tareas, no con ejemplos de otros.
          </p>
          <div className="hero-ctas">
            <a href="#para-quien" className="btn btn-gold">Escoger mi curso ↓</a>
            <a href="#temas" className="btn btn-glass">Ver qué se aprende</a>
          </div>
        </div>
        <div>
          <figure className="hero-photo hero-photo-tall">
            <img
              src="/images/capacidad-interna-session.webp"
              srcSet="/images/capacidad-interna-session-640.webp 640w, /images/capacidad-interna-session.webp 770w"
              sizes="(max-width: 980px) 100vw, 480px"
              alt="Equipo directivo practicando con sus laptops en una sesión de BEE SMART, con el facilitador al fondo"
              loading="eager"
            />
          </figure>
        </div>
      </section>

      <section id="para-quien" aria-label="Para quién son los cursos" style={{ margin: "48px 0 80px" }}>
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 40px" }}>
          <h2 className="section-title">Dos formas de hacerlo</h2>
        </div>
        <div className="forms-grid">
          <div className="form-card highlight">
            <div className="eyebrow" style={{ marginBottom: "10px" }}>PARA EMPRESAS</div>
            <h3 className="course-card-title">Un curso para tu equipo</h3>
            <p className="course-card-text">
              Hablamos antes contigo, vemos qué hace cada área y preparamos los ejercicios con esas tareas. Todos salen con algo que pueden repetir al día siguiente.
            </p>
            <a href={whatsappLinks.team} target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-block">
              Quiero un curso para mi equipo
            </a>
          </div>
          <div className="form-card">
            <div className="eyebrow eyebrow-cyan" style={{ marginBottom: "10px" }}>PARA EJECUTIVOS</div>
            <h3 className="course-card-title">Un curso privado, uno a uno</h3>
            <p className="course-card-text">
              Para quien dirige y quiere aprender a su ritmo, con confianza para preguntar todo. Trabajamos sobre tus decisiones, tus informes y tu agenda.
            </p>
            <a href={whatsappLinks.executive} target="_blank" rel="noopener noreferrer" className="btn btn-glass btn-block">
              Quiero un curso privado
            </a>
          </div>
        </div>
      </section>

      <section id="temas" aria-label="Qué se aprende">
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 40px" }}>
          <h2 className="section-title">Qué se puede aprender</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Es una base. Quitamos o agregamos temas según lo que necesites.
          </p>
        </div>
        <div className="modules-grid">
          {TOPICS.map(([num, title, text]) => (
            <div key={num} className="module-card">
              <div>
                <div className="module-num">{num}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Preguntas frecuentes">
        <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 40px" }}>
          <h2 className="section-title">Preguntas frecuentes</h2>
        </div>
        <div className="faq-list">
          {FAQS.map(([question, answer]) => (
            <details key={question} className="faq-item">
              <summary>{question}</summary>
              <div className="faq-content">{answer}</div>
            </details>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
