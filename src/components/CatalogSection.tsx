import type { MouseEvent } from "react";
import { categories, type Product } from "./catalog";
import { Icon, pulseElement } from "./Icons";
import { ProductArt } from "./ProductArt";

interface CatalogSectionProps {
  products: Product[];
  filter: string;
  filterTick: number;
  onSelectFilter: (cat: string) => void;
  onViewProduct: (product: Product) => void;
  onAddProduct: (product: Product, e?: MouseEvent<HTMLButtonElement>) => void;
}

export function CatalogSection({
  products,
  filter,
  filterTick,
  onSelectFilter,
  onViewProduct,
  onAddProduct,
}: CatalogSectionProps) {
  return (
    <section className="catalog section-space" id="catalogo">
      <div className="catalog-top">
        <div>
          <span className="section-kicker">PIEZAS CON HISTORIA</span>
          <h2>Catálogo de Piezas</h2>
          <p>
            Explora nuestras piezas disponibles para compra individual o pedidos especiales por
            mayoreo. Agrega tus favoritas a tu lista para cotizar al instante.
          </p>
        </div>
        <div className="filter-row" role="group" aria-label="Filtrar productos">
          {categories.map((cat) => (
            <button
              key={cat}
              className={filter === cat ? "active" : ""}
              onClick={(e) => {
                pulseElement(e);
                onSelectFilter(cat);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid" key={filterTick}>
        {products.map((product, idx) => (
          <article
            className="product-card"
            key={product.id}
            style={{ animationDelay: `${idx * 65}ms` }}
          >
            <div className="product-visual">
              <span className="product-badge">{product.badge}</span>
              <button
                className="view-button"
                onClick={(e) => {
                  pulseElement(e);
                  onViewProduct(product);
                }}
                aria-label={`Ver detalles de ${product.name}`}
              >
                <Icon name="eye" size={15} />
              </button>
              <span
                className="art-ring"
                onClick={(e) => {
                  pulseElement(e);
                  onViewProduct(product);
                }}
              >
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
                  <span>PRECIO TALLER</span>
                  <b>{product.price}</b>
                </div>
                <button onClick={(e) => onAddProduct(product, e)}>
                  <Icon name="plus" size={16} /> Agregar
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}