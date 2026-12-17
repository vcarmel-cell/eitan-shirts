/* Product catalog, shared by the order page (index.html) and the admin page (admin.html). */
/* ===== עריכת המוצרים =====
   images: צילומים לפי דגם+צבע. אם אין צילום מדויק, מוצג צילום באותו צבע (דגם אחר) או שהצילום הנוכחי נשאר. */
export const COLORS = [
  { id: "black", name: "שחור",  hex: "#1b1b1d" },
  { id: "white", name: "לבן",   hex: "#ffffff" },
  { id: "navy",  name: "נייבי", hex: "#1f2c4a" },
  { id: "gray",  name: "אפור",  hex: "#8d9096" },
  { id: "beige", name: "בז׳",   hex: "#d8c3a0" },
  { id: "mocha", name: "מוקה",  hex: "#6b4b3a" },
  { id: "pink",  name: "לילך", hex: "#dcc8e0" },
  { id: "bordeaux", name: "בורדו", hex: "#6d1a2c" },
  { id: "skyblue",  name: "תכלת",  hex: "#9fd0ea" },
  { id: "purple", name: "סגול", hex: "#5e3c8c" }
];
export const BASE_COLORS = ["black", "white", "navy", "gray"];
export const KID_SIZES = ["6", "8", "10", "12", "14", "16", "18"];
export const ADULT_SIZES = ["S", "M", "L", "XL", "XXL", "3XL"];
export const SIZES = [...KID_SIZES, ...ADULT_SIZES];
export const PRODUCTS = [
  {
    id: "hoodie", name: "קפוצ'ון", price: 65,
    desc: "בגב: \"תמיד לחזור הביתה · קיבוץ ניצנים\", בעיצוב בוגרי השנה.",
    models: [
      { id: "regular", name: "רגיל", colors: ["black", "navy", "gray", "beige", "bordeaux", "skyblue", "mocha", "purple"] },
      { id: "zip", name: "עם רוכסן", kids: false, colors: ["black", "navy", "gray"] }
    ],
    images: [
      { model: "regular", color: "black", src: "images/hoodie-black.jpg", view: "גב" },
      { model: "regular", color: "navy",  src: "images/hoodie-navy.jpg",  view: "גב" },
      { model: "regular", color: "beige", src: "images/hoodie-beige.jpg", view: "גב" },
      { model: "regular", color: "bordeaux", src: "images/hoodie-bordeaux.jpg", view: "גב" },
      { model: "regular", color: "mocha", src: "images/hoodie-mocha.jpg", view: "גב" },
      { model: "regular", color: "purple", src: "images/hoodie-purple.jpg", view: "גב" },
      { model: "zip",     color: "navy",  src: "images/zip-navy.jpg",     view: "חזית" },
      { model: "zip",     color: "gray",  src: "images/zip-gray.jpg",     view: "חזית" }
    ],
    defaultColor: "black"
  },
  {
    id: "tee", name: "חולצה קצרה", price: 39,
    desc: "בגב: \"תמיד לחזור הביתה · קיבוץ ניצנים\", בעיצוב בוגרי השנה.",
    models: [
      { id: "cotton", name: "כותנה", colors: [...BASE_COLORS, "beige", "pink", "skyblue", "mocha"] },
      { id: "dryfit", name: "דרייפיט", colors: [...BASE_COLORS, "beige", "pink", "skyblue"] }
    ],
    images: [
      { model: "cotton", color: "white", src: "images/tee-white.jpg", view: "גב" }
    ],
    defaultColor: "white"
  }
];

export const colorBy = id => COLORS.find(c => c.id === id);
export const modelColors = (p, modelId) => p.models.find(m => m.id === modelId).colors || BASE_COLORS;
export const hasKids = (p, modelId) => p.models.find(m => m.id === modelId).kids !== false;
export const allColors = p => COLORS.filter(c => p.models.some(m => modelColors(p, m.id).includes(c.id)));
