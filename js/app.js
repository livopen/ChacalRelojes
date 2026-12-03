/**
 * =====================================================================
 * 1. CONFIGURACIÓN CENTRALIZADA DE DATOS DE CONTACTO
 * Editá estos valores una sola vez y toda la web (incluido el carrito)
 * se actualizará automáticamente.
 * =====================================================================
 */
const CONFIG_CONTACTO = {
  nombreMarca: 'Chacal.Relojes',
  whatsapp: '5492216490699', // Número con código de país, sin '+' ni espacios
  whatsappDisplay: '+54 9 221 649-0699',
  instagram: '@chacal.relojes',
  instagramUrl: 'https://instagram.com/chacal.relojes',
  email: 'chacalrelojes@gmail.com',
  ubicacion: 'Buenos Aires, Argentina'
};

/**
 * =====================================================================
 * 2. CONFIGURACIÓN SEGURA DE BASE DE DATOS EN VIVO (SOLO LECTURA)
 * =====================================================================
 */
const CONFIG_DB = {
  ENDPOINT_URL: 'https://script.google.com/macros/s/AKfycbxBqwca9oBRyHNjQ6KHPZrybG7H7gtorc8Qg8h_CdsNrB7zbP_wKUeyTaUdH1zsWaNP9A/exec',
  TIEMPO_CACHE_MS: 60000,
  REQUEST_TIMEOUT_MS: 8000
};

/**
 * =====================================================================
 * 3. CATÁLOGO BASE OFICIAL (44 PRODUCTOS EXACTOS — PESTAÑA "PRODUCTOS")
 * =====================================================================
 */
