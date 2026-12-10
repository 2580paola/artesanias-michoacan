import { FormEvent, useState } from "react";

type IconName =
  | "arrow"
  | "bag"
  | "card"
  | "check"
  | "chevron"
  | "clock"
  | "eye"
  | "hand"
  | "map"
  | "menu"
  | "message"
  | "plus"
  | "shield"
  | "sparkle";

const iconPaths: Record<IconName, React.ReactNode> = {
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  bag: (
    <>
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18M7 15h4" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m8 10 4 4 4-4" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  hand: (
    <path d="M8 12V7a1.5 1.5 0 0 1 3 0v4-6a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v5-2a1.5 1.5 0 0 1 3 0v4c0 5-3 7-7 7h-1c-3 0-5-2-7-5l-2-3a1.7 1.7 0 0 1 3-2l2 2" />
  ),
  map: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  message: <path d="M21 12a8 8 0 0 1-8 8 9 9 0 0 1-4-.9L3 21l1.8-5A8 8 0 1 1 21 12Z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  shield: (
    <>
      <path d="M12 3 5 6v5c0 4.6 2.8 8 7 10 4.2-2 7-5.4 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  sparkle: (
    <path d="m12 2 1.4 5.6L19 9l-5.6 1.4L12 16l-1.4-5.6L5 9l5.6-1.4L12 2Zm6 13 .7 2.3L21 18l-2.3.7L18 21l-.7-2.3L15 18l2.3-.7L18 15Z" />
  ),
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

function ArtisanTree({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      className={compact ? "artisan-tree compact" : "artisan-tree"}
      viewBox="0 0 260 250"
      role="img"
      aria-label="Árbol artesanal decorado con esferas y vasija"
    >
      <path
        className="tree-branch"
        d="M130 194V82M130 115 89 81M130 130l46-45M130 148 74 122M130 99l-20-34M130 101l20-40"
      />
      <path
        className="tree-leaf"
        d="m86 80-17-14 5-9 20 7-8 16Zm95 2 17-14-5-9-20 7 8 16ZM108 65 98 43l9-5 13 20-12 7Zm43-4 9-23 10 4-7 24-12-5Z"
      />
      <circle cx="84" cy="105" r="15" fill="#E6A549" stroke="#5A3024" strokeWidth="3" />
      <circle cx="181" cy="109" r="15" fill="#BE5937" stroke="#5A3024" strokeWidth="3" />
      <circle cx="130" cy="99" r="15" fill="#3E654E" stroke="#5A3024" strokeWidth="3" />
      <circle cx="104" cy="139" r="13" fill="#F0BE67" stroke="#5A3024" strokeWidth="3" />
      <circle cx="158" cy="142" r="13" fill="#C86A43" stroke="#5A3024" strokeWidth="3" />
      <g fill="#F7E6C4">
        <circle cx="79" cy="101" r="2" />
        <circle cx="88" cy="110" r="2" />
        <circle cx="176" cy="104" r="2" />
        <path d="M187 111h-11" stroke="#F7E6C4" strokeWidth="2" />
        <circle cx="130" cy="95" r="3" />
      </g>
      <path
        d="M92 181h76l-8 55c-19 10-42 10-60 0l-8-55Z"
        fill="#B95737"
        stroke="#5A3024"
        strokeWidth="4"
      />
      <path
        d="M92 190c-20-5-20 22 2 19M168 190c20-5 20 22-2 19"
        fill="none"
        stroke="#5A3024"
        strokeWidth="4"
      />
      <path d="M88 179h84" stroke="#5A3024" strokeWidth="6" strokeLinecap="round" />
      <g fill="#E7A84D">
        <circle cx="116" cy="203" r="3" />
        <circle cx="140" cy="210" r="3" />
        <circle cx="124" cy="225" r="3" />
        <circle cx="151" cy="228" r="3" />
      </g>
      <g fill="#E5A34B">
        <path d="m61 48 5 9 10 1-7 7 2 10-10-5-9 5 2-10-7-7 10-1 4-9Z" />
        <path d="m203 43 4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1 4-8Z" />
      </g>
    </svg>
  );
}

function Seal() {
  return (
    <div className="seal" aria-label="Artesanías de Michoacán, hecho a mano">
      <svg viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="168" fill="none" stroke="#C45D37" strokeWidth="4" />
        <circle cx="200" cy="200" r="154" fill="none" stroke="#D69C4A" strokeWidth="2" />
        <path id="sealPath" d="M78 225a126 126 0 0 1 244 0" fill="none" />
        <text className="seal-text">
          <textPath href="#sealPath" startOffset="50%" textAnchor="middle">
            ARTESANÍAS DE MICHOACÁN
          </textPath>
        </text>
        <foreignObject x="90" y="75" width="220" height="230">
          <ArtisanTree />
        </foreignObject>
        <path d="M78 291h244l-31 43H109l-31-43Z" fill="#FFFCF6" stroke="#C45D37" strokeWidth="3" />
        <text x="200" y="320" textAnchor="middle" className="ribbon-text">
          HECHO A MANO
        </text>
      </svg>
    </div>
  );
}

const products = [
  {
    id: 1,
    badge: "Más Vendido",
    category: "Esferas Artesanales",
    origin: "Tlalpujahua, Michoacán",
    name: "Set de 6 Esferas Pintadas a Mano",
    text: "Colección de seis esferas de vidrio soplado a pulmón, plateadas por dentro y decoradas a pincel.",
    price: "$480 MXN",
    art: "spheres",
  },
  {
    id: 2,
    badge: "Edición Especial",
    category: "Esferas Artesanales",
    origin: "Tlalpujahua y Metepec",
    name: "Árbol de la Vida con Esferas",
    text: "Pieza escultórica inspirada en la tradición artesanal: árbol frondoso montado sobre vasija de barro.",
    price: "$890 MXN",
    art: "tree",
  },
  {
    id: 3,
    badge: "Pieza Única",
    category: "Cobre y Madera",
    origin: "Santa Clara del Cobre, Michoacán",
    name: "Vasija de Cobre Martillado",
    text: "Olla tradicional con asas forjadas y textura martillada a mano que refleja la luz cálida del fuego.",
    price: "$1,250 MXN",
    art: "pot",
  },
  {
    id: 4,
    badge: "Libre de Plomo",
    category: "Cerámica y Barro",
    origin: "Capula / Tzintzuntzan, Michoacán",
    name: "Juego de 4 Tazas de Barro Bruñido",
    text: "Set de cuatro tazas artesanales ideales para café de olla o chocolate caliente. Decoradas a mano.",
    price: "$540 MXN",
    art: "cups",
  },
  {
    id: 5,
    badge: "Temporada",
    category: "Esferas Artesanales",
    origin: "Tlalpujahua, Michoacán",
    name: "Esfera Gigante Edición Monarca",
    text: "Esfera conmemorativa pintada a mano con mariposas Monarca en vuelo sobre tonos ámbar y crema.",
    price: "$320 MXN",
    art: "butterfly",
  },
  {
    id: 6,
    badge: "Tradición Ancestral",
    category: "Cobre y Madera",
    origin: "Uruapan, Michoacán",
    name: "Caja Decorativa Maqueada",
    text: "Alhajero tallado en madera suave y decorado mediante la técnica prehispánica del maque.",
    price: "$760 MXN",
    art: "box",
  },
];

function ProductArt({ type }: { type: string }) {
  if (type === "tree") return <ArtisanTree compact />;
  return (
    <svg className={`product-art art-${type}`} viewBox="0 0 180 150" aria-hidden="true">
      {type === "spheres" && (
        <>
          <path d="M52 15v45M90 15v50M130 15v44" />
          <circle cx="52" cy="78" r="22" fill="#C45D37" />
          <circle cx="90" cy="91" r="26" fill="#D69C4A" />
          <circle cx="130" cy="79" r="22" fill="#3E654E" />
          <g fill="#F8E5BD">
            <circle cx="45" cy="74" r="3" />
            <circle cx="59" cy="85" r="3" />
            <circle cx="83" cy="87" r="4" />
            <circle cx="98" cy="96" r="4" />
            <circle cx="130" cy="76" r="4" />
          </g>
        </>
      )}
      {type === "pot" && (
        <>
          <path d="M48 53h84l-8 61c-22 18-46 18-68 0l-8-61Z" fill="#B95737" />
          <path d="M45 50h90M49 65c-24-6-22 29 2 23M131 65c24-6 22 29-2 23" fill="none" />
          <g fill="#E5A34B">
            <circle cx="74" cy="81" r="4" />
            <circle cx="96" cy="92" r="4" />
            <circle cx="111" cy="75" r="3" />
          </g>
        </>
      )}
      {type === "cups" && (
        <>
          <path d="M76 53h55v58c-14 12-42 12-55 0V53Z" fill="#9C452F" />
          <path d="M131 62c27-8 28 37 0 29" fill="none" />
          <path d="M43 73h50v53c-13 11-37 11-50 0V73Z" fill="#C76240" />
          <path d="M93 82c24-7 25 33 0 26" fill="none" />
          <circle cx="63" cy="98" r="4" fill="#F4D6A2" />
          <circle cx="80" cy="108" r="3" fill="#F4D6A2" />
        </>
      )}
      {type === "butterfly" && (
        <>
          <path d="M84 25h12v10H84z" fill="#D69C4A" />
          <circle cx="90" cy="80" r="48" fill="#FFF8EB" />
          <circle cx="90" cy="80" r="40" fill="none" stroke="#C45D37" strokeWidth="3" />
          <path
            d="M90 78c-10-19-29-18-29-3 0 11 15 17 29 29 14-12 29-18 29-29 0-15-19-16-29 3Z"
            fill="#E5A34B"
            stroke="#5A3024"
            strokeWidth="3"
          />
          <path d="M90 78v20M64 129h52" />
        </>
      )}
      {type === "box" && (
        <>
          <path d="M42 55h96v63H42z" fill="#392820" />
          <path d="M38 50h104v12H38z" fill="#D3A044" />
          <circle cx="68" cy="86" r="6" fill="#49705A" />
          <circle cx="91" cy="86" r="8" fill="#C96441" />
          <circle cx="115" cy="86" r="6" fill="#6E8668" />
        </>
      )}
    </svg>
  );
}

const categories = ["Todos", "Esferas Artesanales", "Cerámica y Barro", "Cobre y Madera"];

export default function App() {
  const [cart, setCart] = useState(0);
  const [filter, setFilter] = useState("Todos");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [toast, setToast] = useState("");

  const navigate = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const addProduct = (name: string) => {
    setCart((value) => value + 1);
    setToast(`${name} se agregó a tu pedido`);
    window.setTimeout(() => setToast(""), 2500);
  };

  const submitQuote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hola, soy ${data.get("name")}. Me interesa: ${data.get("pieces")}. Tipo de pedido: ${data.get("order")}. Envío a: ${data.get("city") || "por confirmar"}.`;
    window.open(
      `https://wa.me/524471000000?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  const visibleProducts =
    filter === "Todos" ? products : products.filter((product) => product.category === filter);

  return (
    <main>
      <header className="site-header">
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <Icon name="menu" />
        </button>
        <button className="mini-brand" onClick={() => navigate("inicio")} aria-label="Ir al inicio">
          <span className="mini-seal">
            <ArtisanTree compact />
          </span>
          <span>
            <b>Artesanías de Michoacán</b>
            <small>Arte • Tradición • Hecho a mano</small>
          </span>
        </button>
        <nav className={menuOpen ? "open" : ""} aria-label="Navegación principal">
          <button onClick={() => navigate("inicio")}>Inicio</button>
          <button onClick={() => navigate("historia")}>Historia</button>
          <button onClick={() => navigate("catalogo")}>Catálogo</button>
          <button onClick={() => navigate("proceso")}>Proceso</button>
          <button onClick={() => navigate("contacto")}>Contacto</button>
        </nav>
        <button className="order-pill" onClick={() => navigate("catalogo")}>
          <Icon name="bag" size={16} /> Mi Pedido <span>{cart}</span>
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <span className="source-pill">
            <Icon name="sparkle" size={17} /> Directo de talleres familiares de Michoacán, México
          </span>
          <h1>
            Artesanías de <em>Michoacán</em>
          </h1>
          <h2>Arte • Tradición • Hecho a mano</h2>
          <p>
            Cada pieza guarda el alma de nuestra tierra: desde la delicadeza del vidrio soplado y
            pintado a mano en <b>Tlalpujahua</b>, hasta el brillo cálido del cobre martillado y el
            barro bruñido. Lleva a tu hogar obras únicas con historia viva.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => navigate("catalogo")}>
              Explorar Catálogo <Icon name="arrow" size={18} />
            </button>
            <button className="secondary-button" onClick={() => navigate("contacto")}>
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
          <Seal />
          <div>
            <span>
              <i /> Taller Certificado
            </span>
            <em>Edición Tradicional</em>
          </div>
        </div>
      </section>

      <section className="story section-space" id="historia">
        <div className="center-heading">
          <span>El corazón de nuestro taller</span>
          <h2>Nuestra Historia y Tradición</h2>
          <p>
            Nacimos entre montañas boscosas y pueblos mágicos de Michoacán, donde el oficio
            artesanal se hereda de generación en generación. Cada esfera soplada a pulmón, cada
            vasija martillada y cada pincelada sobre barro cuentan la paciencia y el orgullo de
            manos mexicanas.
          </p>
        </div>
        <div className="value-grid">
          <article>
            <span className="value-icon coral">
              <Icon name="hand" />
            </span>
            <h3>100% Hecho a Mano</h3>
            <p>
              No trabajamos en serie industrial. Cada pieza es moldeada, pintada y decorada
              individualmente, logrando variaciones sutiles que garantizan su autenticidad.
            </p>
          </article>
          <article>
            <span className="value-icon green">
              <Icon name="sparkle" />
            </span>
            <h3>Identidad Michoacana</h3>
            <p>
              Nos inspiramos en la flora silvestre, el santuario de la mariposa Monarca, las esferas
              de Tlalpujahua y la maestría alfarera y metalúrgica de nuestra región.
            </p>
          </article>
          <article>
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

      <section className="catalog section-space" id="catalogo">
        <div className="catalog-top">
          <div>
            <span className="section-kicker">Piezas con historia</span>
            <h2>Catálogo de Piezas</h2>
            <p>
              Explora nuestras piezas disponibles para compra individual o pedidos especiales por
              mayoreo. Agrega tus favoritas a tu lista para cotizar al instante.
            </p>
          </div>
          <div className="filter-row" role="group" aria-label="Filtrar productos">
            {categories.map((category) => (
              <button
                key={category}
                className={filter === category ? "active" : ""}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-visual">
                <span className="product-badge">{product.badge}</span>
                <button className="view-button" aria-label={`Ver ${product.name}`}>
                  <Icon name="eye" size={15} />
                </button>
                <span className={`art-ring ring-${product.id}`}>
                  <ProductArt type={product.art} />
                </span>
              </div>
              <div className="product-copy">
                <div className="product-meta">
                  <span>{product.category}</span>
                  <span>{product.origin}</span>
                </div>
                <h3>{product.name}</h3>
                <p>{product.text}</p>
                <div className="product-buy">
                  <div>
                    <span>Precio taller</span>
                    <b>{product.price}</b>
                  </div>
                  <button onClick={() => addProduct(product.name)}>
                    <Icon name="plus" size={16} /> Agregar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process section-space" id="proceso">
        <div className="center-heading light">
          <span>Saberes ancestrales</span>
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
          ].map(([title, text], index) => (
            <article key={title}>
              <span>{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact section-space" id="contacto">
        <div className="contact-info">
          <span className="section-kicker">Atención personalizada</span>
          <h2>Envíos y Contacto</h2>
          <p>
            ¿Buscas un regalo especial, decoración para tu hogar o surtir tu tienda con artesanía
            auténtica de Michoacán? Escríbenos y te asesoramos con gusto.
          </p>
          <div className="contact-facts">
            <div>
              <span className="fact-icon green">
                <Icon name="map" />
              </span>
              <p>
                <b>Taller y Origen</b>Tlalpujahua de Rayón, Michoacán, México
              </p>
            </div>
            <div>
              <span className="fact-icon coral">
                <Icon name="clock" />
              </span>
              <p>
                <b>Tiempos de Elaboración y Envío</b>Piezas en existencia: 24–48 hrs. Pedidos
                personalizados o mayoreo: 5 a 10 días hábiles.
              </p>
            </div>
            <div>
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
              (item, index) => (
                <div className={openFaq === index ? "faq open" : "faq"} key={item}>
                  <button onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                    {item}
                    <Icon name="chevron" size={16} />
                  </button>
                  <p>
                    {index === 0
                      ? "Todos los envíos viajan asegurados y con embalaje multicapa. Si una pieza llega dañada, la reemplazamos sin costo."
                      : "Ofrecemos precios especiales desde 12 piezas y desarrollamos colores o detalles para eventos, empresas y tiendas."}
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
        <form className="quote-form" onSubmit={submitQuote}>
          <h3>Solicitar Cotización o Información</h3>
          <p>Completa tus datos y te responderemos a la brevedad vía WhatsApp o correo.</p>
          <div className="form-grid">
            <label>
              Nombre completo *<input name="name" required placeholder="Ana Paola" />
            </label>
            <label>
              WhatsApp / Teléfono *
              <input name="phone" required inputMode="tel" placeholder="443 000 0000" />
            </label>
            <label>
              Tipo de pedido
              <select name="order">
                <option>Menudeo (Uso personal / Regalo)</option>
                <option>Mayoreo para tienda</option>
                <option>Pedido personalizado</option>
              </select>
            </label>
            <label>
              Ciudad y estado de envío
              <input name="city" placeholder="Ej. Morelia, Michoacán" />
            </label>
            <label className="full">
              ¿Qué piezas te interesan? *
              <textarea
                name="pieces"
                required
                placeholder="Cuéntanos qué modelos, cantidades o colores te gustaría cotizar..."
              />
            </label>
          </div>
          <div className="form-submit">
            <small>
              Al enviar aceptas nuestro <a href="#">Aviso de Privacidad.</a>
            </small>
            <button>
              <Icon name="message" size={17} /> Enviar Solicitud por WhatsApp
            </button>
          </div>
        </form>
      </section>

      <footer>
        <div className="footer-brand">
          <b>Artesanías de Michoacán</b>
          <span>Arte • Tradición • Hecho a mano</span>
        </div>
        <div className="socials">
          <a href="#" aria-label="Instagram">
            ig
          </a>
          <a href="#" aria-label="Facebook">
            f
          </a>
          <a href="#" aria-label="WhatsApp">
            <Icon name="message" size={15} />
          </a>
        </div>
        <div className="footer-bottom">
          <span>
            © 2026 Artesanías de Michoacán. Todos los derechos reservados. Orgullosamente hecho en
            México.
          </span>
          <div>
            <a href="#">Aviso de Privacidad</a>
            <a href="#">Términos y Condiciones</a>
          </div>
        </div>
      </footer>

      {toast && (
        <div className="toast">
          <Icon name="check" /> {toast}
        </div>
      )}
    </main>
  );
}
