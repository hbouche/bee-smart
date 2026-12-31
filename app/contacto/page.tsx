/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "../site-chrome";
import { businessFormUrl, whatsappLinks } from "../site-data";

export const metadata: Metadata = {
  title: "Contacto | BEE SMART Panamá",
  description: "Agenda una llamada, escribe por WhatsApp o pide una propuesta para tu empresa.",
  alternates: { canonical: "https://bee-smart.ai/contacto/" },
};

export default function ContactoPage() {
  return (
    <main className="content-wrapper">
      <SiteHeader active="contact" ctaHref="/agenda/" ctaLabel="Agendar 30 min" />

      {/* Contact Hero */}
      <section className="contact-hero">
        <div className="eyebrow">CONTACTO</div>
        <h1 className="contact-title">
          Cuéntanos qué quieres mejorar en tu empresa.
        </h1>
        <p className="contact-desc">
          Agenda una llamada de 30 minutos, escríbenos por WhatsApp o llena el formulario.
        </p>
      </section>

      {/* 3 Direct Channels */}
      <section className="channels-grid" aria-label="Canales directos">
        <a href="/agenda/" className="channel-card">
          <div>
            <span className="channel-tag">AGENDA 30 MIN</span>
            <h2 className="channel-title">Google Meet</h2>
            <p className="channel-desc">
              La mejor opción si quieres mejorar algo en tu empresa.
            </p>
          </div>
          <span className="channel-action">Escoger día y hora →</span>
        </a>

        <a href={whatsappLinks.business} target="_blank" rel="noopener noreferrer" className="channel-card">
          <div>
            <span className="channel-tag" style={{ color: "#0A6B49", background: "rgba(16, 185, 129, 0.12)" }}>
              CANAL DIRECTO
            </span>
            <h2 className="channel-title">WhatsApp</h2>
            <p className="channel-desc">
              Para preguntas rápidas o cursos personalizados.
            </p>
          </div>
          <span className="channel-action">+507 6430-1378 ↗</span>
        </a>

        <a href="mailto:hb@bee-smart.ai" className="channel-card">
          <div>
            <span className="channel-tag" style={{ color: "var(--gold-champagne)", background: "rgba(138, 90, 0, 0.12)" }}>
              CORREO DIRECTO
            </span>
            <h2 className="channel-title">hb@bee-smart.ai</h2>
            <p className="channel-desc">
              Para enviar documentos o pedir una propuesta formal.
            </p>
          </div>
          <span className="channel-action">Enviar correo electrónico ↗</span>
        </a>
      </section>

      {/* Profile Section */}
      <section className="profile-card" aria-label="Perfil del director">
        <figure className="profile-avatar profile-portrait-frame">
          <img
            src="/images/humberto-bouche-contact-1280.webp"
            srcSet="/images/humberto-bouche-contact-640.webp 640w, /images/humberto-bouche-contact-1280.webp 1280w, /images/humberto-bouche-contact-1600.webp 1600w"
            sizes="(max-width: 980px) 280px, 320px"
            alt="Sesión de trabajo de BEE SMART con un equipo"
            loading="lazy"
            className="profile-portrait-img"
          />
          <figcaption className="profile-portrait-badge">
            <span>HUMBERTO BOUCHÉ</span>
            <small>PANAMÁ</small>
          </figcaption>
        </figure>
        <div>
          <div className="eyebrow eyebrow-cyan" style={{ marginBottom: "8px" }}>DIRECCIÓN EJECUTIVA</div>
          <h2 style={{ fontSize: "28px", fontWeight: 900, color: "var(--text-pure)", marginBottom: "4px" }}>
            Humberto Bouché
          </h2>
          <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--cyan-bright)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "14px" }}>
            Estrategia e Implementación de Inteligencia Artificial
          </span>
          <p style={{ fontSize: "14.5px", color: "var(--text-high)", lineHeight: 1.6, marginBottom: "18px" }}>
            Dirige BEE SMART desde Panamá y trabaja con empresas de aquí y de otros países.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href="/agenda/" className="btn btn-gold" style={{ fontSize: "13px", padding: "9px 18px" }}>
              Agendar 30 min
            </a>
            <a href={whatsappLinks.business} target="_blank" rel="noopener noreferrer" className="btn btn-glass" style={{ fontSize: "13px", padding: "9px 18px" }}>
              Escribir a WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Dual Forms Section (Official Links, No Simulation) */}
      <section aria-label="Formularios oficiales de contacto">
        <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 36px" }}>
          <div className="eyebrow">POR ESCRITO</div>
          <h2 className="section-title">¿Prefieres escribirnos?</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Cuéntanos lo que necesitas y te respondemos.
          </p>
        </div>

        <div className="forms-grid">
          {/* Form Card 1: Empresas */}
          <div className="form-card highlight">
            <div className="eyebrow" style={{ marginBottom: "10px" }}>PARA EMPRESAS</div>
            <h3 style={{ fontSize: "22px", fontWeight: 800, color: "var(--text-pure)", marginBottom: "8px" }}>
              Pedir una propuesta
            </h3>
            <p style={{ fontSize: "13.5px", color: "var(--text-muted)", marginBottom: "24px" }}>
              Para mejorar un proceso o dar un curso personalizado a tu equipo.
            </p>
            <a
              href={businessFormUrl}
              target="_blank"
              rel="noreferrer"
              data-event="business_form_click"
              className="btn btn-gold btn-block"
              style={{ fontSize: "14px", padding: "14px 20px" }}
            >
              Llenar el formulario ↗
            </a>
          </div>

          {/* Card 2: curso privado */}
          <div className="form-card">
            <div className="eyebrow eyebrow-cyan" style={{ marginBottom: "10px" }}>PARA EJECUTIVOS</div>
            <h3 style={{ fontSize: "22px", fontWeight: 800, color: "var(--text-pure)", marginBottom: "8px" }}>
              Curso privado
            </h3>
            <p style={{ fontSize: "13.5px", color: "var(--text-muted)", marginBottom: "24px" }}>
              Escríbenos qué quieres aprender y armamos las sesiones contigo, en la fecha que te quede bien.
            </p>
            <a
              href={whatsappLinks.executive}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass btn-block"
              style={{ fontSize: "14px", padding: "14px 20px" }}
            >
              Escribir por WhatsApp ↗
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