const CATALOGO_BASE = [
  { sku: 'PROD-01', nombre: 'Casio Vintage f/rosa', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-02', nombre: 'Casio Vintage (8k)', categoria: 'Reloj', stock: 1, precio: 25000 },
  { sku: 'PROD-03', nombre: 'Casio Vintage Cuad f/azul', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-04', nombre: 'Casio Vintage Cuad c/negra f/gris', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-05', nombre: 'Gshock Rojo', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-06', nombre: 'Gshock Chapita Frente', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-07', nombre: 'Gshock Metalico', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-08', nombre: 'Gshock Ferrari', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-09', nombre: 'Casio dw-240', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-10', nombre: 'Gshock Violeta', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-11', nombre: 'Casio Vintage f/celeste', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-12', nombre: 'Casio Vintage f/rojo', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-13', nombre: 'Casio Vintage doble maquina c/negra', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-14', nombre: 'Casio Vintage doble maquina c/metalica', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-15', nombre: 'Casio Vintage 40mm f/plateado c/dorado', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-16', nombre: 'Casio Vintage c/negra f/celeste', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-17', nombre: 'Casio Vintage c/negra f/verde pasto', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-18', nombre: 'Casio Vintage 40mm c/negra f/negro-cobre', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-19', nombre: 'Casio Vintage Doble maquina octogonal', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-20', nombre: 'Casio 36mm f/negro', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-21', nombre: 'Poedagar 930 c/metal', categoria: 'Reloj', stock: 1, precio: 45000 },
  { sku: 'PROD-22', nombre: 'Poedagar 930 c/cuero', categoria: 'Reloj', stock: 1, precio: 45000 },
  { sku: 'PROD-23', nombre: 'Rolex AAA Fondo Negro', categoria: 'Reloj', stock: 2, precio: 60000 },
  { sku: 'PROD-24', nombre: 'Casio Vintage c/plateada f/plateado', categoria: 'Reloj', stock: 2, precio: 35000 },
  { sku: 'PROD-25', nombre: 'Casio Vintage Total Black', categoria: 'Reloj', stock: 3, precio: 35000 },
  { sku: 'PROD-26', nombre: 'Casio Vintage c/plateada f/verde-o', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-27', nombre: 'Casio Vintage c/plateada f/azul', categoria: 'Reloj', stock: 2, precio: 35000 },
  { sku: 'PROD-28', nombre: 'Casio Vintage Cuadrado f/blanco', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-29', nombre: 'Casio Vintage Cuadrado f/negro', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-30', nombre: 'Billetera River Plate', categoria: 'Billetera', stock: 1, precio: 17000 },
  { sku: 'PROD-31', nombre: 'Billetera Boca Jrs', categoria: 'Billetera', stock: 1, precio: 17000 },
  { sku: 'PROD-32', nombre: 'Billetera BMW', categoria: 'Billetera', stock: 1, precio: 17000 },
  { sku: 'PROD-33', nombre: 'Billetera Rolex', categoria: 'Billetera', stock: 1, precio: 17000 },
  { sku: 'PROD-34', nombre: 'Casio Vintage 40mm c/negra f/negro', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-35', nombre: 'Casio Vintage 40mm c/negra f/plateado', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-36', nombre: 'Casio Vintage c/oro rosado f/rosado', categoria: 'Reloj', stock: 2, precio: 35000 },
  { sku: 'PROD-37', nombre: 'Casio Vintage Cuadrado f/azul', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-38', nombre: 'Reloj mujer c/plateada f/blanco', categoria: 'Reloj', stock: 0, precio: 16000 },
  { sku: 'PROD-39', nombre: 'Reloj mujer cuadrado f/blanco', categoria: 'Reloj', stock: 2, precio: 16000 },
  { sku: 'PROD-40', nombre: 'Rolex sin marca', categoria: 'Reloj', stock: 1, precio: 15000 },
  { sku: 'PROD-41', nombre: 'Casio Vintage c/negra f/azul', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-42', nombre: 'Casio Vintage c/negra f/gris', categoria: 'Reloj', stock: 3, precio: 35000 },
  { sku: 'PROD-43', nombre: 'Casio Vintage c/plateada f/bordo', categoria: 'Reloj', stock: 1, precio: 35000 },
  { sku: 'PROD-44', nombre: 'Casio 40mm f/plateado c/plateada', categoria: 'Reloj', stock: 0, precio: 35000 }
];

/* =====================================================================
   ESTADO EN MEMORIA DE LA APLICACIÓN
   ===================================================================== */
const STORAGE_KEY_CARRITO = 'chacal_relojes_cart_v3';
let inventarioActual = [];
let mapaProductosPorSku = {};
let skusDestacadosTop = new Set();
let carrito = [];
let filtroActivo = 'Destacados';
let terminoBusqueda = '';
let vistaCatalogoCompleto = false;
let toastTimeoutId = null;
let elementoFocoAnterior = null;
let imagenesModal = [];
let indiceImagenModal = 0;
let generacionGaleriaModal = 0;

/* =====================================================================
   UTILIDADES DE SEGURIDAD Y FORMATEO
   ===================================================================== */

/**
 * Sanitiza cadenas de texto contra inyección XSS antes de insertar en el DOM.
 */
function escapeHTML(valor) {
  if (valor === null || valor === undefined) return '';
  return String(valor)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Valida que el SKU contenga únicamente caracteres alfanuméricos y guiones seguros.
 */
function sanitizarSku(rawSku) {
  const limpio = String(rawSku || '').trim().toUpperCase().replace(/[^A-Z0-9\-_]/g, '');
  return limpio || 'SKU-GEN';
}

function buscarImagenLocal(rutaBase, alEncontrar, alFaltar) {
  const extensiones = ['jpg', 'jpeg', 'png', 'webp'];
  let indiceExtension = 0;

  function probarExtension() {
    if (indiceExtension >= extensiones.length) {
      alFaltar();
      return;
    }

    const ruta = `${rutaBase}.${extensiones[indiceExtension]}`;
    const prueba = new Image();
    prueba.onload = () => alEncontrar(ruta);
    prueba.onerror = () => {
      indiceExtension += 1;
      probarExtension();
    };
    prueba.src = ruta;
  }

  probarExtension();
}

/**
 * Valida y normaliza un objeto producto recibido desde el catálogo base o API externa.
 */
function normalizarProductoPublico(rawItem, indiceOriginal = 0) {
  if (!rawItem || typeof rawItem !== 'object') return null;
  const skuRaw = String(rawItem.sku || '').trim();
  if (!/^[A-Z0-9][A-Z0-9_-]{0,39}$/i.test(skuRaw)) return null;
  const sku = sanitizarSku(skuRaw);
  const nombre = String(rawItem.nombre || '').trim().slice(0, 120);
  if (!sku || !nombre) return null;

  const categoriaRaw = String(rawItem.categoria || 'Reloj').trim().slice(0, 40);
  const stockParsed = Number(rawItem.stock);
  const stock = Number.isSafeInteger(stockParsed) && stockParsed > 0 ? stockParsed : 0;

  const precioParsed = Number(rawItem.precio);
  const precio = Number.isSafeInteger(precioParsed) && precioParsed >= 0 ? precioParsed : 0;

  return {
    sku,
    nombre,
    categoria: categoriaRaw || 'Reloj',
    stock,
    precio,
    imagen: `img/${sku}.jpg`,
    imagenAlternativa: `img/${sku}-2`,
    ordenOriginal: indiceOriginal
  };
}

/**
 * Verifica que el endpoint configurado utilice protocolo HTTPS seguro.
 */
function esUrlEndpointSegura(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:'
      && parsed.hostname === 'script.google.com'
      && !parsed.username
      && !parsed.password
      && /^\/macros\/s\/[^/]+\/exec\/?$/.test(parsed.pathname);
  } catch (e) {
    return false;
  }
}

/**
 * Formatea un importe numérico en pesos argentinos con punto de miles (ej: $60.000).
 */
function formatearPesos(valor) {
  const num = Number.isFinite(Number(valor)) ? Number(valor) : 0;
  return '$' + num.toLocaleString('es-AR');
}

/**
 * Devuelve el límite inicial de tarjetas visibles según el viewport.
 */
function obtenerLimiteInicialPorViewport() {
  return window.innerWidth < 640 ? 4 : 6;
}

/**
 * Muestra el fallback SVG cuando una imagen falla al cargar.
 */
function aplicarFallbackImagen(imgEl) {
  if (!imgEl || imgEl.dataset.fallbackApplied === 'true') return;
  imgEl.dataset.fallbackApplied = 'true';
  imgEl.classList.add('hidden');
  const fallback = imgEl.nextElementSibling;
  if (fallback) {
    fallback.classList.remove('hidden');
  }
}

function actualizarControlesGaleriaModal() {
  const controls = document.getElementById('modal-gallery-controls');
  const counter = document.getElementById('modal-image-count');
  if (!controls || !counter) return;

  controls.classList.toggle('hidden', imagenesModal.length < 2);
  counter.textContent = `${indiceImagenModal + 1} / ${imagenesModal.length}`;
}

function mostrarImagenGaleriaModal(indice) {
  if (!Number.isInteger(indice) || indice < 0 || indice >= imagenesModal.length) return;

  const image = document.querySelector('#modal-media-wrapper img[data-modal-gallery-image]');
  if (!image) return;

  indiceImagenModal = indice;
  image.dataset.fallbackApplied = 'false';
  image.classList.remove('hidden');
  const fallback = image.nextElementSibling;
  if (fallback) fallback.classList.add('hidden');
  image.src = imagenesModal[indice];
  actualizarControlesGaleriaModal();
}

function navegarGaleriaModal(direccion) {
  if (imagenesModal.length < 2) return;
  const siguienteIndice = (indiceImagenModal + direccion + imagenesModal.length) % imagenesModal.length;
  mostrarImagenGaleriaModal(siguienteIndice);
}

function descubrirImagenesGaleriaModal(prod, numero, generacion) {
  if (generacion !== generacionGaleriaModal) return;

  const rutaBase = numero === 2 ? prod.imagenAlternativa : `img/${prod.sku}-${numero}`;
  buscarImagenLocal(rutaBase, (ruta) => {
    if (generacion !== generacionGaleriaModal) return;
    imagenesModal.push(ruta);
    actualizarControlesGaleriaModal();
    descubrirImagenesGaleriaModal(prod, numero + 1, generacion);
  }, () => {
    if (generacion === generacionGaleriaModal) actualizarControlesGaleriaModal();
  });
}

/* =====================================================================
   CLASIFICACIÓN DE LÍNEAS, ESPECIFICACIONES Y FALLBACKS SVG
   ===================================================================== */

function obtenerLineaProducto(prod) {
  const nom = prod.nombre.toLowerCase();
  const cat = prod.categoria.toLowerCase();

  if (cat.includes('billetera') || nom.includes('billetera')) {
    return 'Billeteras';
  }
  if (nom.includes('mujer')) {
    return 'Dama';
  }
  if (nom.includes('gshock') || nom.includes('g-shock')) {
    return 'G-Shock';
  }
  if (nom.includes('poedagar') || nom.includes('rolex')) {
    return 'Poedagar & Rolex';
  }
  return 'Casio Vintage';
}

function interpretarEspecificaciones(prod) {
  const nom = prod.nombre;
  const low = nom.toLowerCase();
  const detalles = [];

  if (prod.categoria.toLowerCase() === 'billetera') {
    detalles.push({ etiqueta: 'Categoría', valor: 'Marroquinería & Accesorios' });
    const motivo = nom.replace(/billetera/i, '').trim();
    if (motivo) detalles.push({ etiqueta: 'Edición / Diseño', valor: motivo });
    detalles.push({ etiqueta: 'Formato', valor: 'Billetera plegable de uso diario' });
    return {
      resumenCorto: `Edición ${motivo || 'Clásica'} • Terminación cuidada`,
      filas: detalles
    };
  }

  if (low.includes('doble maquina')) {
    detalles.push({ etiqueta: 'Módulo', valor: 'Doble máquina (Analógico + Digital)' });
  } else if (low.includes('gshock')) {
    detalles.push({ etiqueta: 'Línea', valor: 'Deportivo' });
  } else if (low.includes('poedagar')) {
    detalles.push({ etiqueta: 'Línea', valor: 'Clásico ejecutivo Poedagar 930' });
  } else if (low.includes('rolex')) {
    detalles.push({ etiqueta: 'Línea', valor: 'Estética clásica de vestir' });
  } else {
    detalles.push({ etiqueta: 'Línea', valor: 'Relojería clásica / retro' });
  }

  const rasgosCaja = [];
  if (low.includes('40mm')) rasgosCaja.push('40mm');
  if (low.includes('36mm')) rasgosCaja.push('36mm');
  if (low.includes('cuad')) rasgosCaja.push('Caja cuadrada');
  if (low.includes('octogonal')) rasgosCaja.push('Bisel octogonal');

  if (low.includes('c/negra')) rasgosCaja.push('Caja/Malla negra');
  else if (low.includes('c/plateada') || low.includes('c/metal')) rasgosCaja.push('Caja/Malla plateada');
  else if (low.includes('c/dorado')) rasgosCaja.push('Acabado dorado');
  else if (low.includes('c/oro rosado')) rasgosCaja.push('Acabado oro rosado');
  else if (low.includes('c/cuero')) rasgosCaja.push('Correa de cuero');
  else if (low.includes('total black')) rasgosCaja.push('Acabado Total Black');

  if (rasgosCaja.length > 0) {
    detalles.push({ etiqueta: 'Caja & Malla', valor: rasgosCaja.join(' • ') });
  }

  const matchFondo = low.match(/f\/([a-záéíóúñ\- ]+)/i);
  if (matchFondo && matchFondo[1]) {
    const colorFondo = matchFondo[1].trim();
    const capitalizado = colorFondo.charAt(0).toUpperCase() + colorFondo.slice(1);
    detalles.push({ etiqueta: 'Esfera / Fondo', valor: capitalizado });
  } else if (low.includes('fondo negro') || low.includes('total black')) {
    detalles.push({ etiqueta: 'Esfera / Fondo', valor: 'Negro' });
  }

  const resumenCorto = detalles
    .slice(0, 2)
    .map((d) => d.valor)
    .join(' • ');

  return {
    resumenCorto: resumenCorto || 'Pieza de calidad',
    filas: detalles
  };
}

function crearHtmlFallbackProducto(prod, esModal = false) {
  const linea = obtenerLineaProducto(prod);
  const skuEsc = escapeHTML(prod.sku);
  const nomEsc = escapeHTML(prod.nombre);
  const sizeIcon = esModal ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-16 h-16 sm:w-20 sm:h-20';

  let iconoSvg = '';

  if (linea === 'Billeteras') {
    iconoSvg = `
      <svg class="${sizeIcon} text-silver/80" viewBox="0 0 96 96" fill="none">
        <rect x="14" y="24" width="68" height="48" rx="8" stroke="currentColor" stroke-width="1.6"/>
        <path d="M14 34H82" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 4"/>
        <path d="M14 62H82" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 4"/>
        <rect x="60" y="41" width="22" height="14" rx="4" fill="#050506" stroke="currentColor" stroke-width="1.6"/>
        <circle cx="67" cy="48" r="2.2" fill="currentColor"/>
      </svg>
    `;
  } else if (linea === 'G-Shock') {
    iconoSvg = `
      <svg class="${sizeIcon} text-silver/80" viewBox="0 0 96 96" fill="none">
        <rect x="33" y="6" width="30" height="13" rx="2.5" stroke="currentColor" stroke-width="1.4"/>
        <rect x="33" y="77" width="30" height="13" rx="2.5" stroke="currentColor" stroke-width="1.4"/>
        <polygon points="34,19 62,19 77,34 77,62 62,77 34,77 19,62 19,34" stroke="currentColor" stroke-width="1.9"/>
        <circle cx="48" cy="48" r="20" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="48" cy="48" r="2.4" fill="currentColor"/>
        <path d="M48 33V48L59 54" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        <line x1="15" y1="36" x2="19" y2="36" stroke="currentColor" stroke-width="2"/>
        <line x1="15" y1="60" x2="19" y2="60" stroke="currentColor" stroke-width="2"/>
        <line x1="77" y1="36" x2="81" y2="36" stroke="currentColor" stroke-width="2"/>
        <line x1="77" y1="60" x2="81" y2="60" stroke="currentColor" stroke-width="2"/>
      </svg>
    `;
  } else if (linea === 'Casio Vintage') {
    iconoSvg = `
      <svg class="${sizeIcon} text-silver/80" viewBox="0 0 96 96" fill="none">
        <path d="M35 8H61L64 21H32L35 8Z" stroke="currentColor" stroke-width="1.3"/>
        <path d="M32 75H64L61 88H35L32 75Z" stroke="currentColor" stroke-width="1.3"/>
        <polygon points="32,21 64,21 73,30 73,66 64,75 32,75 23,66 23,30" stroke="currentColor" stroke-width="1.7"/>
        <rect x="30" y="32" width="36" height="24" rx="2.5" stroke="currentColor" stroke-width="1.2"/>
        <text x="48" y="48" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600" text-anchor="middle" letter-spacing="1">10:58</text>
        <line x1="33" y1="64" x2="63" y2="64" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3"/>
      </svg>
    `;
  } else {
    iconoSvg = `
      <svg class="${sizeIcon} text-silver/80" viewBox="0 0 96 96" fill="none">
        <rect x="35" y="6" width="26" height="14" rx="2" stroke="currentColor" stroke-width="1.3"/>
        <rect x="35" y="76" width="26" height="14" rx="2" stroke="currentColor" stroke-width="1.3"/>
        <circle cx="48" cy="48" r="29" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="48" cy="48" r="23.5" stroke="currentColor" stroke-width="0.8" stroke-dasharray="2 4"/>
        <line x1="48" y1="22" x2="48" y2="26" stroke="currentColor" stroke-width="1.6"/>
        <line x1="48" y1="70" x2="48" y2="74" stroke="currentColor" stroke-width="1.6"/>
        <line x1="22" y1="48" x2="26" y2="48" stroke="currentColor" stroke-width="1.6"/>
        <line x1="70" y1="48" x2="74" y2="48" stroke="currentColor" stroke-width="1.6"/>
        <circle cx="48" cy="48" r="2.2" fill="currentColor"/>
        <path d="M48 31V48L60 55" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
      </svg>
    `;
  }

  return `
    <div class="w-full h-full flex flex-col items-center justify-center p-4 sm:p-5 text-center bg-gradient-to-br from-graphiteLight via-obsidian to-graphite select-none">
      ${iconoSvg}
      <span class="font-mono text-[10px] uppercase tracking-[0.22em] text-silver mt-2.5">${skuEsc}</span>
      <span class="font-serif text-sm sm:text-base text-offwhite/85 line-clamp-1 mt-1 max-w-[205px]">${nomEsc}</span>
    </div>
  `;
}

/* =====================================================================
   BARRA SUPERIOR FIJA DE PROGRESO DE SCROLL
   ===================================================================== */
let scrollTicking = false;

function actualizarBarraProgresoScroll() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const porcentaje = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

  if (progressBar) {
    progressBar.style.width = `${porcentaje.toFixed(2)}%`;
  }

  scrollTicking = false;
}

/* =====================================================================
   SINCRONIZACIÓN DE DATOS DE CONTACTO
   ===================================================================== */
function aplicarDatosContacto() {
  try {
    const mensajeBase = encodeURIComponent(`Hola ${CONFIG_CONTACTO.nombreMarca}, quisiera hacer una consulta.`);
    document.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
      el.href = `https://wa.me/${CONFIG_CONTACTO.whatsapp}?text=${mensajeBase}`;
    });

    document.querySelectorAll('[data-contact-whatsapp-text]').forEach((el) => {
      el.textContent = CONFIG_CONTACTO.whatsappDisplay;
    });

    document.querySelectorAll('[data-contact-instagram-link]').forEach((el) => {
      el.href = CONFIG_CONTACTO.instagramUrl;
    });
    document.querySelectorAll('[data-contact-instagram-text]').forEach((el) => {
      el.textContent = CONFIG_CONTACTO.instagram;
    });

    document.querySelectorAll('[data-contact-email-link]').forEach((el) => {
      el.href = `mailto:${CONFIG_CONTACTO.email}`;
    });
    document.querySelectorAll('[data-contact-email-text]').forEach((el) => {
      el.textContent = CONFIG_CONTACTO.email;
    });

    document.querySelectorAll('[data-contact-ubicacion-text]').forEach((el) => {
      el.textContent = CONFIG_CONTACTO.ubicacion;
    });
  } catch (err) {
    console.error('Error al aplicar datos de contacto:', err);
  }
}

/* =====================================================================
   NOTIFICACIÓN VISUAL TOAST (SIN ALERTAS NATIVAS)
   ===================================================================== */
function mostrarToast(mensaje) {
  const toast = document.getElementById('toast-notificacion');
  const texto = document.getElementById('toast-texto');
  if (!toast || !texto) return;

  texto.textContent = mensaje;
  toast.classList.remove('hidden');
  toast.classList.add('flex');

  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex');
  }, 3400);
}

