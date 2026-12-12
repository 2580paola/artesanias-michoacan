import { type FormEvent, type MouseEvent, useEffect, useState } from "react";
import { type Product, products, WHATSAPP_NUMBER } from "./components/catalog";
import { Icon, pulseElement } from "./components/Icons";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { StoryAndProcess } from "./components/StoryAndProcess";
import { CatalogSection } from "./components/CatalogSection";
import { ContactAndFooter } from "./components/ContactAndFooter";
import { OrderDrawers } from "./components/OrderDrawers";

export default function App() {
  const [cartItems, setCartItems] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [filter, setFilter] = useState("Todos");
  const [filterTick, setFilterTick] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [toast, setToast] = useState("");
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? "" : curr));
    }, 2400);
  };

  const navigate = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const addProduct = (product: Product, e?: MouseEvent<HTMLButtonElement>) => {
    if (e) pulseElement(e);
    setCartItems((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
    showToast(`Agregado: ${product.name}`);
  };

  const changeQty = (id: number, delta: number, e?: MouseEvent<HTMLButtonElement>) => {
    if (e) pulseElement(e);
    setCartItems((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const totalCount = Object.values(cartItems).reduce((sum, q) => sum + q, 0);
  const totalAmount = Object.entries(cartItems).reduce((sum, [id, q]) => {
    const prod = products.find((p) => p.id === Number(id));
    return sum + (prod ? prod.priceNum * q : 0);
  }, 0);

  const sendCartWhatsApp = () => {
    const resumen = Object.entries(cartItems)
      .map(([id, q]) => {
        const prod = products.find((p) => p.id === Number(id));
        return prod ? `• ${q}x ${prod.name} (${prod.price})` : "";
      })
      .filter(Boolean)
      .join("\n");

    const msg = `Hola, quiero cotizar este pedido de Árbol de la Abundancia (Artesanías de Michoacán):\n\n${resumen}\n\nTotal estimado: $${totalAmount.toLocaleString("es-MX")} MXN`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const submitQuote = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const nombreCompleto = String(data.get("name") || "").trim();
    const whatsappTelefono = String(data.get("phone") || "").trim();
    const tipoPedido = String(data.get("order") || "").trim();
    const ciudadEstado = String(data.get("city") || "").trim();
    const piezasInteres = String(data.get("pieces") || "").trim();

    showToast("Abriendo WhatsApp con tu cotización...");
    form.reset();

    const msg = `Hola, soy ${nombreCompleto} (${whatsappTelefono}). Me interesa: ${piezasInteres}. Tipo de pedido: ${tipoPedido}. Envío a: ${ciudadEstado || "por confirmar"}.`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const visibleProducts =
    filter === "Todos" ? products : products.filter((p) => p.category === filter);

  return (
    <div className="app-shell">
      <style>{`
        *, *::before, *::after {
          box-sizing: border-box;
        }
        html, body {
          margin: 0;
          padding: 0;
          max-width: 100%;
          overflow-x: hidden;
        }
        .app-shell {
          min-height: 100vh;
          width: 100%;
          background: #FCF8F1;
          color: #30231F;
          font-family: "DM Sans", system-ui, -apple-system, sans-serif;
          overflow-x: clip;
        }
        .scroll-progress {
          position: fixed;
          top: 0;
          left: 0;
          height: 4px;
          background: linear-gradient(90deg, #C45D37, #D69C4A, #3E654E);
          z-index: 80;
          transition: width 0.12s ease-out;
        }
        .ui-icon {
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
          flex-shrink: 0;
        }
        button:hover .ui-icon, a:hover .ui-icon {
          transform: scale(1.12);
        }
        .is-tapped {
          animation: tapBounce 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes tapBounce {
          0% { transform: scale(1); }
          35% { transform: scale(0.92); }
          70% { transform: scale(1.06); }
          100% { transform: scale(1); }
        }

        .brand-logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
          display: block;
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .logo-fallback {
          font-family: "Playfair Display", Georgia, serif;
          font-weight: 700;
          color: #C45D37;
          font-size: 1.25rem;
        }

        /* Header */
        .site-header {
          position: sticky;
          top: 0;
          z-index: 40;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.85rem clamp(1rem, 3.5vw, 2.75rem);
          background: rgba(252, 248, 241, 0.94);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #EADCCF;
        }
        .menu-button {
          display: none;
          background: #FFFDF8;
          border: 1px solid #DFCBB2;
          color: #30231F;
          border-radius: 10px;
          padding: 0.45rem;
          cursor: pointer;
          flex-shrink: 0;
        }
        .mini-brand {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: none;
          border: none;
          padding: 0;
          text-align: left;
          color: #30231F;
          cursor: pointer;
          min-width: 0;
        }
        .mini-brand > div:last-child {
          min-width: 0;
        }
        .mini-brand b {
          display: block;
          font-size: 0.95rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .mini-brand small {
          display: block;
          font-size: 0.7rem;
          color: #8A6857;
          letter-spacing: 0.04em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .mini-seal {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #FFFDF8;
          border: 1.5px solid #C45D37;
          display: grid;
          place-items: center;
          overflow: hidden;
          padding: 2px;
          animation: gentleRock 4s ease-in-out infinite;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .mini-brand:hover .mini-seal {
          transform: scale(1.06);
          box-shadow: 0 6px 14px rgba(196, 93, 55, 0.2);
        }

        nav { display: flex; gap: 1.15rem; align-items: center; }
        nav button {
          background: none;
          border: none;
          color: #4D3931;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          position: relative;
          padding: 0.25rem 0;
          white-space: nowrap;
        }
        nav button::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 100%;
          height: 2px;
          background: #C45D37;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.25s ease;
        }
        nav button:hover::after { transform: scaleX(1); transform-origin: left; }

        .order-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: #C45D37;
          color: #FFFDF8;
          border: none;
          border-radius: 999px;
          padding: 0.52rem 0.95rem;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          flex-shrink: 0;
          white-space: nowrap;
          box-shadow: 0 6px 18px rgba(196, 93, 55, 0.25);
          transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s ease, box-shadow 0.2s ease;
        }
        .order-pill:hover {
          transform: translateY(-2px);
          background: #AE4E2B;
          box-shadow: 0 10px 22px rgba(196, 93, 55, 0.32);
        }
        .order-pill span {
          background: #FFFDF8;
          color: #C45D37;
          border-radius: 999px;
          padding: 0.08rem 0.5rem;
          font-size: 0.78rem;
          font-weight: 700;
        }
        .badge-pop { animation: badgePop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
        @keyframes badgePop {
          0% { transform: scale(0.6); }
          60% { transform: scale(1.35); }
          100% { transform: scale(1); }
        }

        /* Hero */
        .hero {
          max-width: 1180px;
          width: 100%;
          margin: 0 auto;
          padding: clamp(1.8rem, 4vw, 2.8rem) clamp(1rem, 4vw, 3rem) clamp(2.5rem, 5vw, 4rem);
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
          gap: clamp(1.6rem, 4vw, 2.5rem);
          align-items: center;
          animation: fadeUp 0.6s ease both;
        }
        .hero-copy, .hero-seal-card {
          min-width: 0;
          width: 100%;
        }
        .source-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: #F4ECE0;
          border: 1px solid #DFCEB8;
          color: #5A4338;
          padding: 0.42rem 0.9rem;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 500;
          max-width: 100%;
          animation: floatY 3.5s ease-in-out infinite;
        }
        .hero h1 {
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(2.15rem, 5.2vw, 4.2rem);
          line-height: 1.06;
          margin: 1rem 0 0.5rem;
          color: #241814;
          overflow-wrap: break-word;
        }
        .hero h1 em { font-style: italic; color: #C45D37; }
        .hero h2 {
          font-size: clamp(0.75rem, 1.8vw, 0.85rem);
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #9C6F44;
          margin: 0 0 1.1rem;
          font-weight: 600;
          line-height: 1.4;
        }
        .hero p { font-size: 1rem; line-height: 1.65; color: #533E34; max-width: 56ch; }
        .hero-actions { display: flex; flex-wrap: wrap; gap: 0.85rem; margin: 1.5rem 0 2rem; }

        .primary-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: #C45D37;
          color: #FFFDF8;
          border: none;
          border-radius: 12px;
          padding: 0.85rem 1.4rem;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 10px 24px rgba(196, 93, 55, 0.25);
          transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s ease, box-shadow 0.2s ease;
        }
        .primary-button:hover {
          background: #AE4E2B;
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(196, 93, 55, 0.32);
        }

        .secondary-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: #FFFDF8;
          color: #30231F;
          border: 1px solid #D9C4AA;
          border-radius: 12px;
          padding: 0.85rem 1.35rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s ease;
        }
        .secondary-button:hover {
          background: #F7EFE3;
          transform: translateY(-2px);
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
          padding-top: 1.3rem;
          border-top: 1px solid #E5D6C3;
        }
        .hero-stats b { display: block; font-size: 1.02rem; color: #241814; }
        .hero-stats span { font-size: 0.78rem; color: #7C5E4F; }

        .hero-seal-card {
          background: #FFFDF8;
          border: 1px solid #E6D7C3;
          border-radius: 26px;
          padding: clamp(1.1rem, 3vw, 1.5rem);
          box-shadow: 0 20px 44px rgba(48, 35, 31, 0.08);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.9rem;
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease;
        }
        .hero-seal-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 48px rgba(48, 35, 31, 0.12);
        }
        .seal-box {
          position: relative;
          width: min(280px, 72vw);
          aspect-ratio: 1 / 1;
          height: auto;
          display: grid;
          place-items: center;
          cursor: pointer;
          animation: floatY 4.5s ease-in-out infinite;
        }
        .seal-box:hover .brand-logo-img {
          transform: scale(1.04);
        }
        .seal-box.spinning .seal-svg {
          animation: spinOnce 0.72s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .seal-svg {
          width: 100%;
          height: 100%;
          padding: 2px;
          display: grid;
          place-items: center;
          overflow: hidden;
          border-radius: 50%;
        }
        .seal-orbit {
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 2px dashed rgba(196, 93, 55, 0.38);
          animation: orbitSpin 18s linear infinite;
          pointer-events: none;
        }
        .seal-chip {
          position: absolute;
          bottom: 0;
          background: #30231F;
          color: #FFFDF8;
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.24rem 0.7rem;
          border-radius: 999px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
          transition: transform 0.22s ease, background-color 0.22s ease;
        }
        .seal-box:hover .seal-chip {
          background: #C45D37;
          transform: translateY(-2px);
        }
        .seal-meta-row {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.4rem;
          font-size: 0.8rem;
          color: #6B5145;
          border-top: 1px solid #EFE4D4;
          padding-top: 0.75rem;
        }
        .seal-meta-row em { font-style: italic; }
        .dot-live {
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #3E654E;
          margin-right: 6px;
          animation: pulseDot 1.6s ease-in-out infinite;
        }

        /* Código de barras compacto y responsivo */
        .barcode-card {
          width: 100%;
          background: #FCF8F1;
          border: 1px dashed #D8C3A5;
          border-radius: 14px;
          padding: 0.7rem 0.85rem;
          text-align: center;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .mini-barcode:hover {
          transform: translateY(-3px);
          border-color: #C45D37;
          box-shadow: 0 10px 22px rgba(196, 93, 55, 0.12);
        }
        .barcode-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.72rem;
          font-weight: 700;
          color: #5A4338;
          margin-bottom: 0.4rem;
        }
        .barcode-top b {
          background: #EFE3D2;
          padding: 0.14rem 0.5rem;
          border-radius: 999px;
          font-size: 0.66rem;
          white-space: nowrap;
        }
        .barcode-scan-wrap {
          position: relative;
          overflow: hidden;
          border-radius: 8px;
          background: #FFFFFF;
          border: 1px solid #EDE1D1;
          padding: 0.28rem 0.5rem;
          display: grid;
          place-items: center;
          width: 100%;
        }
        .barcode-mini-img {
          max-height: 44px;
          width: auto;
          max-width: 150px;
          object-fit: contain;
          display: block;
          transition: transform 0.3s ease;
        }
        .mini-barcode:hover .barcode-mini-img,
        .mini-barcode:hover .mini-svg {
          transform: scale(1.05);
        }
        .barcode-svg,
        .mini-svg {
          width: 100%;
          max-width: 150px;
          max-height: 44px;
          height: auto;
          display: block;
          margin: 0 auto;
          transition: transform 0.3s ease;
        }
        .scan-beam {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 28px;
          left: -35px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(196, 93, 55, 0.28),
            transparent
          );
          animation: barcodeSweep 3.4s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes barcodeSweep {
          0% { left: -35px; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { left: 110%; opacity: 0; }
        }
        .barcode-sub {
          display: block;
          margin-top: 0.38rem;
          font-size: 0.68rem;
          color: #7C5E4F;
          line-height: 1.35;
          overflow-wrap: break-word;
        }
        .barcode-url-form {
          margin-top: 0.55rem;
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          width: 100%;
        }
        .barcode-url-form input {
          flex: 1 1 150px;
          min-width: 0;
          background: #FFFDF8;
          border: 1px solid #DECBB4;
          border-radius: 8px;
          padding: 0.4rem 0.6rem;
          font-size: 0.74rem;
          color: #30231F;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .barcode-url-form input:focus {
          outline: none;
          border-color: #C45D37;
          box-shadow: 0 0 0 2px rgba(196, 93, 55, 0.14);
        }
        .barcode-url-form button {
          background: #30231F;
          color: #FFFDF8;
          border: none;
          border-radius: 8px;
          padding: 0.4rem 0.75rem;
          font-size: 0.72rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: transform 0.18s ease, background-color 0.18s ease;
        }
        .barcode-url-form button:hover {
          background: #C45D37;
          transform: translateY(-1px);
        }

        .section-space { padding: clamp(2.8rem, 6vw, 4.2rem) clamp(1rem, 4vw, 3rem); }
        .story, .contact { max-width: 1180px; margin: 0 auto; width: 100%; }
        .center-heading { text-align: center; max-width: 68ch; margin: 0 auto 2.4rem; }
        .center-heading > span, .section-kicker {
          display: block;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #B55634;
          margin-bottom: 0.45rem;
        }
        .center-heading h2, .catalog-top h2, .contact-info h2 {
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(1.8rem, 3.8vw, 2.9rem);
          margin: 0 0 0.7rem;
          color: #241814;
        }
        .center-heading p, .catalog-top p, .contact-info > p {
          color: #5A4439;
          line-height: 1.65;
          margin: 0;
        }

        .value-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.3rem;
        }
        .value-grid article {
          background: #FFFDF8;
          border: 1px solid #E6D7C3;
          border-radius: 20px;
          padding: 1.5rem;
          cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .value-grid article:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 32px rgba(48, 35, 31, 0.08);
        }
        .value-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          margin-bottom: 1rem;
          animation: floatY 3.2s ease-in-out infinite;
        }
        .value-icon.coral { background: #FBE6DC; color: #C45D37; }
        .value-icon.green { background: #E3EFE7; color: #3E654E; }
        .value-icon.gold { background: #F9EED8; color: #B67D2B; }
        .value-grid h3 { margin: 0 0 0.5rem; font-size: 1.12rem; }
        .value-grid p { margin: 0; color: #5D473C; font-size: 0.92rem; line-height: 1.55; }

        .catalog { background: #F7F1E6; border-top: 1px solid #E8DAC7; border-bottom: 1px solid #E8DAC7; }
        .catalog-top {
          max-width: 1180px;
          margin: 0 auto 2rem;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 1.2rem;
        }
        .filter-row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .filter-row button {
          background: #FFFDF8;
          border: 1px solid #DECBB4;
          color: #4D3931;
          border-radius: 999px;
          padding: 0.48rem 0.95rem;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .filter-row button:hover {
          transform: translateY(-2px);
        }
        .filter-row button.active {
          background: #2C201C;
          color: #FFFDF8;
          border-color: #2C201C;
        }
        .product-grid {
          max-width: 1180px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.3rem;
        }
        .product-card {
          background: #FFFDF8;
          border: 1px solid #E6D7C3;
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-width: 0;
          animation: cardPop 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) both;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 34px rgba(48, 35, 31, 0.09);
        }
        .product-visual {
          position: relative;
          height: 175px;
          background: #FBF4E8;
          display: grid;
          place-items: center;
          border-bottom: 1px solid #EFE3D2;
        }
        .product-badge {
          position: absolute;
          top: 0.75rem;
          left: 0.75rem;
          background: #FFFDF8;
          border: 1px solid #E2D1BC;
          color: #5A4338;
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.22rem 0.6rem;
          border-radius: 999px;
        }
        .view-button {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid #E2D1BC;
          background: #FFFDF8;
          color: #4D3931;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .view-button:hover { background: #C45D37; color: #FFFDF8; border-color: #C45D37; transform: scale(1.08); }
        .art-ring {
          width: 112px;
          height: 112px;
          border-radius: 50%;
          border: 2px dashed #C45D37;
          display: grid;
          place-items: center;
          cursor: pointer;
          animation: gentleRock 4.2s ease-in-out infinite;
        }
        .product-art { width: 82px; height: 72px; }
        .product-art path, .product-art circle { stroke: #4C2F23; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }

        .product-copy { padding: 1.2rem; display: flex; flex-direction: column; flex: 1; }
        .product-meta {
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
          font-size: 0.72rem;
          color: #8A6857;
          margin-bottom: 0.4rem;
        }
        .product-copy h3 { margin: 0 0 0.45rem; font-size: 1.08rem; }
        .product-copy p { margin: 0 0 1rem; font-size: 0.86rem; color: #5D473C; line-height: 1.5; flex: 1; }
        .product-buy {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.5rem;
          padding-top: 0.85rem;
          border-top: 1px solid #EFE3D2;
        }
        .product-buy span { display: block; font-size: 0.68rem; text-transform: uppercase; color: #8A6857; }
        .product-buy b { font-size: 1.08rem; color: #241814; }
        .product-buy button {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: #C45D37;
          color: #FFFDF8;
          border: none;
          border-radius: 10px;
          padding: 0.52rem 0.9rem;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .product-buy button:hover { background: #AE4E2B; transform: translateY(-2px); }

        .process { background: #3E654E; color: #F7F4EC; }
        .center-heading.light h2 { color: #FFFDF8; }
        .center-heading.light > span { color: #E4B86A; }
        .center-heading.light p { color: #DCE6DF; }
        .process-grid {
          max-width: 1180px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.2rem;
        }
        .process-grid article {
          background: #335541;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 18px;
          padding: 1.4rem;
          cursor: pointer;
          transition: transform 0.25s ease;
        }
        .process-grid article:hover { transform: translateY(-6px); }
        .step-num {
          display: inline-grid;
          place-items: center;
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: #D69C4A;
          color: #241814;
          font-weight: 700;
          font-size: 0.88rem;
          margin-bottom: 0.85rem;
        }
        .process-grid h3 { margin: 0 0 0.5rem; font-size: 1.05rem; color: #FFFDF8; }
        .process-grid p { margin: 0; font-size: 0.86rem; color: #DCE6DF; line-height: 1.55; }

        .contact {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
          gap: 2rem;
          align-items: start;
        }
        .contact-info, .quote-form { min-width: 0; width: 100%; }
        .contact-facts { display: flex; flex-direction: column; gap: 0.85rem; margin: 1.4rem 0; }
        .contact-facts > div {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          background: #FFFDF8;
          border: 1px solid #E6D7C3;
          border-radius: 16px;
          padding: 0.9rem 1rem;
          cursor: pointer;
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }
        .contact-facts > div:hover {
          transform: translateX(4px);
          box-shadow: 0 8px 20px rgba(48, 35, 31, 0.06);
        }
        .fact-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }
        .fact-icon.green { background: #E3EFE7; color: #3E654E; }
        .fact-icon.coral { background: #FBE6DC; color: #C45D37; }
        .fact-icon.gold { background: #F9EED8; color: #B67D2B; }
        .contact-facts p { margin: 0; font-size: 0.85rem; color: #533E34; overflow-wrap: break-word; }
        .contact-facts b { display: block; color: #241814; margin-bottom: 0.15rem; }

        .faq-list { display: flex; flex-direction: column; gap: 0.65rem; }
        .faq {
          background: #FFFDF8;
          border: 1px solid #E6D7C3;
          border-radius: 14px;
          overflow: hidden;
        }
        .faq > button {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.6rem;
          text-align: left;
          background: none;
          border: none;
          padding: 0.85rem 1rem;
          font-size: 0.88rem;
          font-weight: 600;
          color: #30231F;
          cursor: pointer;
        }
        .faq p {
          margin: 0;
          padding: 0 1rem 0.9rem;
          font-size: 0.84rem;
          color: #5D473C;
          line-height: 1.5;
        }

        .quote-form {
          background: #FFFDF8;
          border: 1px solid #E6D7C3;
          border-radius: 24px;
          padding: clamp(1.2rem, 3vw, 1.8rem);
          box-shadow: 0 14px 32px rgba(48, 35, 31, 0.06);
        }
        .quote-form h3 { margin: 0 0 0.35rem; font-size: 1.35rem; }
        .quote-form > p { margin: 0 0 1.3rem; font-size: 0.88rem; color: #6B5145; }
        .form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
        .form-grid label { display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.78rem; font-weight: 600; color: #4D3931; min-width: 0; }
        .form-grid .full { grid-column: 1 / -1; }
        .form-grid input, .form-grid select, .form-grid textarea {
          width: 100%;
          min-width: 0;
          background: #FCF8F1;
          border: 1px solid #DECBB4;
          border-radius: 10px;
          padding: 0.65rem 0.8rem;
          font-family: inherit;
          font-size: 0.88rem;
          color: #241814;
        }
        .form-grid textarea { min-height: 92px; resize: vertical; }
        .form-submit {
          margin-top: 1.2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.8rem;
        }
        .form-submit small { color: #7C5E4F; }
        .form-submit a { color: #C45D37; }
        .form-submit button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          background: #3E654E;
          color: #FFFDF8;
          border: none;
          border-radius: 11px;
          padding: 0.75rem 1.25rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .form-submit button:hover { background: #31523E; transform: translateY(-2px); }

        footer {
          background: #2A1D18;
          color: #E8DDD0;
          padding: 2rem clamp(1rem, 4vw, 3rem);
        }
        .footer-top {
          max-width: 1180px;
          margin: 0 auto 1.2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .footer-brand b { display: block; font-family: "Playfair Display", Georgia, serif; font-size: 1.15rem; color: #FFFDF8; }
        .footer-brand span { font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: #C5A894; }
        .socials { display: flex; gap: 0.6rem; }
        .socials a {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          color: #FFFDF8;
          display: grid;
          place-items: center;
          text-decoration: none;
          font-size: 0.8rem;
          font-weight: 700;
        }
        .footer-bottom {
          max-width: 1180px;
          margin: 0 auto;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          font-size: 0.78rem;
          color: #B9A393;
        }
        .footer-bottom a { color: #D7C2B2; text-decoration: none; margin-right: 1rem; }

        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(28, 18, 14, 0.56);
          backdrop-filter: blur(3px);
          z-index: 60;
          display: grid;
          place-items: center;
          padding: 1rem;
        }
        .overlay.drawer-overlay { display: flex; justify-content: flex-end; padding: 0; }
        .modal-box {
          position: relative;
          width: min(450px, 100%);
          max-height: 92vh;
          overflow-y: auto;
          background: #FCF8F1;
          border: 1px solid #E6D7C3;
          border-radius: 22px;
          padding: 1.4rem;
          animation: cardPop 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .modal-x {
          position: absolute;
          top: 0.9rem;
          right: 0.9rem;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid #DECBB4;
          background: #FFFDF8;
          display: grid;
          place-items: center;
          cursor: pointer;
        }
        .modal-preview { height: 110px; display: grid; place-items: center; margin-bottom: 0.75rem; }
        .modal-specs {
          margin: 0.75rem 0;
          padding: 0.55rem 0.85rem;
          background: #F4ECE0;
          border-radius: 10px;
          font-size: 0.82rem;
          font-weight: 600;
        }

        .drawer-panel {
          width: min(390px, 100vw);
          height: 100%;
          background: #FCF8F1;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          animation: slideInRight 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .drawer-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 0.9rem;
          border-bottom: 1px solid #E6D7C3;
        }
        .drawer-head h3 { margin: 0; }
        .drawer-head button {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid #DECBB4;
          background: #FFFDF8;
          display: grid;
          place-items: center;
          cursor: pointer;
        }
        .drawer-list { flex: 1; overflow-y: auto; padding: 0.9rem 0; display: flex; flex-direction: column; gap: 0.75rem; }
        .drawer-row {
          background: #FFFDF8;
          border: 1px solid #E6D7C3;
          border-radius: 14px;
          padding: 0.75rem 0.9rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.6rem;
        }
        .drawer-row b { display: block; font-size: 0.88rem; }
        .drawer-row span { font-size: 0.78rem; color: #7C5E4F; }
        .qty-box { display: flex; align-items: center; gap: 0.35rem; }
        .qty-box button {
          width: 26px;
          height: 26px;
          border-radius: 7px;
          border: 1px solid #DECBB4;
          background: #FCF8F1;
          display: grid;
          place-items: center;
          cursor: pointer;
        }
        .drawer-foot { border-top: 1px solid #E6D7C3; padding-top: 1rem; }
        .drawer-total { display: flex; justify-content: space-between; font-size: 1.05rem; margin-bottom: 0.85rem; }
        .w-full { width: 100%; justify-content: center; }

        .toast {
          position: fixed;
          bottom: 1rem;
          right: 1rem;
          left: auto;
          max-width: calc(100vw - 2rem);
          z-index: 90;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #2A1D18;
          color: #FFFDF8;
          padding: 0.75rem 1.1rem;
          border-radius: 14px;
          font-size: 0.84rem;
          font-weight: 600;
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.22);
          animation: cardPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes floatY {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes gentleRock {
          0%, 100% { transform: rotate(-2.5deg); }
          50% { transform: rotate(2.5deg); }
        }
        @keyframes spinOnce {
          0% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(180deg) scale(1.12); }
          100% { transform: rotate(360deg) scale(1); }
        }
        @keyframes orbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulseDot {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.65; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes cardPop {
          from { opacity: 0; transform: scale(0.92) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        /* Pantallas intermedias / Tablet (<= 1024px) */
        @media (max-width: 1024px) {
          .site-header {
            padding: 0.75rem 1.25rem;
          }
          nav {
            gap: 0.85rem;
          }
          nav button {
            font-size: 0.84rem;
          }
          .order-pill {
            padding: 0.48rem 0.8rem;
            font-size: 0.8rem;
          }
        }

        /* Tablet (<= 900px) */
        @media (max-width: 900px) {
          .hero, .contact {
            grid-template-columns: minmax(0, 1fr);
          }
          .hero-seal-card {
            max-width: 520px;
            margin: 0 auto;
          }
          .value-grid, .product-grid, .process-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        /* Móvil (<= 640px) */
        @media (max-width: 640px) {
          .site-header {
            padding: 0.65rem 0.75rem;
            gap: 0.45rem;
          }
          .menu-button {
            display: grid;
          }
          .mini-seal {
            width: 36px;
            height: 36px;
          }
          .mini-brand b {
            font-size: 0.84rem;
          }
          .mini-brand small {
            display: none;
          }
          .order-pill {
            padding: 0.44rem 0.7rem;
            font-size: 0.78rem;
            gap: 0.35rem;
          }
          nav {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: #FCF8F1;
            flex-direction: column;
            align-items: stretch;
            padding: 0.9rem 1rem;
            gap: 0.6rem;
            border-bottom: 1px solid #E6D7C3;
            box-shadow: 0 12px 24px rgba(48, 35, 31, 0.08);
          }
          nav.open {
            display: flex;
          }
          nav button {
            text-align: left;
            padding: 0.45rem 0;
          }
          .source-pill {
            font-size: 0.73rem;
            padding: 0.38rem 0.75rem;
          }
          .hero-actions {
            flex-direction: column;
          }
          .hero-actions button {
            width: 100%;
          }
          .hero-stats {
            grid-template-columns: 1fr;
            gap: 0.75rem;
          }
          .barcode-url-form button {
            width: 100%;
          }
          .value-grid, .product-grid, .process-grid, .form-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .form-submit {
            flex-direction: column;
            align-items: stretch;
          }
          .form-submit button {
            width: 100%;
          }
          .toast {
            left: 1rem;
            right: 1rem;
            justify-content: center;
          }
        }
      `}</style>

      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />

      <Navbar
        menuOpen={menuOpen}
        totalCount={totalCount}
        onToggleMenu={() => setMenuOpen((v) => !v)}
        onNavigate={navigate}
        onOpenCart={() => setCartOpen(true)}
      />

      <HeroSection
        onNavigate={navigate}
        onAnimateSeal={() => showToast("¡Árbol de la Abundancia en movimiento!")}
      />

      <StoryAndProcess />

      <CatalogSection
        products={visibleProducts}
        filter={filter}
        filterTick={filterTick}
        onSelectFilter={(cat: string) => {
          setFilter(cat);
          setFilterTick((t) => t + 1);
        }}
        onViewProduct={setSelectedProduct}
        onAddProduct={addProduct}
      />

      <ContactAndFooter
        openFaq={openFaq}
        onToggleFaq={(idx) => setOpenFaq(openFaq === idx ? null : idx)}
        onSubmitQuote={submitQuote}
      />

      <OrderDrawers
        selectedProduct={selectedProduct}
        cartOpen={cartOpen}
        cartItems={cartItems}
        totalCount={totalCount}
        totalAmount={totalAmount}
        onCloseProduct={() => setSelectedProduct(null)}
        onCloseCart={() => setCartOpen(false)}
        onAddProduct={addProduct}
        onChangeQty={changeQty}
        onNavigateCatalog={() => {
          setCartOpen(false);
          navigate("catalogo");
        }}
        onSendWhatsApp={sendCartWhatsApp}
      />

      {toast && (
        <div className="toast">
          <Icon name="check" size={17} /> {toast}
        </div>
      )}
    </div>
  );
}