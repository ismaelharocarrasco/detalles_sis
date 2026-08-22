/* =====================================================
   CONFIGURACIÓN
===================================================== */

const WHATSAPP_NUMBER = "51940052589";

const imagenesCatalogo = [
  "img/ramo-personalizado.jpg",
  "img/ramo-rosas.jpg",
  "img/ramo-rossas.jpg",
  "img/ramo-spiderman.jpg",
  "img/caja-peluche.jpg",
  "img/caja-romantica.jpg",
  "img/detalle-especial.jpg",
  "img/1.jpeg",
  "img/2.jpeg",
  "img/3.jpeg",
  "img/4.jpeg",
  "img/5.jpeg",
  "img/6.jpeg",
  "img/7.jpeg",
  "img/8.jpeg",
  "img/9.jpeg",
  "img/10.jpeg",
  "img/11.jpeg",
  "img/12.jpeg",
  "img/13.jpeg",
  "img/14.jpeg",
  "img/15.jpeg",
  "img/16.jpeg",
  "img/17.jpeg",
  "img/18.jpeg",
  "img/19.jpeg",
  "img/20.jpeg",
  "img/21.jpeg",
  "img/22.jpeg",
  "img/23.jpeg",
  "img/24.jpeg",
  "img/25.jpeg",
  "img/26.jpeg",
  "img/27.jpeg",
  "img/28.jpeg",
  "img/29.jpeg",
  "img/30.jpeg",
  "img/31.jpeg",
  "img/32.jpeg",
  "img/33.jpeg",
  "img/34.jpeg",
  "img/35.jpeg",
  "img/36.jpeg",
  "img/37.jpeg",
  "img/38.jpeg",
  "img/39.jpeg",
  "img/40.jpeg",
];