/* =====================================================================
   GESTIÓN DE INVENTARIO, ORDEN POR MAYOR PRECIO Y SYNC SEGURA
   ===================================================================== */
function establecerInventario(listaCruda) {
  const validados = [];
  const nuevoMapa = {};

  listaCruda.forEach((item, index) => {
    const normalizado = normalizarProductoPublico(item, index);
    if (normalizado && !nuevoMapa[normalizado.sku]) {
      validados.push(normalizado);
      nuevoMapa[normalizado.sku] = normalizado;
    }
  });

  validados.sort((a, b) => {
    const dispA = a.stock > 0 ? 1 : 0;
    const dispB = b.stock > 0 ? 1 : 0;
    if (dispB !== dispA) return dispB - dispA;
    if (b.precio !== a.precio) return b.precio - a.precio;
    return a.ordenOriginal - b.ordenOriginal;
  });

  inventarioActual = validados;
  mapaProductosPorSku = nuevoMapa;

  const top3 = validados.filter((p) => p.stock > 0).slice(0, 3);
  skusDestacadosTop = new Set(top3.map((p) => p.sku));

  validarCarritoContraStock();
  renderizarFiltros();
  renderizarCatalogo();
  renderizarCarrito();
}

function actualizarIndicadorEstadoDB(modo, texto) {
  const dot = document.getElementById('db-status-dot');
  const label = document.getElementById('db-status-text');
  if (!dot || !label) return;

  dot.className = 'w-2 h-2 rounded-full shrink-0';
  if (modo === 'live') {
    dot.classList.add('bg-beige', 'animate-pulse');
  } else if (modo === 'syncing') {
    dot.classList.add('bg-silverBright', 'animate-ping');
  } else if (modo === 'offline') {
    dot.classList.add('bg-steel');
  } else {
    dot.classList.add('bg-silver');
  }

  label.textContent = texto;
}

async function sincronizarInventario(esManual = false) {
  const iconSpin = document.getElementById('icon-sync-spin');
  if (iconSpin) iconSpin.classList.add('animate-spin');

  const endpoint = (CONFIG_DB.ENDPOINT_URL || '').trim();

  if (!endpoint) {
    setTimeout(() => {
      if (iconSpin) iconSpin.classList.remove('animate-spin');
      actualizarIndicadorEstadoDB('base', `Catálogo base (${inventarioActual.length} SKUs)`);
      if (esManual) {
        mostrarToast('Stock verificado con el catálogo base (44 piezas).');
      }
    }, 300);
    return;
  }

  if (!esUrlEndpointSegura(endpoint)) {
    if (iconSpin) iconSpin.classList.remove('animate-spin');
    actualizarIndicadorEstadoDB('offline', 'URL de endpoint inválida (requiere HTTPS)');
    if (esManual) {
      mostrarToast('Error de configuración: ENDPOINT_URL debe comenzar con https://');
    }
    return;
  }

  actualizarIndicadorEstadoDB('syncing', 'Sincronizando stock...');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), CONFIG_DB.REQUEST_TIMEOUT_MS);

  try {
    const respuesta = await fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }

    const data = await respuesta.json();
    const listaRemota = Array.isArray(data) ? data : (Array.isArray(data.productos) ? data.productos : null);

    if (!listaRemota || listaRemota.length === 0) {
      throw new Error('Formato de datos vacío o inválido');
    }

    establecerInventario(listaRemota);

    const ahora = new Date();
    const horaStr = ahora.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
    actualizarIndicadorEstadoDB('live', `En vivo • Act. ${horaStr}`);

    if (esManual) {
      mostrarToast(`Stock sincronizado en vivo (${inventarioActual.length} piezas).`);
    }
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn('Sincronización en vivo no disponible, manteniendo inventario seguro:', error);
    actualizarIndicadorEstadoDB('offline', 'Respaldo local activo');
    if (esManual) {
      mostrarToast('No se pudo conectar al servidor. Mostrando stock local.');
    }
  } finally {
    if (iconSpin) iconSpin.classList.remove('animate-spin');
  }
}

/* =====================================================================
   FILTROS HORIZONTALES TÁCTILES, BUSCADOR Y DESPLIEGUE PROGRESIVO
   ===================================================================== */
const DEFINICION_FILTROS = [
  'Destacados',
  'Casio Vintage',
  'Todos',
  'G-Shock',
  'Poedagar & Rolex',
  'Dama',
  'Billeteras',
  'Disponibles'
];

