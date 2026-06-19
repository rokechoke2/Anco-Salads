import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://ancosalads.com.ar",
    defaultLocale: "es",
  },
  business: {
    name: "ANCO Salads",
    legalName: "ANCO Salads",
    logoText: "ANCO",
    logo: "/logo.jpg",
    phone: "+54 9 223 543-0691",
    whatsapp: "5492235430691",
    address: "Balcarce 4232, Mar del Plata, Argentina",
    mapUrl: "https://maps.google.com/?q=Balcarce+4232+Mar+del+Plata",
    instagram: "anco.salads",
  },
  brand: {
    headingFont: "DM Sans",
    bodyFont: "DM Sans",
  },
  sections: ["hero", "promo", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Comida de calidad",
      en: "Real, honest food",
    },
    title: {
      es: "Ensaladas frescas, corazón contento",
      en: "Fresh salads, a happy heart",
    },
    subtitle: {
      es: "Bowls hechos al momento con ingredientes de verdad. Pedí por WhatsApp o encontranos en PedidosYa, en pleno Mar del Plata.",
      en: "Bowls made to order with real ingredients. Order on WhatsApp or find us on PedidosYa, in the heart of Mar del Plata.",
    },
    ctaText: {
      es: "Hacé tu pedido",
      en: "Place your order",
    },
    backgroundImage: "/hero.jpg",
  },
  offerings: {
    kind: "products",
    title: { es: "Menú", en: "Menu" },
    items: [],
  },
  promo: {
    eyebrow: {
      es: "Lo que servimos",
      en: "What we serve",
    },
    title: {
      es: "Verde que te quiero verde",
      en: "Green, the way we love it",
    },
    subtitle: {
      es: "Sabor, frescura y ese gusto a comida bien hecha. Así se siente cada visita a ANCO.",
      en: "Flavor, freshness and the taste of food made with care. That's what every visit to ANCO feels like.",
    },
    items: [
      {
        title: {
          es: "Bowls que llenan el alma",
          en: "Bowls that fill the soul",
        },
        body: {
          es: "Verdes, proteínas, semillas y nuestras salsas de la casa. Cada bowl se arma al momento, bien cargado y siempre fresco. Comida de calidad para un corazón contento.",
          en: "Greens, proteins, seeds and our house-made dressings. Every bowl is built to order, generous and always fresh. Quality food for a happy heart.",
        },
        image: "/promo-1.jpg",
      },
      {
        title: {
          es: "Un rincón bien verde en Mar del Plata",
          en: "A truly green corner of Mar del Plata",
        },
        body: {
          es: "Plantas por todos lados, luz natural y buena onda. ANCO es ese lugar al que dan ganas de volver, para llevar tu bowl o quedarte un rato.",
          en: "Plants everywhere, natural light and good vibes. ANCO is the kind of place you want to come back to, whether to grab your bowl or stay a while.",
        },
        image: "/promo-2.jpg",
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Quiénes somos",
      en: "Who we are",
    },
    title: {
      es: "Comida sana, hecha con cariño",
      en: "Healthy food, made with care",
    },
    body: {
      es: [
        "ANCO nació de una idea simple: que comer rico y comer bien sean la misma cosa. Empezamos en un local chiquito y verde de Balcarce 4232, eligiendo ingredientes frescos todos los días y armando cada bowl como si fuera para nosotros.",
        "Hoy seguimos igual de obsesivos con la calidad y la frescura. Sin vueltas ni etiquetas complicadas: comida de verdad, atención cercana y ese gustito a casa que te deja el corazón contento.",
      ],
      en: [
        "ANCO was born from a simple idea: that eating well and eating delicious should be the same thing. We started in a tiny green shop at Balcarce 4232, choosing fresh ingredients every day and building each bowl as if it were for ourselves.",
        "We're still just as obsessive about quality and freshness. No fuss, no complicated labels: real food, warm service and that homemade touch that leaves your heart content.",
      ],
    },
    highlights: [
      { value: "100%", label: { es: "Ingredientes frescos", en: "Fresh ingredients" } },
      { value: "Al momento", label: { es: "Cada bowl, recién hecho", en: "Every bowl, made to order" } },
      { value: "PedidosYa", label: { es: "También por delivery", en: "Delivery too" } },
    ],
    image: "/about.png",
  },
  contact: {
    title: {
      es: "Pedí tu bowl",
      en: "Order your bowl",
    },
    subtitle: {
      es: "Escribinos por WhatsApp y armamos tu pedido al toque. También nos encontrás en PedidosYa.",
      en: "Message us on WhatsApp and we'll sort your order right away. You can also find us on PedidosYa.",
    },
    whatsappMessage: {
      es: "¡Hola ANCO! Quiero hacer un pedido 🥗",
      en: "Hi ANCO! I'd like to place an order 🥗",
    },
  },
  seo: {
    title: {
      es: "ANCO Salads — Ensaladas y bowls frescos en Mar del Plata",
      en: "ANCO Salads — Fresh salads and bowls in Mar del Plata",
    },
    description: {
      es: "Ensaladas y bowls frescos hechos al momento en Mar del Plata. Comida de calidad, ¡corazón contento! Pedí por WhatsApp o por PedidosYa.",
      en: "Fresh salads and bowls made to order in Mar del Plata. Quality food, a happy heart! Order via WhatsApp or PedidosYa.",
    },
    keywords: [
      "ensaladas",
      "bowls",
      "comida saludable",
      "Mar del Plata",
      "delivery",
      "PedidosYa",
      "ANCO",
    ],
  },
};
