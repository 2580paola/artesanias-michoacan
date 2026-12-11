import { BarcodeBadge, Seal } from "./BrandElements";
import { Icon, pulseElement } from "./Icons";

interface HeroSectionProps {
  onNavigate: (id: string) => void;
  onAnimateSeal: () => void;
}

export function HeroSection({ onNavigate, onAnimateSeal }: HeroSectionProps) {
  return (
    <section className="hero" id="inicio">
      <div className="hero-copy">
        <span className="source-pill">
          <Icon name="sparkle" size={16} /> Directo de talleres familiares de Michoacán, México
        </span>
        <h1>
          Artesanías de <em>Michoacán</em>
        </h1>
        <h2>ÁRBOL DE LA ABUNDANCIA • HECHO CON LAS MANOS</h2>
        <p>
          Cada pieza guarda el alma de nuestra tierra: desde la delicadeza del vidrio soplado y
          pintado a mano en <b>Tlalpujahua</b>, hasta el brillo cálido del cobre martillado y el
          barro bruñido. Lleva a tu hogar obras únicas con historia viva.
        </p>
        <div className="hero-actions">
          <button
            className="primary-button"
            onClick={(e) => {
              pulseElement(e);
              onNavigate("catalogo");
            }}
          >
            Explorar Catálogo <Icon name="arrow" size={18} />
          </button>
          <button
            className="secondary-button"
            onClick={(e) => {
              pulseElement(e);
              onNavigate("contacto");
            }}
          >
            <Icon name="message" size={18} /> Cotizar Pedido Especial
          </button>
        </div>
        <div className="hero-stats">
          <div>
            <b>100%</b>
            <span>Elaboración artesanal</span>
          </div>
          <div>
            <b>Piezas Únicas</b>
            <span>Pinceladas a mano</span>
          </div>
          <div>
            <b>Todo México</b>
            <span>Empaque protegido</span>
          </div>
        </div>
      </div>

      <div className="hero-seal-card">
        <Seal onClickSeal={onAnimateSeal} />
        <div className="seal-meta-row">
          <span>
            <i className="dot-live" /> Taller Certificado
          </span>
          <em>Edición Tradicional</em>
        </div>
        <BarcodeBadge value="7501600000018" label="Código General Michoacán" />
      </div>
    </section>
  );
}