function contarPorFiltro(nombreFiltro) {
  if (nombreFiltro === 'Todos') return inventarioActual.length;
  if (nombreFiltro === 'Destacados') {
    return inventarioActual.filter((p) => skusDestacadosTop.has(p.sku)).length;
  }
  if (nombreFiltro === 'Disponibles') {
    return inventarioActual.filter((p) => p.stock > 0).length;
  }
  return inventarioActual.filter((p) => obtenerLineaProducto(p) === nombreFiltro).length;
}

function renderizarFiltros() {
  const container = document.getElementById('filtros-container');
  if (!container) return;

  container.innerHTML = DEFINICION_FILTROS.map((filtro) => {
    const activo = filtro === filtroActivo;
    const cantidad = contarPorFiltro(filtro);
    const filtroEsc = escapeHTML(filtro);
    const clases = activo
      ? 'bg-silverBright text-obsidian border-silverBright font-semibold'
      : 'bg-graphite text-offwhite/85 border-white/15 hover:bg-white/10 hover:border-white/60 hover:text-silverBright';

    const badgeClases = activo
      ? 'bg-obsidian/15 text-obsidian'
      : 'bg-obsidian text-steel';

    return `
      <button
        type="button"
        role="tab"
        aria-selected="${activo ? 'true' : 'false'}"
        data-action="select-filter"
        data-filter="${filtroEsc}"
        class="shrink-0 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-lg font-mono text-xs uppercase tracking-[0.11em] leading-none border transition-all ${clases}"
      >
        <span>${filtroEsc}</span>
        <span class="inline-flex items-center justify-center px-1.5 py-0.5 rounded text-[10px] leading-none tabular-nums ${badgeClases}">
          ${cantidad}
        </span>
      </button>
    `;
  }).join('');
}

function cambiarFiltro(nuevoFiltro) {
  filtroActivo = nuevoFiltro;
  renderizarFiltros();
  renderizarCatalogo();
}

