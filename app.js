// app.js

// Detectar página actual
const paginaActual = location.pathname.split('/').pop();

// ======== LOCAL STORAGE GENERAL ========
function obtenerCultivos() {
  return JSON.parse(localStorage.getItem('cultivos')) || [];
}

function guardarCultivos(cultivos) {
  localStorage.setItem('cultivos', JSON.stringify(cultivos));
}

function obtenerStock() {
  return JSON.parse(localStorage.getItem('stock')) || [];
}

function guardarStockData(stock) {
  localStorage.setItem('stock', JSON.stringify(stock));
}

// ========================================
//  INICIALIZACIÓN SEGÚN PÁGINA
// ========================================
if (paginaActual === 'cultivo.html') inicializarCultivos();
if (paginaActual === 'stock.html') inicializarStock();


// ========================================
//  MÉTODOS PARA página: cultivo.html
// ========================================
function inicializarCultivos() {
  mostrarCultivos();
}

function guardarCultivo() {
  const nombre = document.getElementById('nombre').value.trim();
  const fecha_siembra = document.getElementById('fecha_siembra').value;
  const superficie = document.getElementById('superficie').value;
  const fecha_cosecha = document.getElementById('fecha_cosecha').value;

  if (!nombre || !fecha_siembra || !superficie) {
    alert('Por favor completá los campos obligatorios.');
    return;
  }

  const cultivos = obtenerCultivos();

  cultivos.push({
    nombre,
    fecha_siembra,
    superficie,
    fecha_cosecha: fecha_cosecha || ''
  });

  guardarCultivos(cultivos);
  mostrarCultivos();
  limpiarFormularioCultivo();
}

function limpiarFormularioCultivo() {
  document.getElementById('nombre').value = '';
  document.getElementById('fecha_siembra').value = '';
  document.getElementById('superficie').value = '';
  document.getElementById('fecha_cosecha').value = '';
}

function mostrarCultivos() {
  const lista = document.getElementById('listaCultivos');
  const cultivos = obtenerCultivos();

  if (!lista) return; // Evitar error si no está en esta página

  lista.innerHTML = cultivos
    .map(
      (c, i) => `
      <li>
        <strong>${c.nombre}</strong> — ${c.fecha_siembra} — ${c.superficie} m²
        <span>
          <button onclick="detalleCultivo(${i})">📋 Detalle</button>
          <button onclick="infoCultivo(${i})">ℹ️ Info</button>
        </span>
      </li>`
    )
    .join('');
}

function detalleCultivo(i) {
  const cultivos = obtenerCultivos();
  const c = cultivos[i];
  alert(`DETALLE DEL CULTIVO:\n\nNombre: ${c.nombre}\nFecha de siembra: ${c.fecha_siembra}\nSuperficie: ${c.superficie} m²\nFecha de cosecha: ${c.fecha_cosecha || 'No registrada'}`);
}

function infoCultivo(i) {
  location.href = `info.html?cultivo=${i}`;
}


// ========================================
//  MÉTODOS PARA página: stock.html
// ========================================
function inicializarStock() {
  cargarSelectCultivos();
  mostrarStock();
}

function cargarSelectCultivos() {
  const select = document.getElementById('cultivoSelect');
  const cultivos = obtenerCultivos();

  if (!select) return;

  select.innerHTML = cultivos
    .map((c, i) => `<option value="${i}">${c.nombre}</option>`) 
    .join('');
}

function guardarStock() {
  const select = document.getElementById('cultivoSelect');
  const cantidad = document.getElementById('cantidad').value;
  if (!cantidad) {
    alert('Ingrese cantidad');
    return;
  }

  const stock = obtenerStock();
  const cultivoIndex = select.value;

  stock.push({ cultivoIndex, cantidad });

  guardarStockData(stock);
  mostrarStock();
}

function mostrarStock() {
  const lista = document.getElementById('listaStock');
  const stock = obtenerStock();
  const cultivos = obtenerCultivos();

  if (!lista) return;

  lista.innerHTML = stock
    .map(s => `
      <li>
        <strong>${cultivos[s.cultivoIndex].nombre}:</strong> ${s.cantidad}
      </li>`)
    .join('');
}
