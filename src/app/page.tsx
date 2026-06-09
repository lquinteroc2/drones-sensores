import Image from "next/image";
import { ArrowRight, CheckCircle2, Leaf, PlaneTakeoff } from "lucide-react";
import { benefits, brand, dashboardIcon as DashboardIcon, dashboardSignals, metrics, modules, pilotSteps } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";
import { PilotEstimator } from "@/components/PilotEstimator";

export default function Home() {
  return (
    <main>
      <nav className="topbar" aria-label="Principal">
        <a className="brand-mark" href="#inicio" aria-label="Inicio FloraSentinel">
          <Leaf size={22} aria-hidden="true" />
          <span>{brand.name}</span>
        </a>
        <div className="nav-links">
          <a href="#solucion">Solucion</a>
          <a href="#piloto">Piloto</a>
          <a href="#contacto">Contacto</a>
        </div>
      </nav>

      <section className="hero" id="inicio">
        <Image
          src="/images/floriculture-drone-hero.svg"
          alt="Cultivo floricultor colombiano monitoreado con drone y sensores ambientales"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">
            <PlaneTakeoff size={16} aria-hidden="true" />
            MVP sin backend para validacion comercial
          </p>
          <h1>{brand.name}</h1>
          <p className="hero-copy">{brand.description}</p>
          <div className="hero-actions">
            <a className="button primary" href="#piloto">
              Simular piloto <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="button secondary" href="#solucion">
              Ver modulos
            </a>
          </div>
        </div>
      </section>

      <section className="metrics-strip" aria-label="Indicadores de propuesta">
        {metrics.map((metric) => (
          <div key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </section>

      <section className="section split" id="solucion">
        <div>
          <p className="section-kicker">Problema operativo</p>
          <h2>Supervision agricola mas rapida, trazable y preventiva.</h2>
          <p>
            La propuesta responde a recorridos manuales extensos, reportes dispersos y deteccion tardia de plagas,
            fallas de riego, danos estructurales o cambios microclimaticos en fincas floricultoras.
          </p>
        </div>
        <div className="signal-panel" aria-label="Vista previa del tablero">
          <div className="panel-title">
            <DashboardIcon size={20} aria-hidden="true" />
            <span>Tablero de cultivo</span>
          </div>
          {dashboardSignals.map((signal) => (
            <div className="signal-row" key={signal.label}>
              <span>{signal.label}</span>
              <strong>{signal.value}</strong>
              <small>{signal.status}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="section-kicker">Modulos MVP</p>
          <h2>Una primera version clara para vender, probar y aprender.</h2>
        </div>
        <div className="module-grid">
          {modules.map(({ title, description, Icon }) => (
            <article className="module-card" key={title}>
              <Icon size={24} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section benefits-band">
        <div className="section-heading">
          <p className="section-kicker">Impacto esperado</p>
          <h2>Beneficios pensados para empresas exportadoras.</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map(({ title, body, Icon }) => (
            <article key={title}>
              <Icon size={22} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section pilot-section" id="piloto">
        <div>
          <p className="section-kicker">Implementacion piloto</p>
          <h2>Validacion de cuatro semanas en finca floricultora.</h2>
          <ol className="steps">
            {pilotSteps.map((step) => (
              <li key={step}>
                <CheckCircle2 size={19} aria-hidden="true" />
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <PilotEstimator />
      </section>

      <section className="section contact-section" id="contacto">
        <div>
          <p className="section-kicker">Validacion comercial</p>
          <h2>Captura interesados sin backend.</h2>
          <p>
            El formulario guarda el lead en el navegador y prepara un mensaje para WhatsApp. Es suficiente para una
            primera demo, entrevistas con empresas y pruebas de propuesta de valor.
          </p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