function seleccionarVistaCatalogo(mostrarCatalogoCompleto) {
  if (mostrarCatalogoCompleto) {
    vistaCatalogoCompleto = true;
    filtroActivo = 'Todos';
    limpiarBusqueda();
    renderizarFiltros();
  } else {
    restablecerVistaInicialCatalogo();
  }

  const seccionCatalogo = document.getElementById('catalogo');
  if (seccionCatalogo) {
    seccionCatalogo.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function restablecerVistaInicialCatalogo() {
  vistaCatalogoCompleto = false;
  filtroActivo = 'Destacados';
  limpiarBusqueda();
  renderizarFiltros();
}

function limpiarBusqueda() {
  const input = document.getElementById('input-buscador');
  const btnLimpiar = document.getElementById('btn-limpiar-busqueda');
  if (input) input.value = '';
  terminoBusqueda = '';
  if (btnLimpiar) {
    btnLimpiar.classList.add('hidden');
    btnLimpiar.classList.remove('inline-flex');
  }
  renderizarCatalogo();
}

function resetearFiltrosYBusqueda() {
  restablecerVistaInicialCatalogo();
}

function obtenerProductosFiltrados() {
  const q = terminoBusqueda.trim().toLowerCase();

  return inventarioActual.filter((prod) => {
    if (filtroActivo === 'Destacados' && !skusDestacadosTop.has(prod.sku)) {
      return false;
    } else if (filtroActivo === 'Disponibles' && prod.stock <= 0) {
      return false;
    } else if (
      filtroActivo !== 'Todos' &&
      filtroActivo !== 'Destacados' &&
      filtroActivo !== 'Disponibles' &&
      obtenerLineaProducto(prod) !== filtroActivo
    ) {
      return false;
    }

    if (q) {
      const coincideNombre = prod.nombre.toLowerCase().includes(q);
      const coincideSku = prod.sku.toLowerCase().includes(q);
      const coincideLinea = obtenerLineaProducto(prod).toLowerCase().includes(q);
      return coincideNombre || coincideSku || coincideLinea;
    }

    return true;
  });
}

/* =====================================================================
   RENDERIZADO DE TARJETAS DE CATÁLOGO (BADGES DE STOCK EN BEIGE)
   ===================================================================== */
function renderizarCatalogo() {
  const grid = document.getElementById('grid-productos');
  const contador = document.getElementById('contador-piezas');
  const sinResultados = document.getElementById('estado-sin-resultados');
  const resumenDisponibles = document.getElementById('resumen-disponibles');
  const contenedorToggle = document.getElementById('contenedor-toggle-catalogo');
  const textoToggle = document.getElementById('texto-toggle-catalogo');
  const tituloCatalogo = document.getElementById('titulo-catalogo');
  const catalogoEyebrow = document.getElementById('catalogo-eyebrow');
  const btnVolverBoveda = document.getElementById('btn-volver-boveda');
  const tituloSinResultados = document.getElementById('titulo-sin-resultados');

  if (!grid) return;
  grid.classList.toggle('is-catalog-view', vistaCatalogoCompleto);
  grid.setAttribute('aria-label', vistaCatalogoCompleto ? 'Productos del Catálogo' : 'Productos de La Bóveda');
  if (tituloCatalogo) tituloCatalogo.textContent = vistaCatalogoCompleto ? 'Catálogo' : 'La Bóveda';
  if (catalogoEyebrow) {
    catalogoEyebrow.textContent = vistaCatalogoCompleto
      ? 'CATÁLOGO OFICIAL // TODAS LAS PIEZAS'
      : 'CATÁLOGO OFICIAL // MAYOR EXCLUSIVIDAD PRIMERO';
  }
  if (btnVolverBoveda) {
    btnVolverBoveda.classList.toggle('hidden', !vistaCatalogoCompleto);
    btnVolverBoveda.classList.toggle('inline-flex', vistaCatalogoCompleto);
  }
  if (tituloSinResultados) {
    tituloSinResultados.textContent = vistaCatalogoCompleto
      ? 'Sin coincidencias en el catálogo'
      : 'Sin coincidencias en La Bóveda';
  }

  const dispTotal = inventarioActual.filter((p) => p.stock > 0).length;
  const agotadosTotal = inventarioActual.length - dispTotal;
  if (resumenDisponibles) {
    resumenDisponibles.textContent = `${dispTotal} disponibles • ${agotadosTotal} sin stock`;
  }

  const listaFiltrada = obtenerProductosFiltrados();
  const hayBusquedaActiva = terminoBusqueda.trim().length > 0;
  const limiteInicial = obtenerLimiteInicialPorViewport();

  const listaVisible =
    hayBusquedaActiva || vistaCatalogoCompleto
      ? listaFiltrada
      : listaFiltrada.slice(0, limiteInicial);

  if (contador) {
    if (listaFiltrada.length === 0) {
      contador.textContent = '0 PIEZAS';
    } else if (listaVisible.length < listaFiltrada.length) {
      contador.textContent = `MOSTRANDO ${listaVisible.length} DE ${listaFiltrada.length}`;
    } else {
      contador.textContent = `${listaFiltrada.length} ${listaFiltrada.length === 1 ? 'PIEZA' : 'PIEZAS'}`;
    }
  }

  if (contenedorToggle && textoToggle) {
    if (vistaCatalogoCompleto || hayBusquedaActiva) {
      contenedorToggle.classList.add('hidden');
    } else {
      contenedorToggle.classList.remove('hidden');
      textoToggle.textContent = 'Ver catálogo completo';
    }
  }

  if (listaFiltrada.length === 0) {
    grid.innerHTML = '';
    grid.classList.add('hidden');
    if (sinResultados) sinResultados.classList.remove('hidden');
    return;
  }

  grid.classList.remove('hidden');
  if (sinResultados) sinResultados.classList.add('hidden');

  grid.innerHTML = listaVisible.map((prod) => {
    const sinStock = prod.stock <= 0;
    const ultimaUnidad = prod.stock === 1;
    const esDestacado = !sinStock && skusDestacadosTop.has(prod.sku);
    const linea = obtenerLineaProducto(prod);
    const specs = interpretarEspecificaciones(prod);

    const skuEsc = escapeHTML(prod.sku);
    const nombreEsc = escapeHTML(prod.nombre);
    const lineaEsc = escapeHTML(linea);
    const resumenEsc = escapeHTML(specs.resumenCorto);
    const imgEsc = escapeHTML(prod.imagen);
    const imgAlternativaEsc = escapeHTML(prod.imagenAlternativa);

    let badgeStockHtml = '';
    if (sinStock) {
      badgeStockHtml = `
        <span class="inline-flex items-center justify-center px-2.5 py-1 rounded bg-obsidian border border-beige/25 font-mono text-[10px] font-semibold uppercase tracking-wider leading-none text-beige/60">
          NO DISPONIBLE
        </span>
      `;
    } else if (ultimaUnidad) {
      badgeStockHtml = `
        <span class="inline-flex items-center justify-center px-2.5 py-1 rounded bg-beige border border-beige font-mono text-[10px] font-semibold leading-none text-obsidian">
          Última unidad
        </span>
      `;
    } else {
      badgeStockHtml = `
        <span class="inline-flex items-center justify-center px-2.5 py-1 rounded bg-beige/15 border border-beige/45 font-mono text-[10px] font-medium leading-none text-beigeLight tabular-nums">
          Stock: ${prod.stock} disp.
        </span>
      `;
    }

    const badgeDestacadoHtml = esDestacado
      ? `
        <span class="absolute top-2.5 left-2.5 inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded bg-silverBright text-obsidian font-mono text-[9px] font-bold uppercase tracking-[0.16em] leading-none shadow-md">
          <span>★</span>
          <span>DESTACADO</span>
        </span>
      `
      : '';

    const msgReposicion = encodeURIComponent(
      `Hola ${CONFIG_CONTACTO.nombreMarca}! Vi en la web el modelo "${prod.nombre}" (${prod.sku}) que figura como No disponible. ¿Sabés cuándo vuelve a ingresar?`
    );
    const urlReposicion = `https://wa.me/${CONFIG_CONTACTO.whatsapp}?text=${msgReposicion}`;

    const accionHtml = sinStock
      ? `
        <div class="flex flex-col items-end gap-1.5">
          <button
            type="button"
            disabled
            class="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded bg-white/5 border border-white/10 font-mono text-[10px] uppercase tracking-[0.12em] leading-none text-steel/60 cursor-not-allowed"
          >
            No disponible
          </button>
          <a
            href="${urlReposicion}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 py-1 font-mono text-[10px] text-beigeLight hover:text-silverBright underline underline-offset-4 leading-none"
          >
            <span>Consultar reposición</span>
          </a>
        </div>
      `
      : `
        <div class="flex items-center gap-2">
          <button
            type="button"
            data-action="open-modal"
            data-sku="${skuEsc}"
            class="inline-flex items-center justify-center min-h-[44px] px-3.5 rounded bg-obsidian border border-white/20 font-mono text-[11px] uppercase tracking-[0.12em] leading-none text-offwhite hover:border-white hover:text-silverBright transition-colors"
          >
            Ficha
          </button>
          <button
            type="button"
            data-action="add-to-cart"
            data-sku="${skuEsc}"
            class="min-h-[44px] px-4 rounded btn-mono-arch font-mono text-[11px] font-semibold uppercase tracking-[0.12em] gap-1"
          >
            <span>+ Agregar</span>
          </button>
        </div>
      `;

    return `
      <article class="vault-card rounded-xl bg-graphite border ${
        sinStock
          ? 'border-white/10 is-sold-out opacity-80'
          : esDestacado
          ? 'border-white/35 shadow-[0_12px_32px_-12px_rgba(255,255,255,0.12)]'
          : 'border-white/10'
      } overflow-hidden flex flex-col justify-between">
        <div>
          <div class="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-2 bg-obsidian/55">
            <span class="font-mono text-[10px] tracking-[0.18em] leading-none text-steel">${skuEsc}</span>
            ${badgeStockHtml}
          </div>

          <button
            type="button"
            data-action="open-modal"
            data-sku="${skuEsc}"
            aria-label="Ver ficha técnica de ${nombreEsc}"
            class="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 group"
          >
            <div
              class="relative aspect-[4/3] overflow-hidden bg-obsidian"
              data-primary-image="${imgEsc}"
              data-hover-image="${imgAlternativaEsc}"
            >
              <img
                src="${imgEsc}"
                alt="${nombreEsc}"
                loading="lazy"
                data-fallback-img="true"
                data-product-card-image="true"
                class="w-full h-full object-cover object-center transition-transform duration-500 ${sinStock ? 'grayscale-[55%]' : 'group-hover:scale-105'}"
              />
              <div class="hidden w-full h-full">
                ${crearHtmlFallbackProducto(prod, false)}
              </div>

              ${badgeDestacadoHtml}

              <span class="absolute bottom-2.5 left-2.5 inline-flex items-center justify-center px-2.5 py-1 rounded bg-obsidian/85 backdrop-blur-sm border border-white/15 font-mono text-[9px] uppercase tracking-[0.14em] leading-none text-silver">
                ${lineaEsc}
              </span>

              ${sinStock ? `
                <div class="absolute inset-0 bg-obsidian/50 flex items-center justify-center pointer-events-none">
                  <span class="px-3.5 py-1.5 rounded bg-obsidian/95 border border-beige/40 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] leading-none text-beigeLight shadow-lg">
                    NO DISPONIBLE
                  </span>
                </div>
              ` : ''}
            </div>

            <div class="p-4">
              <h3 class="font-serif text-xl sm:text-2xl font-semibold text-offwhite leading-snug group-hover:text-silverBright transition-colors">
                ${nombreEsc}
              </h3>
              <p class="font-mono text-[11px] text-steel mt-1.5 leading-relaxed line-clamp-2">
                ${resumenEsc}
              </p>
            </div>
          </button>
        </div>

        <div class="px-4 py-3.5 border-t border-white/10 flex items-center justify-between gap-2 bg-obsidian/35">
          <div>
            <span class="font-mono text-[9px] uppercase tracking-[0.2em] leading-none text-steel block">VALOR</span>
            <span class="font-mono text-base sm:text-lg font-semibold ${sinStock ? 'text-steel line-through' : 'text-silverBright'} tabular-nums mt-1 block">
              ${formatearPesos(prod.precio)}
            </span>
          </div>
          ${accionHtml}
        </div>
      </article>
    `;
  }).join('');
}

/* =====================================================================
   MODAL DE VISTA RÁPIDA / FICHA TÉCNICA
   ===================================================================== */
function abrirModalProducto(sku) {
  const prod = mapaProductosPorSku[sku];
  if (!prod) return;

  const modal = document.getElementById('modal-producto');
  const mediaWrapper = document.getElementById('modal-media-wrapper');
  const specs = interpretarEspecificaciones(prod);
  const sinStock = prod.stock <= 0;
  const esDestacado = !sinStock && skusDestacadosTop.has(prod.sku);

  const skuEsc = escapeHTML(prod.sku);
  const nombreEsc = escapeHTML(prod.nombre);
  const imgEsc = escapeHTML(prod.imagen);
  const generacionGaleria = ++generacionGaleriaModal;
  imagenesModal = [prod.imagen];
  indiceImagenModal = 0;

  if (mediaWrapper) {
    mediaWrapper.innerHTML = `
      <img
        src="${imgEsc}"
        alt="${nombreEsc}"
        data-fallback-img="true"
        data-modal-gallery-image="true"
        class="modal-product-image ${sinStock ? 'grayscale-[55%]' : ''}"
      />
      <div class="modal-product-fallback hidden absolute inset-0 w-full h-full flex items-center justify-center">
        ${crearHtmlFallbackProducto(prod, true)}
      </div>
      <div id="modal-gallery-controls" role="group" aria-label="Navegación de fotos" class="modal-gallery-controls hidden absolute z-10 flex items-center justify-between gap-3">
        <button
          type="button"
          data-action="previous-modal-image"
          aria-label="Ver foto anterior"
          class="w-11 h-11 rounded bg-obsidian/90 border border-white/25 text-offwhite hover:text-silverBright hover:border-white inline-flex items-center justify-center transition-colors"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <span id="modal-image-count" aria-live="polite" aria-atomic="true" class="px-3 py-2 rounded bg-obsidian/90 border border-white/20 font-mono text-xs text-silverBright tabular-nums">
          1 / 1
        </span>
        <button
          type="button"
          data-action="next-modal-image"
          aria-label="Ver foto siguiente"
          class="w-11 h-11 rounded bg-obsidian/90 border border-white/25 text-offwhite hover:text-silverBright hover:border-white inline-flex items-center justify-center transition-colors"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
      ${esDestacado ? `
        <span class="absolute top-3 left-3 inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded bg-silverBright text-obsidian font-mono text-[10px] font-bold uppercase tracking-[0.16em] leading-none shadow-md">
          <span>★</span>
          <span>DESTACADO</span>
        </span>
      ` : ''}
      ${sinStock ? `
        <div class="absolute inset-0 bg-obsidian/50 flex items-center justify-center pointer-events-none">
          <span class="px-4 py-2 rounded bg-obsidian/95 border border-beige/40 font-mono text-xs font-semibold uppercase tracking-[0.2em] leading-none text-beigeLight">
            NO DISPONIBLE
          </span>
        </div>
      ` : ''}
    `;
    actualizarControlesGaleriaModal();
    descubrirImagenesGaleriaModal(prod, 2, generacionGaleria);
  }

  document.getElementById('modal-ref').textContent = prod.sku;
  document.getElementById('modal-categoria').textContent = obtenerLineaProducto(prod);
  document.getElementById('modal-titulo').textContent = prod.nombre;
  document.getElementById('modal-precio').textContent = formatearPesos(prod.precio);

  const specsList = document.getElementById('modal-specs-list');
  if (specsList) {
    specsList.innerHTML = specs.filas.map((fila) => `
      <div class="flex items-baseline justify-between gap-3 text-xs">
        <span class="font-mono uppercase tracking-wider text-steel">${escapeHTML(fila.etiqueta)}:</span>
        <span class="text-offwhite/90 text-right font-medium">${escapeHTML(fila.valor)}</span>
      </div>
    `).join('');
  }

  const stockIndicator = document.getElementById('modal-stock-indicator');
  if (stockIndicator) {
    if (sinStock) {
      stockIndicator.className = 'mt-4 inline-flex items-center gap-2 px-2.5 py-1 rounded bg-obsidian border border-beige/25 text-xs text-beige/65 font-mono leading-none';
      stockIndicator.innerHTML = `<span class="w-2 h-2 rounded-full bg-beige/45 shrink-0"></span><span>Sin stock disponible actualmente</span>`;
    } else if (prod.stock === 1) {
      stockIndicator.className = 'mt-4 inline-flex items-center gap-2 px-2.5 py-1 rounded bg-beige border border-beige text-xs text-obsidian font-semibold font-mono leading-none';
      stockIndicator.innerHTML = `<span class="w-2 h-2 rounded-full bg-obsidian shrink-0"></span><span>Última unidad disponible en stock</span>`;
    } else {
      stockIndicator.className = 'mt-4 inline-flex items-center gap-2 px-2.5 py-1 rounded bg-beige/15 border border-beige/45 text-xs text-beigeLight font-mono leading-none';
      stockIndicator.innerHTML = `<span class="w-2 h-2 rounded-full bg-beige shrink-0"></span><span>Stock disponible: ${prod.stock} unidades</span>`;
    }
  }

  const actionsContainer = document.getElementById('modal-actions-container');
  if (actionsContainer) {
    if (sinStock) {
      const msgRep = encodeURIComponent(
        `Hola ${CONFIG_CONTACTO.nombreMarca}! Vi en la web el modelo "${prod.nombre}" (${prod.sku}) que figura como No disponible. ¿Sabés cuándo vuelve a ingresar?`
      );
      actionsContainer.innerHTML = `
        <button
          type="button"
          disabled
          class="w-full min-h-[46px] px-4 rounded bg-white/5 border border-white/15 font-mono text-xs uppercase tracking-[0.14em] leading-none text-steel/60 cursor-not-allowed"
        >
          No disponible
        </button>
        <a
          href="https://wa.me/${CONFIG_CONTACTO.whatsapp}?text=${msgRep}"
          target="_blank"
          rel="noopener noreferrer"
          class="w-full min-h-[44px] px-4 rounded bg-obsidian border border-white/35 font-mono text-[11px] uppercase tracking-[0.14em] leading-none text-silverBright hover:bg-silverBright hover:text-obsidian inline-flex items-center justify-center transition-colors"
        >
          Consultar reposición por WhatsApp
        </a>
      `;
    } else {
      const msgConsulta = encodeURIComponent(
        `Hola ${CONFIG_CONTACTO.nombreMarca}! Quisiera consultar por la pieza "${prod.nombre}" (${prod.sku}) publicada a ${formatearPesos(prod.precio)}.`
      );
      actionsContainer.innerHTML = `
        <button
          type="button"
          data-action="add-from-modal"
          data-sku="${skuEsc}"
          class="w-full min-h-[46px] px-4 rounded btn-mono-arch font-mono text-xs font-semibold uppercase tracking-[0.14em] gap-2"
        >
          <span>+ Agregar a la Bolsa</span>
        </button>
        <a
          href="https://wa.me/${CONFIG_CONTACTO.whatsapp}?text=${msgConsulta}"
          target="_blank"
          rel="noopener noreferrer"
          class="w-full min-h-[44px] px-4 rounded bg-obsidian border border-white/30 font-mono text-[11px] uppercase tracking-[0.14em] leading-none text-silverBright hover:bg-silverBright hover:text-obsidian inline-flex items-center justify-center transition-colors"
        >
          Consultar Pieza por WhatsApp
        </a>
      `;
    }
  }

  elementoFocoAnterior = document.activeElement;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';

  const closeBtn = modal.querySelector('[data-action="close-modal"]');
  if (closeBtn) closeBtn.focus();
}

function cerrarModalProducto() {
  const modal = document.getElementById('modal-producto');
  if (!modal || modal.classList.contains('hidden')) return;
  generacionGaleriaModal += 1;
  imagenesModal = [];
  indiceImagenModal = 0;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
  if (elementoFocoAnterior && typeof elementoFocoAnterior.focus === 'function') {
    elementoFocoAnterior.focus();
    elementoFocoAnterior = null;
  }
}

/* =====================================================================
   CARRITO DESLIZABLE CON CONTROL DE STOCK Y PERSISTENCIA
   ===================================================================== */
function cargarCarritoDesdeStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CARRITO);
    if (!raw) {
      carrito = [];
      return;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      carrito = parsed
        .filter((item) => item && typeof item.sku === 'string' && Number.isFinite(Number(item.cantidad)) && Number(item.cantidad) > 0)
        .map((item) => ({
          sku: sanitizarSku(item.sku),
          cantidad: Math.max(1, parseInt(item.cantidad, 10))
        }));
    }
  } catch (e) {
    carrito = [];
  }
}

