import { Icon, pulseElement } from "./Icons";

export function StoryAndProcess() {
  return (
    <>
      <section className="story section-space" id="historia">
        <div className="center-heading">
          <span>EL CORAZÓN DE NUESTRO TALLER</span>
          <h2>Nuestra Historia y Tradición</h2>
          <p>
            Nacimos entre montañas boscosas y pueblos mágicos de Michoacán, donde el oficio
            artesanal se hereda de generación en generación. Cada esfera soplada a pulmón, cada
            vasija martillada y cada pincelada sobre barro cuentan la paciencia y el orgullo de
            manos mexicanas.
          </p>
        </div>
        <div className="value-grid">
          <article onClick={pulseElement}>
            <span className="value-icon coral">
              <Icon name="hand" />
            </span>
            <h3>100% Hecho a Mano</h3>
            <p>
              No trabajamos en serie industrial. Cada pieza es moldeada, pintada y decorada
              individualmente, logrando variaciones sutiles que garantizan su autenticidad.
            </p>
          </article>
          <article onClick={pulseElement}>
            <span className="value-icon green">
              <Icon name="sparkle" />
            </span>
            <h3>Identidad Michoacana</h3>
            <p>
              Nos inspiramos en la flora silvestre, el santuario de la mariposa Monarca, las esferas
              de Tlalpujahua y la maestría alfarera y metalúrgica de nuestra región.
            </p>
          </article>
          <article onClick={pulseElement}>
            <span className="value-icon gold">
              <Icon name="shield" />
            </span>
            <h3>Envíos Seguros</h3>
            <p>
              Sabemos el valor de cada creación. Utilizamos embalaje reforzado multicapa diseñado
              especialmente para proteger vidrio soplado y cerámica en todo el país.
            </p>
          </article>
        </div>
      </section>

      <section className="process section-space" id="proceso">
        <div className="center-heading light">
          <span>SABERES ANCESTRALES</span>
          <h2>Nuestro Proceso Artesanal</h2>
          <p>
            Detrás de cada pieza existen horas de dedicación, fuego, pulso firme y respeto por los
            materiales naturales.
          </p>
        </div>
        <div className="process-grid">
          {[
            [
              "Diseño y Moldeado",
              "Soplado artesanal de vidrio a altas temperaturas, torneado de barro natural o forjado inicial del cobre al fuego vivo.",
            ],
            [
              "Pintado a Mano",
              "Con pinceles finos y pigmentos tradicionales, los artesanos trazan flores silvestres, grecas purépechas y motivos de temporada.",
            ],
            [
              "Acabado y Barniz",
              "Bruñido con piedra, plateado interior en esferas o aplicación de barnices protectores que resaltan el brillo y durabilidad.",
            ],
            [
              "Empaque Seguro",
              "Inspección individual de calidad y protección acolchada en cajas reforzadas para que llegue intacta hasta tu puerta.",
            ],
          ].map(([title, desc], i) => (
            <article key={title} onClick={pulseElement}>
              <span className="step-num">{i + 1}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}