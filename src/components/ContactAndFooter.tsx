import { useState, type FormEvent } from "react";
import { Icon, pulseElement } from "./Icons";

const FABRICANTE_WHATSAPP = "524471123482";

export function ContactQuoteForm() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [tipoPedido, setTipoPedido] = useState("Menudeo (Uso personal / Regalo)");
  const [ciudadEstado, setCiudadEstado] = useState("");
  const [piezas, setPiezas] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    pulseElement(e);

    const lineas = [
      "Hola, *Árbol de la Abundancia* (Artesanías de Michoacán)",
      "Me gustaría solicitar una cotización o información:",
      "",
      `*Nombre:* ${nombre.trim()}`,
      `*WhatsApp / Teléfono:* ${telefono.trim()}`,
      `*Tipo de pedido:* ${tipoPedido.trim()}`,
      ciudadEstado.trim() ? `*Ciudad y estado de envío:* ${ciudadEstado.trim()}` : null,
      `*Piezas de interés:* ${piezas.trim()}`,
    ].filter(Boolean);

    const textoCodificado = encodeURIComponent(lineas.join("\n"));
    const whatsappUrl = `https://wa.me/${FABRICANTE_WHATSAPP}?text=${textoCodificado}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <h3>Solicitar Cotización o Información</h3>
      <p>Completa tus datos y te responderemos a la brevedad vía WhatsApp o correo.</p>

      <div className="form-grid">
        <label>
          NOMBRE COMPLETO *
          <input
            type="text"
            required
            placeholder="Ana Paola"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </label>

        <label>
          WHATSAPP / TELÉFONO *
          <input
            type="tel"
            required
            placeholder="443 000 0000"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </label>

        <label>
          TIPO DE PEDIDO
          <select
            value={tipoPedido}
            onChange={(e) => setTipoPedido(e.target.value)}
          >
            <option value="Menudeo (Uso personal / Regalo)">
              Menudeo (Uso personal / Regalo)
            </option>
            <option value="Mayoreo / Tienda">Mayoreo / Tienda</option>
            <option value="Pedido Personalizado / Evento">
              Pedido Personalizado / Evento
            </option>
          </select>
        </label>

        <label>
          CIUDAD Y ESTADO DE ENVÍO
          <input
            type="text"
            placeholder="Ej. Morelia, Michoacán"
            value={ciudadEstado}
            onChange={(e) => setCiudadEstado(e.target.value)}
          />
        </label>

        <label className="full">
          ¿QUÉ PIEZAS TE INTERESAN? *
          <textarea
            required
            placeholder="Cuéntanos qué modelos, cantidades o colores te gustaría cotizar..."
            value={piezas}
            onChange={(e) => setPiezas(e.target.value)}
          />
        </label>
      </div>

      <div className="form-submit">
        <small>
          Al enviar aceptas nuestro <a href="#privacidad">Aviso de Privacidad</a>.
        </small>
        <button type="submit">
          <Icon name="message" size={16} />
          <span>Enviar Solicitud por WhatsApp</span>
        </button>
      </div>
    </form>
  );
}