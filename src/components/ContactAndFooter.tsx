import type { FormEvent } from "react";
import { WHATSAPP_NUMBER } from "./catalog";
import { Icon, pulseElement } from "./Icons";

interface ContactAndFooterProps {
  openFaq: number | null;
  onToggleFaq: (idx: number) => void;
  onSubmitQuote: (e: FormEvent<HTMLFormElement>) => void;
}

export function ContactAndFooter({
  openFaq,
  onToggleFaq,
  onSubmitQuote,
}: ContactAndFooterProps) {
  return (
    <>
      <section className="contact section-space" id="contacto">
        <div className="contact-info">
          <span className="section-kicker">ATENCIÓN PERSONALIZADA</span>
          <h2>Envíos y Contacto</h2>
          <p>
            ¿Buscas un regalo especial, decoración para tu hogar o surtir tu tienda con artesanía
            auténtica de Michoacán? Escríbenos y te asesoramos con gusto.
          </p>
          <div className="contact-facts">
            <div onClick={pulseElement}>
              <span className="fact-icon green">
                <Icon name="map" />
              </span>
              <p>
                <b>Taller y Origen</b>Tlalpujahua de Rayón, Michoacán, México
              </p>
            </div>
            <div onClick={pulseElement}>
              <span className="fact-icon coral">
                <Icon name="clock" />
              </span>
              <p>
                <b>Tiempos de Elaboración y Envío</b>Piezas en existencia: 24–48 hrs. Pedidos
                personalizados o mayoreo: 5 a 10 días hábiles.
              </p>
            </div>
            <div onClick={pulseElement}>
              <span className="fact-icon gold">
                <Icon name="card" />
              </span>
              <p>
                <b>Formas de Pago</b>Transferencia SPEI, depósito bancario y enlaces de pago con
                tarjeta.
              </p>
            </div>
          </div>

          <div className="faq-list">
            {["Política de Envíos y Protección", "Pedidos por Mayoreo y Personalizados"].map(
              (q, idx) => (
                <div className="faq" key={q}>
                  <button
                    onClick={(e) => {
                      pulseElement(e);
                      onToggleFaq(idx);
                    }}
                  >
                    {q}
                    <Icon name="chevron" size={16} />
                  </button>
                  {openFaq === idx && (
                    <p>
                      {idx === 0
                        ? "Todos los envíos viajan asegurados y con embalaje multicapa. Si una pieza llega dañada, la reemplazamos sin costo."
                        : "Ofrecemos precios especiales desde 12 piezas y desarrollamos colores o detalles para eventos, empresas y tiendas."}
                    </p>
                  )}
                </div>
              ),
            )}
          </div>
        </div>

        <form className="quote-form" onSubmit={onSubmitQuote}>
          <h3>Solicitar Cotización o Información</h3>
          <p>Completa tus datos y te responderemos a la brevedad vía WhatsApp o correo.</p>
          <div className="form-grid">
            <label>
              NOMBRE COMPLETO *
              <input name="name" required placeholder="Ana Paola" />
            </label>
            <label>
              WHATSAPP / TELÉFONO *
              <input name="phone" required inputMode="tel" placeholder="443 000 0000" />
            </label>
            <label>
              TIPO DE PEDIDO
              <select name="order">
                <option>Menudeo (Uso personal / Regalo)</option>
                <option>Mayoreo para tienda</option>
                <option>Pedido personalizado</option>
              </select>
            </label>
            <label>
              CIUDAD Y ESTADO DE ENVÍO
              <input name="city" placeholder="Ej. Morelia, Michoacán" />
            </label>
            <label className="full">
              ¿QUÉ PIEZAS TE INTERESAN? *
              <textarea
                name="pieces"
                required
                placeholder="Cuéntanos qué modelos, cantidades o colores te gustaría cotizar..."
              />
            </label>
          </div>
          <div className="form-submit">
            <small>
              Al enviar aceptas nuestro <a href="#contacto">Aviso de Privacidad.</a>
            </small>
            <button type="submit" onClick={pulseElement}>
              <Icon name="message" size={17} /> Enviar Solicitud por WhatsApp
            </button>
          </div>
        </form>
      </section>

      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <b>Árbol de la Abundancia</b>
            <span>ARTESANÍAS DE MICHOACÁN • HECHO CON LAS MANOS, PENSADO CON EL CORAZÓN</span>
          </div>
          <div className="socials">
            <a href="#contacto" aria-label="Instagram" onClick={pulseElement}>ig</a>
            <a href="#contacto" aria-label="Facebook" onClick={pulseElement}>f</a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              onClick={pulseElement}
            >
              <Icon name="message" size={15} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © 2026 Árbol de la Abundancia — Artesanías de Michoacán. Todos los derechos reservados.
          </span>
          <div>
            <a href="#contacto">Aviso de Privacidad</a>
            <a href="#contacto">Términos y Condiciones</a>
          </div>
        </div>
      </footer>
    </>
  );
}