const productos = [
  {
    id: 1,
    nombre: "#01 · Ramo de Rosas Premium",
    categoria: "ramos",
    precio: "S/ 89.90",
    descripcion: "Rosas seleccionadas en una presentación elegante para sorprender a esa persona especial.",
    imagen: "img/1.jpeg",
    etiqueta: "Nuevo",
  },
  {
    id: 2,
    nombre: "#02 · Caja Amor Infinito",
    categoria: "cajas",
    precio: "S/ 104.90",
    descripcion: "Una hermosa caja decorativa preparada para transmitir cariño en cada detalle.",
    imagen: "img/2.jpeg",
    etiqueta: "Popular",
  },
  {
    id: 3,
    nombre: "#03 · Osito Dulce Encanto",
    categoria: "peluches",
    precio: "S/ 74.90",
    descripcion: "Tierno peluche acompañado de una presentación delicada ideal para regalar con amor.",
    imagen: "img/3.jpeg",
    etiqueta: "Tierno",
  },
  {
    id: 4,
    nombre: "#04 · Bouquet Corazón",
    categoria: "ramos",
    precio: "S/ 92.50",
    descripcion: "Un bouquet lleno de color y romanticismo diseñado para crear un recuerdo inolvidable.",
    imagen: "img/4.jpeg",
    etiqueta: "Romántico",
  },
  {
    id: 5,
    nombre: "#05 · Canasta Dulce Amor",
    categoria: "especiales",
    precio: "S/ 115.00",
    descripcion: "Canasta decorativa con un estilo encantador para celebrar momentos llenos de alegría.",
    imagen: "img/5.jpeg",
    etiqueta: "Especial",
  },
  {
    id: 6,
    nombre: "#06 · Ramo Spider-Man",
    categoria: "ramos",
    precio: "S/ 98.00",
    descripcion: "Ramo temático inspirado en el héroe favorito para regalar algo diferente y divertido.",
    imagen: "img/6.jpeg",
    etiqueta: "Temático",
  },
  {
    id: 7,
    nombre: "#07 · Detalle Mi Persona Favorita",
    categoria: "especiales",
    precio: "S/ 67.90",
    descripcion: "Un pequeño obsequio pensado para recordarle a alguien cuánto significa para ti.",
    imagen: "img/7.jpeg",
    etiqueta: "Favorito",
  },
  {
    id: 8,
    nombre: "#08 · Caja Sorpresa Mágica",
    categoria: "cajas",
    precio: "S/ 135.00",
    descripcion: "Una presentación sorpresa llena de encanto para hacer que cualquier celebración sea especial.",
    imagen: "img/8.jpeg",
    etiqueta: "Más vendido",
  },
  {
    id: 9,
    nombre: "#09 · Bouquet Rosado Encanto",
    categoria: "ramos",
    precio: "S/ 82.90",
    descripcion: "Combinación de flores en tonos suaves para expresar ternura, cariño y admiración.",
    imagen: "img/9.jpeg",
    etiqueta: "Elegante",
  },
  {
    id: 10,
    nombre: "#10 · Peluche Abrazo",
    categoria: "peluches",
    precio: "S/ 59.90",
    descripcion: "Un adorable compañero perfecto para entregar un abrazo convertido en regalo.",
    imagen: "img/10.jpeg",
    etiqueta: "Tierno",
  },
  {
    id: 11,
    nombre: "#11 · Cofre de Recuerdos",
    categoria: "cajas",
    precio: "S/ 128.90",
    descripcion: "Cofre decorativo creado para guardar pequeños detalles y grandes momentos.",
    imagen: "img/11.jpeg",
    etiqueta: "Premium",
  },
  {
    id: 12,
    nombre: "#12 · Bouquet Primavera",
    categoria: "ramos",
    precio: "S/ 76.50",
    descripcion: "Flores coloridas que llevan la frescura y alegría de la primavera a cualquier ocasión.",
    imagen: "img/12.jpeg",
    etiqueta: "Colorido",
  },
  {
    id: 13,
    nombre: "#13 · Ramo Personalizado Deluxe",
    categoria: "ramos",
    precio: "S/ 149.90",
    descripcion: "Diseño exclusivo elaborado según tus preferencias para conseguir un regalo completamente único.",
    imagen: "img/13.jpeg",
    etiqueta: "Exclusivo",
  },
  {
    id: 14,
    nombre: "#14 · Aventura Arácnida",
    categoria: "especiales",
    precio: "S/ 110.00",
    descripcion: "Un detalle inspirado en Spider-Man para quienes disfrutan de los regalos originales y temáticos.",
    imagen: "img/14.jpeg",
    etiqueta: "Geek",
  },
  {
    id: 15,
    nombre: "#15 · Dulce Momento",
    categoria: "especiales",
    precio: "S/ 88.90",
    descripcion: "Un encantador detalle para acompañar una fecha importante con mucho cariño.",
    imagen: "img/15.jpeg",
    etiqueta: "Romántico",
  },
  {
    id: 16,
    nombre: "#16 · Caja Te Amo",
    categoria: "cajas",
    precio: "S/ 119.90",
    descripcion: "Una caja preparada para decir esas dos palabras que pueden cambiar por completo un día.",
    imagen: "img/16.jpeg",
    etiqueta: "Romántico",
  },
  {
    id: 17,
    nombre: "#17 · Ramo Pasión Roja",
    categoria: "ramos",
    precio: "S/ 97.90",
    descripcion: "Flores rojas cuidadosamente combinadas para representar pasión y sentimientos profundos.",
    imagen: "img/17.jpeg",
    etiqueta: "Pasión",
  },
  {
    id: 18,
    nombre: "#18 · Osito Corazón",
    categoria: "peluches",
    precio: "S/ 69.90",
    descripcion: "Un adorable peluche con temática romántica perfecto para sorprender de manera tierna.",
    imagen: "img/18.jpeg",
    etiqueta: "Tierno",
  },
  {
    id: 19,
    nombre: "#19 · Caja Noche Especial",
    categoria: "cajas",
    precio: "S/ 142.00",
    descripcion: "Presentación sofisticada pensada para convertir una fecha común en una noche memorable.",
    imagen: "img/19.jpeg",
    etiqueta: "Premium",
  },
  {
    id: 20,
    nombre: "#20 · Flores de Alegría",
    categoria: "ramos",
    precio: "S/ 84.90",
    descripcion: "Una selección floral alegre para celebrar cumpleaños, aniversarios o simplemente regalar felicidad.",
    imagen: "img/20.jpeg",
    etiqueta: "Alegre",
  },
  {
    id: 21,
    nombre: "#21 · Bouquet Luna de Miel",
    categoria: "ramos",
    precio: "S/ 125.90",
    descripcion: "Composición delicada con una estética romántica inspirada en las noches más especiales.",
    imagen: "img/21.jpeg",
    etiqueta: "Exclusivo",
  },
  {
    id: 22,
    nombre: "#22 · Héroe de Corazón",
    categoria: "especiales",
    precio: "S/ 105.50",
    descripcion: "Regalo temático y divertido pensado para sorprender a alguien que ama los superhéroes.",
    imagen: "img/22.jpeg",
    etiqueta: "Temático",
  },
  {
    id: 23,
    nombre: "#23 · Detalle Siempre Juntos",
    categoria: "especiales",
    precio: "S/ 72.90",
    descripcion: "Un detalle simbólico para celebrar la compañía, el cariño y todos los momentos compartidos.",
    imagen: "img/23.jpeg",
    etiqueta: "Especial",
  },
  {
    id: 24,
    nombre: "#24 · Baúl de Sorpresas",
    categoria: "cajas",
    precio: "S/ 156.90",
    descripcion: "Baúl decorativo con una presentación llamativa para entregar una sorpresa inolvidable.",
    imagen: "img/24.jpeg",
    etiqueta: "Premium",
  },
  {
    id: 25,
    nombre: "#25 · Rosas de Ensueño",
    categoria: "ramos",
    precio: "S/ 135.90",
    descripcion: "Rosas en una composición refinada para regalar elegancia y romanticismo.",
    imagen: "img/25.jpeg",
    etiqueta: "Elegante",
  },
  {
    id: 26,
    nombre: "#26 · Peluche Mi Amor",
    categoria: "peluches",
    precio: "S/ 64.90",
    descripcion: "Peluche suave y adorable que convierte un simple regalo en un recuerdo especial.",
    imagen: "img/26.jpeg",
    etiqueta: "Popular",
  },
  {
    id: 27,
    nombre: "#27 · Caja Corazón Dorado",
    categoria: "cajas",
    precio: "S/ 138.50",
    descripcion: "Caja de estilo elegante con detalles cuidadosamente preparados para una ocasión especial.",
    imagen: "img/27.jpeg",
    etiqueta: "Lujo",
  },
  {
    id: 28,
    nombre: "#28 · Bouquet Arcoíris",
    categoria: "ramos",
    precio: "S/ 91.90",
    descripcion: "Una combinación vibrante de colores para llenar de energía y felicidad cualquier celebración.",
    imagen: "img/28.jpeg",
    etiqueta: "Colorido",
  },
  {
    id: 29,
    nombre: "#29 · Ramo Princesa",
    categoria: "ramos",
    precio: "S/ 108.90",
    descripcion: "Diseño floral delicado y encantador pensado para hacer sentir especial a quien lo recibe.",
    imagen: "img/29.jpeg",
    etiqueta: "Encanto",
  },
  {
    id: 30,
    nombre: "#30 · Sorpresa de Peluche",
    categoria: "peluches",
    precio: "S/ 79.90",
    descripcion: "Un regalo suave y divertido que combina ternura con una presentación sorprendente.",
    imagen: "img/30.jpeg",
    etiqueta: "Sorpresa",
  },
  {
    id: 31,
    nombre: "#31 · Caja Dulce Fantasía",
    categoria: "cajas",
    precio: "S/ 127.90",
    descripcion: "Caja encantadora diseñada para transmitir dulzura y emoción desde el primer vistazo.",
    imagen: "img/31.jpeg",
    etiqueta: "Dulce",
  },
  {
    id: 32,
    nombre: "#32 · Ramo Amanecer",
    categoria: "ramos",
    precio: "S/ 94.90",
    descripcion: "Composición inspirada en los colores del amanecer para regalar esperanza y alegría.",
    imagen: "img/32.jpeg",
    etiqueta: "Nuevo",
  },
  {
    id: 33,
    nombre: "#33 · Bouquet Elegancia",
    categoria: "ramos",
    precio: "S/ 116.90",
    descripcion: "Un arreglo floral sofisticado ideal para aniversarios, celebraciones y ocasiones importantes.",
    imagen: "img/33.jpeg",
    etiqueta: "Elegante",
  },
  {
    id: 34,
    nombre: "#34 · Osito Para Siempre",
    categoria: "peluches",
    precio: "S/ 83.90",
    descripcion: "Peluche especial para representar un cariño que quieres conservar por mucho tiempo.",
    imagen: "img/34.jpeg",
    etiqueta: "Romántico",
  },
  {
    id: 35,
    nombre: "#35 · Caja Secretos de Amor",
    categoria: "cajas",
    precio: "S/ 145.90",
    descripcion: "Una presentación misteriosa y romántica para crear expectativa antes de descubrir la sorpresa.",
    imagen: "img/35.jpeg",
    etiqueta: "Sorpresa",
  },
  {
    id: 36,
    nombre: "#36 · Flores Encantadas",
    categoria: "especiales",
    precio: "S/ 102.90",
    descripcion: "Arreglo floral con una presentación mágica para regalar ilusión y momentos felices.",
    imagen: "img/36.jpeg",
    etiqueta: "Mágico",
  },
  {
    id: 37,
    nombre: "#37 · Ramo Beso de Rosas",
    categoria: "ramos",
    precio: "S/ 132.90",
    descripcion: "Una composición romántica de rosas pensada para acompañar una declaración de amor.",
    imagen: "img/37.jpeg",
    etiqueta: "Romántico",
  },
  {
    id: 38,
    nombre: "#38 · Regalo Superhéroe",
    categoria: "especiales",
    precio: "S/ 118.00",
    descripcion: "Detalle original para sorprender a esa persona que siempre lleva un héroe dentro.",
    imagen: "img/38.jpeg",
    etiqueta: "Original",
  },
  {
    id: 39,
    nombre: "#39 · Momento Inolvidable",
    categoria: "especiales",
    precio: "S/ 96.90",
    descripcion: "Un regalo preparado para acompañar esos momentos que merecen quedarse para siempre.",
    imagen: "img/39.jpeg",
    etiqueta: "Especial",
  },
  {
    id: 40,
    nombre: "#40 · Caja Gran Amor",
    categoria: "cajas",
    precio: "S/ 169.90",
    descripcion: "Nuestra propuesta más completa para celebrar el amor con una presentación grande y especial.",
    imagen: "img/40.jpeg",
    etiqueta: "Premium",
  },
];