function guardarCarritoEnStorage() {
  try {
    localStorage.setItem(STORAGE_KEY_CARRITO, JSON.stringify(carrito));
  } catch (e) {
    // Ignorar si localStorage no está disponible
  }
}

function validarCarritoContraStock() {
  let huboAjusteStock = false;
  let huboAgotados = false;

  carrito = carrito
    .filter((item) => Boolean(mapaProductosPorSku[item.sku]))
    .map((item) => {
      const prod = mapaProductosPorSku[item.sku];
      if (prod.stock <= 0) {
        huboAgotados = true;
        return { sku: item.sku, cantidad: 1, agotado: true };
      }
      if (item.cantidad > prod.stock) {
        huboAjusteStock = true;
        return { sku: item.sku, cantidad: prod.stock, agotado: false };
      }
      return { sku: item.sku, cantidad: item.cantidad, agotado: false };
    });

  guardarCarritoEnStorage();

  if (huboAgotados) {
    mostrarToast('Aviso: una pieza de tu bolsa se quedó sin stock y fue marcada como No disponible.');
  } else if (huboAjusteStock) {
    mostrarToast('Aviso: ajustamos las cantidades de tu bolsa al stock disponible actual.');
  }
}

function agregarAlCarrito(sku) {
  const prod = mapaProductosPorSku[sku];
  if (!prod) return;

  if (prod.stock <= 0) {
    mostrarToast(`"${prod.nombre}" figura como No disponible.`);
    return;
  }

  const existente = carrito.find((item) => item.sku === sku);
  if (existente) {
    if (existente.cantidad >= prod.stock) {
      mostrarToast(`Stock máximo alcanzado para ${prod.nombre} (${prod.stock} disp.).`);
      return;
    }
    existente.cantidad += 1;
    existente.agotado = false;
  } else {
    carrito.push({ sku, cantidad: 1, agotado: false });
  }

  guardarCarritoEnStorage();
  renderizarCarrito();
  mostrarToast(`Agregado: ${prod.nombre} (${prod.sku})`);
}

function cambiarCantidadCarrito(sku, delta) {
  const index = carrito.findIndex((item) => item.sku === sku);
  if (index === -1) return;

  const prod = mapaProductosPorSku[sku];
  if (!prod || prod.stock <= 0) {
    carrito.splice(index, 1);
    guardarCarritoEnStorage();
    renderizarCarrito();
    return;
  }

  const nuevaCantidad = carrito[index].cantidad + delta;

  if (nuevaCantidad <= 0) {
    carrito.splice(index, 1);
  } else if (nuevaCantidad > prod.stock) {
    mostrarToast(`Stock máximo disponible: ${prod.stock} ${prod.stock === 1 ? 'unidad' : 'unidades'}.`);
    return;
  } else {
    carrito[index].cantidad = nuevaCantidad;
  }

  guardarCarritoEnStorage();
  renderizarCarrito();
}

function eliminarDelCarrito(sku) {
  carrito = carrito.filter((item) => item.sku !== sku);
  guardarCarritoEnStorage();
  renderizarCarrito();
  mostrarToast('Pieza eliminada de la bolsa');
}

function vaciarCarrito() {
  if (carrito.length === 0) return;
  carrito = [];
  guardarCarritoEnStorage();
  renderizarCarrito();
  mostrarToast('Bolsa vaciada');
}

