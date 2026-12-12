import { BrandLogo } from "./BrandElements";
import { Icon, pulseElement } from "./Icons";

interface NavbarProps {
  menuOpen: boolean;
  totalCount: number;
  onToggleMenu: () => void;
  onNavigate: (id: string) => void;
  onOpenCart: () => void;
}

const navLinks = [
  { id: "inicio", label: "Inicio" },
  { id: "historia", label: "Historia" },
  { id: "catalogo", label: "Catálogo" },
  { id: "proceso", label: "Proceso" },
  { id: "contacto", label: "Contacto" },
];

export function Navbar({
  menuOpen,
  totalCount,
  onToggleMenu,
  onNavigate,
  onOpenCart,
}: NavbarProps) {
  return (
    <header className="site-header">
      <button
        type="button"
        className="menu-button"
        onClick={(e) => {
          pulseElement(e);
          onToggleMenu();
        }}
        aria-label="Abrir menú"
      >
        <Icon name="menu" />
      </button>

      <button
        type="button"
        className="mini-brand"
        onClick={(e) => {
          pulseElement(e);
          onNavigate("inicio");
        }}
        aria-label="Ir al inicio"
      >
        <span className="mini-seal">
          <BrandLogo />
        </span>
        <span>
          <b>Árbol de la Abundancia</b>
          <small>ARTESANÍAS DE MICHOACÁN • HECHO A MANO</small>
        </span>
      </button>

      <nav className={menuOpen ? "open" : ""} aria-label="Navegación principal">
        {navLinks.map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={(e) => {
              pulseElement(e);
              onNavigate(item.id);
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button
        type="button"
        className="order-pill"
        onClick={(e) => {
          pulseElement(e);
          onOpenCart();
        }}
        aria-label={`Mi Pedido, ${totalCount} artículos`}
      >
        <Icon name="bag" size={16} /> Mi Pedido{" "}
        <span key={totalCount} className={totalCount > 0 ? "badge-pop" : ""}>
          {totalCount}
        </span>
      </button>
    </header>
  );
}