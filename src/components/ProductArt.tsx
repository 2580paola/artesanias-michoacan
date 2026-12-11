import type { Product } from "./catalog";
import { BrandLogo } from "./BrandElements";

export function ProductArt({ type }: { type: Product["art"] | string }) {
  if (type === "tree") {
    return (
      <div style={{ width: "92px", height: "92px" }}>
        <BrandLogo />
      </div>
    );
  }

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