function renderizarCarrito() {
  const container = document.getElementById('cart-items-container');
  const badge = document.getElementById('cart-badge');
  const totalDisplay = document.getElementById('cart-total-display');
  const btnEnviar = document.getElementById('btn-enviar-pedido-wsp');
  const btnVaciar = document.getElementById('btn-vaciar-carrito');

  const itemsActivos = carrito.filter((item) => {
    const p = mapaProductosPorSku[item.sku];
    return p && p.stock > 0;
  });

  const totalUnidades = itemsActivos.reduce((acc, item) => acc + item.cantidad, 0);
  if (badge) badge.textContent = totalUnidades;

  if (!container) return;

  if (carrito.length === 0) {
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
        <div class="w-14 h-14 rounded-full bg-obsidian border border-white/25 inline-flex items-center justify-center text-silverBright mb-4">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <p class="font-serif text-2xl font-semibold text-offwhite">Tu bolsa está vacía</p>
        <p class="text-xs text-steel max-w-xs mt-2 leading-relaxed">
          Explorá La Bóveda y agregá los relojes o billeteras disponibles para armar tu pedido.
        </p>
        <button
          type="button"
          data-action="close-cart"
          class="mt-6 inline-flex items-center justify-center min-h-[44px] px-5 rounded border border-white/35 font-mono text-[11px] uppercase tracking-[0.14em] leading-none text-silverBright hover:bg-silverBright hover:text-obsidian transition-colors"
        >
          Explorar Catálogo
        </button>
      </div>
    `;
    if (totalDisplay) totalDisplay.textContent = '$0';
    if (btnEnviar) btnEnviar.classList.add('opacity-50', 'cursor-not-allowed');
    if (btnVaciar) btnVaciar.classList.add('hidden');
    return;
  }

  if (btnVaciar) btnVaciar.classList.remove('hidden');
  if (btnEnviar) {
    if (itemsActivos.length === 0) {
      btnEnviar.classList.add('opacity-50', 'cursor-not-allowed');
    } else {
      btnEnviar.classList.remove('opacity-50', 'cursor-not-allowed');
    }
  }

  let totalGeneral = 0;

  container.innerHTML = carrito.map((item) => {
    const prod = mapaProductosPorSku[item.sku];
    if (!prod) return '';

    const sinStock = prod.stock <= 0;
    const skuEsc = escapeHTML(prod.sku);
    const nombreEsc = escapeHTML(prod.nombre);
    const imgEsc = escapeHTML(prod.imagen);

    if (!sinStock) {
      totalGeneral += prod.precio * item.cantidad;
    }

    const alcanzaMaxStock = item.cantidad >= prod.stock;

    return `
      <div class="p-3.5 rounded-xl bg-obsidian border ${sinStock ? 'border-beige/30 opacity-75' : 'border-white/10'} flex gap-3.5 items-center">
        <div class="w-16 h-16 rounded-lg overflow-hidden bg-graphite border border-white/10 shrink-0">
          <img
            src="${imgEsc}"
            alt="${nombreEsc}"
            data-fallback-img="true"
            class="w-full h-full object-cover object-center ${sinStock ? 'grayscale' : ''}"
          />
          <div class="hidden w-full h-full flex items-center justify-center font-mono text-[9px] text-silver text-center p-1">
            ${skuEsc}
          </div>
        </div>

        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <span class="font-mono text-[9px] tracking-[0.18em] leading-none text-steel block">${skuEsc}</span>
              <h4 class="font-serif text-lg font-semibold text-offwhite leading-tight truncate mt-0.5">
                ${nombreEsc}
              </h4>
            </div>
            <button
              type="button"
              data-action="remove-cart-item"
              data-sku="${skuEsc}"
              aria-label="Eliminar ${nombreEsc}"
              class="w-8 h-8 rounded text-steel hover:text-silverBright hover:bg-white/5 inline-flex items-center justify-center shrink-0 transition-colors"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>

          ${sinStock ? `
            <div class="mt-2 flex items-center justify-between gap-2">
              <span class="inline-flex items-center px-2 py-0.5 rounded bg-graphite border border-beige/30 font-mono text-[9px] uppercase tracking-wider leading-none text-beige/75">
                No disponible (Agotado)
              </span>
              <button
                type="button"
                data-action="remove-cart-item"
                data-sku="${skuEsc}"
                class="font-mono text-[10px] text-steel underline hover:text-offwhite"
              >
                Quitar
              </button>
            </div>
          ` : `
            <div class="flex items-center justify-between gap-2 mt-2.5">
              <div>
                <span class="font-mono text-xs text-silverBright tabular-nums block">
                  ${formatearPesos(prod.precio)} c/u
                </span>
                <span class="font-mono text-[9px] text-beigeLight/85 block">
                  Disp: ${prod.stock} ${prod.stock === 1 ? 'unidad' : 'unidades'}
                </span>
              </div>

              <div class="inline-flex items-center rounded border border-white/15 bg-graphite">
                <button
                  type="button"
                  data-action="cart-qty"
                  data-sku="${skuEsc}"
                  data-delta="-1"
                  aria-label="Disminuir cantidad"
                  class="w-9 h-9 inline-flex items-center justify-center font-mono text-sm text-offwhite hover:text-silverBright transition-colors"
                >
                  −
                </button>
                <span class="w-7 text-center font-mono text-xs font-semibold text-offwhite tabular-nums leading-none">
                  ${item.cantidad}
                </span>
                <button
                  type="button"
                  data-action="cart-qty"
                  data-sku="${skuEsc}"
                  data-delta="1"
                  aria-label="Aumentar cantidad"
                  class="w-9 h-9 inline-flex items-center justify-center font-mono text-sm ${alcanzaMaxStock ? 'text-steel/35 cursor-not-allowed' : 'text-offwhite hover:text-silverBright'} transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          `}
        </div>
      </div>
    `;
  }).join('');

  if (totalDisplay) {
    totalDisplay.textContent = formatearPesos(totalGeneral);
  }
}

function abrirCarrito() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (!drawer || !backdrop) return;

  cerrarMenuMovil();
  elementoFocoAnterior = document.activeElement;
  backdrop.classList.remove('hidden');
  drawer.classList.remove('translate-x-full');
  document.body.style.overflow = 'hidden';

  const closeBtn = drawer.querySelector('[data-action="close-cart"]');
  if (closeBtn) closeBtn.focus();
}

function cerrarCarrito() {
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  if (!drawer || !backdrop || drawer.classList.contains('translate-x-full')) return;

  drawer.classList.add('translate-x-full');
  backdrop.classList.add('hidden');
  document.body.style.overflow = '';
  if (elementoFocoAnterior && typeof elementoFocoAnterior.focus === 'function') {
    elementoFocoAnterior.focus();
    elementoFocoAnterior = null;
  }
}

function enviarPedidoWhatsApp() {
  const itemsDisponibles = carrito.filter((item) => {
    const prod = mapaProductosPorSku[item.sku];
    return prod && prod.stock > 0;
  });

  if (itemsDisponibles.length === 0) {
    mostrarToast('Agregá al menos una pieza disponible antes de enviar el pedido.');
    return;
  }

  const nombreCliente = (document.getElementById('cart-cliente-nombre')?.value || '').trim();
  const modalidad = document.getElementById('cart-modalidad')?.value || 'Punto de encuentro / Retiro';

  const lineas = [];
  lineas.push(`Hola *${CONFIG_CONTACTO.nombreMarca}*! Quisiera realizar el siguiente pedido:`);
  lineas.push('');

  let totalPedido = 0;
  itemsDisponibles.forEach((item, idx) => {
    const prod = mapaProductosPorSku[item.sku];
    const cantValida = Math.min(item.cantidad, prod.stock);
    const subtotal = prod.precio * cantValida;
    totalPedido += subtotal;

    lineas.push(`${idx + 1}. *[${prod.sku}] ${prod.nombre}*`);
    lineas.push(`   Cantidad: ${cantValida} x ${formatearPesos(prod.precio)} = *${formatearPesos(subtotal)}*`);
  });

  lineas.push('');
  lineas.push(`*TOTAL ESTIMADO: ${formatearPesos(totalPedido)}*`);
  if (nombreCliente) {
    lineas.push(`Cliente: ${nombreCliente}`);
  }
  lineas.push(`Modalidad: ${modalidad}`);
  lineas.push('');
  lineas.push('Quedo atento para confirmar disponibilidad y coordinar. ¡Muchas gracias!');

  const textoCodificado = encodeURIComponent(lineas.join('\n'));
  const urlWhatsApp = `https://wa.me/${CONFIG_CONTACTO.whatsapp}?text=${textoCodificado}`;

  mostrarToast('Abriendo WhatsApp con tu pedido...');
  window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
}

/* =====================================================================
   MENÚ MÓVIL
   ===================================================================== */
function cerrarMenuMovil() {
  const menu = document.getElementById('mobile-menu');
  const openIcon = document.getElementById('icon-menu-open');
  const closeIcon = document.getElementById('icon-menu-close');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  if (menu) menu.classList.add('hidden');
  if (openIcon) openIcon.classList.remove('hidden');
  if (closeIcon) closeIcon.classList.add('hidden');
  if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
}

function alternarMenuMovil() {
  const menu = document.getElementById('mobile-menu');
  const openIcon = document.getElementById('icon-menu-open');
  const closeIcon = document.getElementById('icon-menu-close');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  if (!menu) return;

  if (menu.classList.contains('hidden')) {
    menu.classList.remove('hidden');
    if (openIcon) openIcon.classList.add('hidden');
    if (closeIcon) closeIcon.classList.remove('hidden');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'true');
  } else {
    cerrarMenuMovil();
  }
}

/* =====================================================================
   DELEGACIÓN DE EVENTOS E INICIALIZACIÓN
   ===================================================================== */
