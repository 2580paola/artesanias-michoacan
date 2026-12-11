import type { MouseEvent } from "react";
import { type Product, products } from "./catalog";
import { BarcodeBadge } from "./BrandElements";
import { Icon, pulseElement } from "./Icons";
import { ProductArt } from "./ProductArt";

interface OrderDrawersProps {
  selectedProduct: Product | null;
  cartOpen: boolean;
  cartItems: Record<number, number>;
  totalCount: number;
  totalAmount: number;
  onCloseProduct: () => void;
  onCloseCart: () => void;
  onAddProduct: (product: Product, e?: MouseEvent<HTMLButtonElement>) => void;
  onChangeQty: (id: number, delta: number, e?: MouseEvent<HTMLButtonElement>) => void;
  onNavigateCatalog: () => void;
  onSendWhatsApp: () => void;
}

export function OrderDrawers({
  selectedProduct,
  cartOpen,
  cartItems,
  totalCount,
  totalAmount,
  onCloseProduct,
  onCloseCart,
  onAddProduct,
  onChangeQty,
  onNavigateCatalog,
  onSendWhatsApp,
}: OrderDrawersProps) {
  return (
    <>
      {selectedProduct && (
        <div className="overlay" onClick={onCloseProduct}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-x"
              onClick={onCloseProduct}
              aria-label="Cerrar vista rápida"
            >
              <Icon name="close" size={17} />
            </button>
            <div className="modal-preview">
              <ProductArt type={selectedProduct.art} />
            </div>
            <span className="product-badge">{selectedProduct.badge}</span>
            <small style={{ display: "block", marginTop: "0.5rem", color: "#8A6857" }}>
              {selectedProduct.origin}
            </small>
            <h3 style={{ margin: "0.25rem 0 0.5rem" }}>{selectedProduct.name}</h3>
            <p style={{ margin: "0 0 0.5rem", fontSize: "0.9rem", color: "#533E34" }}>
              {selectedProduct.text}
            </p>
            <p style={{ margin: 0, fontSize: "0.84rem", color: "#6B5145" }}>
              {selectedProduct.details}
            </p>
            <div className="modal-specs">{selectedProduct.dimensions}</div>
            <div style={{ marginBottom: "1rem" }}>
              <BarcodeBadge
                value={selectedProduct.barcode}
                label={`Código pieza • ${selectedProduct.origin}`}
              />
            </div>
            <div className="product-buy">
              <div>
                <span>PRECIO TALLER</span>
                <b>{selectedProduct.price}</b>
              </div>
              <button
                onClick={(e) => {
                  onAddProduct(selectedProduct, e);
                  onCloseProduct();
                }}
              >
                <Icon name="plus" size={16} /> Agregar al Pedido
              </button>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="overlay drawer-overlay" onClick={onCloseCart}>
          <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head">
              <div>
                <h3>Mi Pedido</h3>
                <small style={{ color: "#7C5E4F" }}>{totalCount} piezas seleccionadas</small>
              </div>
              <button onClick={onCloseCart} aria-label="Cerrar pedido">
                <Icon name="close" size={17} />
              </button>
            </div>

            {totalCount === 0 ? (
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <p style={{ color: "#6B5145", marginBottom: "1rem" }}>
                  Aún no has agregado piezas a tu pedido.
                </p>
                <button className="primary-button" onClick={onNavigateCatalog}>
                  Ir al Catálogo
                </button>
              </div>
            ) : (
              <>
                <div className="drawer-list">
                  {Object.entries(cartItems).map(([id, qty]) => {
                    const item = products.find((p) => p.id === Number(id));
                    if (!item) return null;
                    return (
                      <div className="drawer-row" key={id}>
                        <div>
                          <b>{item.name}</b>
                          <span>{item.price} c/u</span>
                        </div>
                        <div className="qty-box">
                          <button onClick={(e) => onChangeQty(item.id, -1, e)} aria-label="Restar">
                            <Icon name="minus" size={13} />
                          </button>
                          <span style={{ minWidth: "18px", textAlign: "center", fontWeight: 700 }}>
                            {qty}
                          </span>
                          <button onClick={(e) => onChangeQty(item.id, 1, e)} aria-label="Sumar">
                            <Icon name="plus" size={13} />
                          </button>
                          <button
                            onClick={(e) => onChangeQty(item.id, -qty, e)}
                            aria-label="Eliminar"
                          >
                            <Icon name="trash" size={13} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="drawer-foot">
                  <div className="drawer-total">
                    <span>Total estimado</span>
                    <b>${totalAmount.toLocaleString("es-MX")} MXN</b>
                  </div>
                  <button
                    className="primary-button w-full"
                    onClick={(e) => {
                      pulseElement(e);
                      onSendWhatsApp();
                    }}
                  >
                    <Icon name="message" size={17} /> Cotizar Pedido por WhatsApp
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  );
}