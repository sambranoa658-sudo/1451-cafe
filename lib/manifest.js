/* 1451 · datos de marca
   Testimonios: hoy son RECREACIONES (guion + fotos animadas).
   Cuando tengas los videos reales, ponlos en assets/video/ y añade
   data-video="assets/video/archivo.mp4" al <article class="reel"> del index.html.
   Si quieres conservar subtítulos encima del video real, deja "subs" aquí. */
(function () {
  "use strict";
  window.__BRAND__ = {
    name: "1451",
    email: "",
    instagram: "@tostaduría1451",
    testimonials: [
      {
        name: "Camila R.",
        role: "Dueña de cafetería de barrio",
        duration: 24,
        scenes: ["assets/img/barista-taza.webp", "assets/img/cafeteria.webp", "assets/img/latte.webp"],
        subs: [
          [0.4, "Abrimos la cafetería con otro tostador."],
          [4.2, "Probamos el Honduras Marcala de 1451 casi por casualidad…"],
          [8.6, "y la gente empezó a volver por el café, no por la vitrina."],
          [13.2, "Hoy trabajamos con dos orígenes y el blend para leche."],
          [18.0, "Mis clientes preguntan por el café antes que por la torta."]
        ]
      },
      {
        name: "Tomás A.",
        role: "Toma 1451 en casa desde 2023",
        duration: 21,
        scenes: ["assets/img/manana.webp", "assets/img/chemex.webp", "assets/img/taza-mesa.webp"],
        subs: [
          [0.4, "Yo era de café instantáneo, sin vergüenza."],
          [4.0, "Abrí la bolsa del Huila y la cocina entera olía a naranja."],
          [9.0, "Me compré una Chemex esa misma semana."],
          [13.4, "Ahora el domingo tiene ritual: agua a 93 grados y nada de apuro."],
          [17.6, "Lo pido en grano. Moler es parte del momento."]
        ]
      },
      {
        name: "Valentina S.",
        role: "Barista",
        duration: 23,
        scenes: ["assets/img/hervidor.webp", "assets/img/espresso.webp", "assets/img/latte-corazon.webp"],
        subs: [
          [0.4, "En barra lo que más pido es constancia."],
          [4.0, "El blend 80/20 lo calibro el lunes…"],
          [7.4, "y se porta igual toda la semana."],
          [11.6, "Para filtrado me encanta el Etiopía Kochere: durazno blanco, limpio."],
          [17.0, "Se nota cuando un café está tostado con cariño."]
        ]
      }
    ]
  };
})();