document.addEventListener(
  'error',
  (e) => {
    const target = e.target;
    if (target instanceof HTMLImageElement && target.dataset.fallbackImg === 'true') {
      aplicarFallbackImagen(target);
    }
  },
  true
);

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-action]');
  if (!trigger) return;

  const action = trigger.dataset.action;
  const sku = trigger.dataset.sku;

  switch (action) {
    case 'open-cart':
      abrirCarrito();
      break;
    case 'close-cart':
      cerrarCarrito();
      break;
    case 'toggle-mobile-menu':
      alternarMenuMovil();
      break;
    case 'close-mobile-menu':
      cerrarMenuMovil();
      break;
    case 'select-filter': {
      const filtro = trigger.dataset.filter;
      if (filtro) {
        cambiarFiltro(filtro);
      }
      if (trigger.dataset.closeMobile === 'true') {
        cerrarMenuMovil();
      }
      break;
    }
    case 'show-vault':
      seleccionarVistaCatalogo(false);
      if (trigger.dataset.closeMobile === 'true') cerrarMenuMovil();
      break;
    case 'reset-home':
      restablecerVistaInicialCatalogo();
      break;
    case 'show-catalog':
      seleccionarVistaCatalogo(true);
      if (trigger.dataset.closeMobile === 'true') cerrarMenuMovil();
      break;
    case 'sync-stock':
      sincronizarInventario(true);
      break;
    case 'clear-search':
      limpiarBusqueda();
      break;
    case 'reset-filters':
      resetearFiltrosYBusqueda();
      break;
    case 'open-modal':
      if (sku) abrirModalProducto(sku);
      break;
    case 'close-modal':
      cerrarModalProducto();
      break;
    case 'previous-modal-image':
      navegarGaleriaModal(-1);
      break;
    case 'next-modal-image':
      navegarGaleriaModal(1);
      break;
    case 'add-to-cart':
      if (sku) agregarAlCarrito(sku);
      break;
    case 'add-from-modal':
      if (sku) {
        agregarAlCarrito(sku);
        cerrarModalProducto();
      }
      break;
    case 'remove-cart-item':
      if (sku) eliminarDelCarrito(sku);
      break;
    case 'cart-qty': {
      const delta = parseInt(trigger.dataset.delta || '0', 10);
      if (sku && delta !== 0) cambiarCantidadCarrito(sku, delta);
      break;
    }
    case 'empty-cart':
      vaciarCarrito();
      break;
    case 'send-whatsapp-order':
      enviarPedidoWhatsApp();
      break;
    default:
      break;
  }
});

document.addEventListener('pointerover', (e) => {
  if (e.pointerType === 'touch' || !(e.target instanceof Element)) return;
  const media = e.target.closest('[data-hover-image]');
  if (!media || (e.relatedTarget instanceof Node && media.contains(e.relatedTarget))) return;

  const image = media.querySelector('img[data-product-card-image]');
  if (!image || media.dataset.hoverAvailable === 'false') return;

  if (media.dataset.hoverAvailable === 'true') {
    image.src = media.dataset.hoverImage;
    return;
  }
  if (media.dataset.hoverAvailable === 'loading') return;

  media.dataset.hoverAvailable = 'loading';
  media.dataset.hoverAvailable = 'loading';
  buscarImagenLocal(media.dataset.hoverImage.replace(/\.(?:jpg|jpeg|png|webp)$/i, ''), (ruta) => {
    media.dataset.hoverImage = ruta;
    media.dataset.hoverAvailable = 'true';
    if (media.matches(':hover')) image.src = ruta;
  }, () => {
    media.dataset.hoverAvailable = 'false';
  });
});

document.addEventListener('pointerout', (e) => {
  if (e.pointerType === 'touch' || !(e.target instanceof Element)) return;
  const media = e.target.closest('[data-hover-image]');
  if (!media || (e.relatedTarget instanceof Node && media.contains(e.relatedTarget))) return;
  if (media.dataset.hoverAvailable !== 'true') return;

  const image = media.querySelector('img[data-product-card-image]');
  if (image) image.src = media.dataset.primaryImage;
});

let ultimoAnchoViewport = window.innerWidth;

window.addEventListener(
  'scroll',
  () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(actualizarBarraProgresoScroll);
      scrollTicking = true;
    }
  },
  { passive: true }
);

window.addEventListener(
  'resize',
  () => {
    actualizarBarraProgresoScroll();
    const anchoActual = window.innerWidth;
    const cruzoBreakpointSm =
      (ultimoAnchoViewport < 640 && anchoActual >= 640) ||
      (ultimoAnchoViewport >= 640 && anchoActual < 640);
    if (anchoActual >= 1024) {
      cerrarMenuMovil();
    }
    ultimoAnchoViewport = anchoActual;
    if (cruzoBreakpointSm && !vistaCatalogoCompleto) {
      renderizarCatalogo();
    }
  },
  { passive: true }
);

/* =====================================================================
   EFECTO TILT 3D EN TARJETA PRINCIPAL DEL HERO (SOLO ESE PRODUCTO)
   ===================================================================== */
function inicializarTiltHero() {
  const card = document.getElementById('hero-tilt-card');
  const glare = document.getElementById('hero-tilt-glare');
  if (!card) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  let tiltFrame = null;
  let ultimoEvento = null;
  const maxTilt = 10;

  function aplicarTilt() {
    tiltFrame = null;
    if (!ultimoEvento) return;

    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = (ultimoEvento.clientX - rect.left) / rect.width;
    const relY = (ultimoEvento.clientY - rect.top) / rect.height;
    const clampedX = Math.max(0, Math.min(1, relX));
    const clampedY = Math.max(0, Math.min(1, relY));

    const rotateY = ((clampedX - 0.5) * 2 * maxTilt).toFixed(2);
    const rotateX = ((0.5 - clampedY) * 2 * maxTilt).toFixed(2);

    card.classList.add('is-tilting');
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    if (glare) {
      const pctX = (clampedX * 100).toFixed(1);
      const pctY = (clampedY * 100).toFixed(1);
      glare.style.background = `radial-gradient(circle at ${pctX}% ${pctY}%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 62%)`;
    }
  }

  function resetearTilt() {
    if (tiltFrame) {
      window.cancelAnimationFrame(tiltFrame);
      tiltFrame = null;
    }
    ultimoEvento = null;
    card.classList.remove('is-tilting');
    card.style.transform = '';
  }

  card.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    ultimoEvento = { clientX: e.clientX, clientY: e.clientY };
    if (!tiltFrame) {
      tiltFrame = window.requestAnimationFrame(aplicarTilt);
    }
  });

  card.addEventListener('pointerleave', resetearTilt);
  card.addEventListener('pointercancel', resetearTilt);
}

document.addEventListener('DOMContentLoaded', () => {
  // Asegurar fallback para imágenes estáticas que ya hayan fallado antes de cargar app.js
  document.querySelectorAll('img[data-fallback-img="true"]').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      aplicarFallbackImagen(img);
    }
  });

  inicializarTiltHero();
  aplicarDatosContacto();
  actualizarBarraProgresoScroll();
  cargarCarritoDesdeStorage();
  establecerInventario(CATALOGO_BASE);

  if (esUrlEndpointSegura(CONFIG_DB.ENDPOINT_URL)) {
    sincronizarInventario(false);
    if (CONFIG_DB.TIEMPO_CACHE_MS >= 15000) {
      setInterval(() => {
        sincronizarInventario(false);
      }, CONFIG_DB.TIEMPO_CACHE_MS);
    }
  }

  const inputBuscador = document.getElementById('input-buscador');
  const btnLimpiar = document.getElementById('btn-limpiar-busqueda');
  if (inputBuscador) {
    inputBuscador.addEventListener('input', (e) => {
      terminoBusqueda = e.target.value || '';
      if (btnLimpiar) {
        if (terminoBusqueda.trim().length > 0) {
          btnLimpiar.classList.remove('hidden');
          btnLimpiar.classList.add('inline-flex');
        } else {
          btnLimpiar.classList.add('hidden');
          btnLimpiar.classList.remove('inline-flex');
        }
      }
      renderizarCatalogo();
    });
  }

  const modal = document.getElementById('modal-producto');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModalProducto();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModalProducto();
      cerrarCarrito();
      cerrarMenuMovil();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const modal = document.getElementById('modal-producto');
      if (modal && !modal.classList.contains('hidden') && imagenesModal.length > 1) {
        e.preventDefault();
        navegarGaleriaModal(e.key === 'ArrowRight' ? 1 : -1);
      }
    }
  });

  const formContacto = document.getElementById('form-contacto');
  if (formContacto) {
    formContacto.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = document.getElementById('input-nombre').value.trim();
      const interes = document.getElementById('input-interes').value;
      const mensaje = document.getElementById('input-mensaje').value.trim();

      if (!nombre || !mensaje || nombre.length > 80 || mensaje.length > 1000) {
        mostrarToast('Completá tu nombre y consulta (máximo 80 y 1000 caracteres).');
        return;
      }

      const textoWhatsApp = encodeURIComponent(
        `Hola ${CONFIG_CONTACTO.nombreMarca}, soy ${nombre}.\nLínea de interés: ${interes}\nConsulta: ${mensaje}`
      );
      mostrarToast('Redirigiendo a WhatsApp...');
      window.open(`https://wa.me/${CONFIG_CONTACTO.whatsapp}?text=${textoWhatsApp}`, '_blank', 'noopener,noreferrer');
      formContacto.reset();
    });
  }
});
