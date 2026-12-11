export type IconName =
  | "arrow"
  | "bag"
  | "card"
  | "check"
  | "chevron"
  | "clock"
  | "close"
  | "eye"
  | "hand"
  | "map"
  | "menu"
  | "message"
  | "minus"
  | "plus"
  | "shield"
  | "sparkle"
  | "trash";

export interface Product {
  id: number;
  badge: string;
  category: string;
  origin: string;
  name: string;
  text: string;
  details: string;
  dimensions: string;
  barcode: string;
  priceNum: number;
  price: string;
  art: string;
}

export const WHATSAPP_NUMBER = "524471110070";
export const LOGO_URL = "C:\Users\leonp\Downloads\Gemini_Generated_Image_1hquof1hquof1hqu.jpeg";

export const categories = [
  "Todos",
  "Esferas Artesanales",
  "Cerámica y Barro",
  "Cobre y Madera",
];

export const products: Product[] = [
  {
    id: 1,
    badge: "Más Vendido",
    category: "Esferas Artesanales",
    origin: "Tlalpujahua, Michoacán",
    name: "Set de 6 Esferas Pintadas a Mano",
    text: "Colección de seis esferas de vidrio soplado a pulmón, plateadas por dentro y decoradas a pincel.",
    details: "Incluye caja rígida con divisiones protegidas para evitar golpes en traslado.",
    dimensions: "8 cm de diámetro c/u • Vidrio soplado artesanal",
    barcode: "7501600000018",
    priceNum: 480,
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
    details: "Decorado a mano con flores, mariposas y esferas brillantes de gran presencia.",
    dimensions: "32 cm alto x 24 cm ancho • Barro y vidrio",
    barcode: "7501600000025",
    priceNum: 890,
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
    details: "Martillado artesanal en taller de Santa Clara del Cobre con acabado duradero.",
    dimensions: "22 cm alto x 26 cm diámetro • Cobre martillado",
    barcode: "7501600000032",
    priceNum: 1250,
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
    details: "Esmalte libre de plomo con bruñido tradicional y detalles pintados a mano.",
    dimensions: "320 ml capacidad c/u • Barro bruñido",
    barcode: "7501600000049",
    priceNum: 540,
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
    details: "Ideal para centros de mesa, vitrinas o regalos conmemorativos de Michoacán.",
    dimensions: "14 cm de diámetro • Vidrio soplado",
    barcode: "7501600000056",
    priceNum: 320,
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
    details: "Acabado mate satinado con pigmentos tradicionales de alta resistencia.",
    dimensions: "20 cm x 14 cm x 9 cm • Madera maqueada",
    barcode: "7501600000063",
    priceNum: 760,
    price: "$760 MXN",
    art: "box",
  },
];