/* =====================================================
   MOSTRAR PRODUCTOS
===================================================== */

const productsGrid = document.getElementById("productsGrid");

function mostrarProductos(categoria = "todos") {
  productsGrid.innerHTML = "";

  const productosFiltrados =
    categoria === "todos"
      ? productos
      : productos.filter((producto) => producto.categoria === categoria);

  if (productosFiltrados.length === 0) {
    productsGrid.innerHTML = `
            <div class="no-products">
                No encontramos productos en esta categoría.
            </div>
        `;
    return;
  }

  productosFiltrados.forEach((producto) => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
            <div class="product-image">
                <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy" />
                <span class="product-tag">${producto.etiqueta}</span>
            </div>

            <div class="product-info">
                <h3>${producto.nombre}</h3>
                <p class="product-description">${producto.descripcion}</p>

                <div class="product-bottom">
                    <span class="price">${producto.precio}</span>
                    <button class="order-button" onclick="pedirProducto(${producto.id})">WhatsApp</button>
                </div>
            </div>
        `;

    productsGrid.appendChild(card);
  });
}

/* =====================================================
   PEDIR PRODUCTO
===================================================== */

function pedirProducto(id) {
  const producto = productos.find((item) => item.id === id);

  if (!producto) {
    return;
  }

  const mensaje = `Hola, estoy interesado(a) en este detalle:

*${producto.nombre}*

Precio: ${producto.precio}

Quisiera obtener más información y saber cómo puedo realizar el pedido.`;

  abrirWhatsApp(mensaje);
}

/* =====================================================
   WHATSAPP GENERAL
===================================================== */

function contactarWhatsAppGeneral() {
  const mensaje =
    "Hola, quisiera información sobre los detalles disponibles en su catálogo.";
  abrirWhatsApp(mensaje);
}

/* =====================================================
   ABRIR WHATSAPP
===================================================== */

function abrirWhatsApp(mensaje) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

/* =====================================================
   FILTROS
===================================================== */

const categorias = document.querySelectorAll(".category");

categorias.forEach((categoria) => {
  categoria.addEventListener("click", () => {
    categorias.forEach((item) => item.classList.remove("active"));
    categoria.classList.add("active");

    const categoriaSeleccionada = categoria.dataset.category;
    mostrarProductos(categoriaSeleccionada);
  });
});

/* =====================================================
   MENÚ MÓVIL
===================================================== */

const mobileMenu = document.getElementById("mobileMenu");
const navigation = document.querySelector(".navigation");

if (mobileMenu && navigation) {
  mobileMenu.addEventListener("click", () => {
    navigation.classList.toggle("mobile-active");
  });
}

/* =====================================================
   GALERÍA DE DESTACADOS EN EL HERO
===================================================== */

const heroImages = document.querySelectorAll(".hero-visual img");
const imagenesHero = [
  "img/image.png",
  "img/caja-romantica.jpg",
  "img/caja-peluche.jpg",
  "img/detalle-especial.jpg",
];

heroImages.forEach((img, index) => {
  img.src = imagenesHero[index] || imagenesHero[0];
  img.alt = `Detalle especial ${index + 1}`;
});

/* =====================================================
   INICIO
===================================================== */

mostrarProductos();
