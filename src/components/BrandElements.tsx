import { useEffect, useState, type FormEvent, type MouseEvent } from "react";
import { LOGO_URL } from "./catalog";
import { pulseElement } from "./Icons";

export function BrandLogo({ customSrc }: { customSrc?: string }) {
  const [imgError, setImgError] = useState(false);
  const src = (customSrc && customSrc.trim()) || "/logo-arbol.jpeg" || LOGO_URL;

  useEffect(() => {
    setImgError(false);
  }, [src]);

  if (imgError) {
    return (
      <span className="logo-fallback" aria-label="Árbol de la Abundancia">
        Árbol de la Abundancia
      </span>
    );
  }

  return (
    <img
      key={src}
      src={src}
      alt="Árbol de la Abundancia - Hecho con las manos, pensado con el corazón"
      className="brand-logo-img"
      onError={() => setImgError(true)}
    />
  );
}

export function Seal({
  onClickSeal,
  customLogoUrl,
}: {
  onClickSeal: () => void;
  customLogoUrl?: string;
}) {
  const [spinning, setSpinning] = useState(false);

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    pulseElement(e);
    setSpinning(false);
    window.requestAnimationFrame(() => setSpinning(true));
    onClickSeal();
  };

  return (
    <div
      className={`seal-box ${spinning ? "spinning" : ""}`}
      onClick={handleClick}
      onAnimationEnd={() => setSpinning(false)}
      role="button"
      tabIndex={0}
      aria-label="Árbol de la Abundancia - Clic para animar"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClickSeal();
        }
      }}
    >
      <div className="seal-orbit" />
      <div className="seal-svg">
        <BrandLogo customSrc={customLogoUrl} />
      </div>
      <span className="seal-chip">Clic para animar</span>
    </div>
  );
}

export function BarcodeBadge({
  value = "750123456789",
  label = "Código General Michoacán",
  imgSrc = "/codigo-de-barras.jpeg",
  onApplyUrl,
}: {
  value?: string;
  label?: string;
  imgSrc?: string;
  onApplyUrl?: (url: string) => void;
}) {
  const [photoOk, setPhotoOk] = useState(true);
  const [urlInput, setUrlInput] = useState("");
  const [activeBarcodeSrc, setActiveBarcodeSrc] = useState(imgSrc);

  useEffect(() => {
    setActiveBarcodeSrc(imgSrc);
    setPhotoOk(true);
  }, [imgSrc]);

  const handleUrlSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clean = urlInput.trim();
    if (!clean) {
      setActiveBarcodeSrc(imgSrc);
      setPhotoOk(true);
      onApplyUrl?.("");
      return;
    }
    setActiveBarcodeSrc(clean);
    setPhotoOk(true);
    onApplyUrl?.(clean);
  };

  return (
    <div className="barcode-card mini-barcode">
      <div className="barcode-top">
        <span>{label}</span>
        <b>EAN-13</b>
      </div>

      <div className="barcode-scan-wrap">
        {photoOk ? (
          <img
            key={activeBarcodeSrc}
            src={activeBarcodeSrc}
            alt={`Código de barras ${value}`}
            className="barcode-mini-img"
            onError={() => setPhotoOk(false)}
          />
        ) : (
          <svg
            className="barcode-svg mini-svg"
            viewBox="0 0 220 56"
            role="img"
            aria-label={`Código de barras ${value}`}
          >
            <rect x="6" y="4" width="2" height="40" fill="#241814" />
            <rect x="11" y="4" width="3" height="40" fill="#241814" />
            <rect x="18" y="4" width="1.5" height="40" fill="#241814" />
            <rect x="23" y="4" width="4" height="40" fill="#241814" />
            <rect x="31" y="4" width="2" height="40" fill="#241814" />
            <rect x="37" y="4" width="1.5" height="40" fill="#241814" />
            <rect x="42" y="4" width="3.5" height="40" fill="#241814" />
            <rect x="50" y="4" width="2" height="40" fill="#241814" />
            <rect x="56" y="4" width="4" height="40" fill="#241814" />
            <rect x="64" y="4" width="1.5" height="40" fill="#241814" />
            <rect x="69" y="4" width="3" height="40" fill="#241814" />
            <rect x="76" y="4" width="2" height="40" fill="#241814" />
            <rect x="82" y="4" width="3.5" height="40" fill="#241814" />
            <rect x="90" y="4" width="2" height="40" fill="#241814" />
            <rect x="96" y="4" width="1.5" height="40" fill="#241814" />
            <rect x="102" y="4" width="4" height="40" fill="#241814" />
            <rect x="110" y="4" width="2" height="40" fill="#241814" />
            <rect x="116" y="4" width="3" height="40" fill="#241814" />
            <rect x="124" y="4" width="2" height="40" fill="#241814" />
            <rect x="130" y="4" width="4" height="40" fill="#241814" />
            <rect x="138" y="4" width="1.5" height="40" fill="#241814" />
            <rect x="144" y="4" width="3" height="40" fill="#241814" />
            <rect x="151" y="4" width="2" height="40" fill="#241814" />
            <rect x="157" y="4" width="3.5" height="40" fill="#241814" />
            <rect x="165" y="4" width="2" height="40" fill="#241814" />
            <rect x="171" y="4" width="4" height="40" fill="#241814" />
            <rect x="179" y="4" width="1.5" height="40" fill="#241814" />
            <rect x="185" y="4" width="3" height="40" fill="#241814" />
            <rect x="192" y="4" width="2" height="40" fill="#241814" />
            <rect x="198" y="4" width="3.5" height="40" fill="#241814" />
            <rect x="206" y="4" width="2" height="40" fill="#241814" />
            <text
              x="110"
              y="53"
              textAnchor="middle"
              fontSize="10"
              fontFamily="monospace"
              letterSpacing="2.5"
              fill="#241814"
            >
              {value}
            </text>
          </svg>
        )}
        <span className="scan-beam" aria-hidden="true" />
      </div>

      <span className="barcode-sub">
        Prefijo 750 (México) • Clave 16 (Michoacán) • {value}
      </span>

      <form className="barcode-url-form" onSubmit={handleUrlSubmit}>
        <input
          type="url"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="Pega una URL de imagen o enlace..."
          aria-label="URL personalizada para el logo o código de barras"
        />
        <button type="submit">Usar URL</button>
      </form>
    </div>
  );
}