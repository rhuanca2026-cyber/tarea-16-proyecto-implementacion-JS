// ============================================
// CRUD de Joyas con LocalStorage
// ============================================

const STORAGE_KEY = 'joyas_crud';

// Elementos del DOM
const form = document.getElementById('jewel-form');
const formTitle = document.getElementById('form-title');
const inputId = document.getElementById('jewel-id');
const inputNombre = document.getElementById('nombre');
const inputTipo = document.getElementById('tipo');
const inputMaterial = document.getElementById('material');
const inputPrecio = document.getElementById('precio');
const inputStock = document.getElementById('stock');
const btnSubmit = document.getElementById('btn-submit');
const btnCancel = document.getElementById('btn-cancel');
const tableBody = document.getElementById('jewel-table');
const emptyMsg = document.getElementById('empty-msg');
const inputSearch = document.getElementById('search');

// ============================================
// 1. LEER (obtener todas las joyas)
// ============================================
function obtenerJoyas() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// ============================================
// 2. GUARDAR (persistir el arreglo completo)
// ============================================
function guardarJoyas(joyas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(joyas));
}

// ============================================
// 3. CREAR o ACTUALIZAR
// ============================================
function manejarSubmit(e) {
  e.preventDefault();

  const joya = {
    id: inputId.value || Date.now().toString(),
    nombre: inputNombre.value.trim(),
    tipo: inputTipo.value,
    material: inputMaterial.value.trim(),
    precio: parseFloat(inputPrecio.value),
    stock: parseInt(inputStock.value, 10),
  };

  const joyas = obtenerJoyas();
  const index = joyas.findIndex((j) => j.id === joya.id);

  if (index >= 0) {
    joyas[index] = joya;       // Actualizar
  } else {
    joyas.push(joya);          // Crear
  }

  guardarJoyas(joyas);
  limpiarFormulario();
  renderizarTabla();
}

// ============================================
// 4. EDITAR (cargar datos al formulario)
// ============================================
function editarJoya(id) {
  const joya = obtenerJoyas().find((j) => j.id === id);
  if (!joya) return;

  inputId.value = joya.id;
  inputNombre.value = joya.nombre;
  inputTipo.value = joya.tipo;
  inputMaterial.value = joya.material;
  inputPrecio.value = joya.precio;
  inputStock.value = joya.stock;

  formTitle.textContent = 'Editar Joya';
  btnSubmit.textContent = 'Actualizar';
  btnCancel.hidden = false;

  inputNombre.focus();
}

// ============================================
// 5. ELIMINAR
// ============================================
function eliminarJoya(id) {
  if (!confirm('¿Seguro que deseas eliminar esta joya?')) return;

  const joyas = obtenerJoyas().filter((j) => j.id !== id);
  guardarJoyas(joyas);
  renderizarTabla();
}

// ============================================
// 6. RENDERIZAR TABLA
// ============================================
function renderizarTabla(filtro = '') {
  const joyas = obtenerJoyas().filter((j) => {
    const texto = filtro.toLowerCase();
    return (
      j.nombre.toLowerCase().includes(texto) ||
      j.tipo.toLowerCase().includes(texto)
    );
  });

  tableBody.innerHTML = '';

  if (joyas.length === 0) {
    emptyMsg.classList.remove('hidden');
  } else {
    emptyMsg.classList.add('hidden');
  }

  joyas.forEach((joya) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${joya.nombre}</td>
      <td>${joya.tipo}</td>
      <td>${joya.material}</td>
      <td>$${joya.precio.toFixed(2)}</td>
      <td>${joya.stock}</td>
      <td>
        <button class="edit" data-action="edit" data-id="${joya.id}">Editar</button>
        <button class="delete" data-action="delete" data-id="${joya.id}">Eliminar</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

// ============================================
// 7. LIMPIAR FORMULARIO
// ============================================
function limpiarFormulario() {
  form.reset();
  inputId.value = '';
  formTitle.textContent = 'Agregar Joya';
  btnSubmit.textContent = 'Guardar';
  btnCancel.hidden = true;
}

// ============================================
// EVENTOS
// ============================================
form.addEventListener('submit', manejarSubmit);
btnCancel.addEventListener('click', limpiarFormulario);

// Delegación de eventos para botones Editar/Eliminar
tableBody.addEventListener('click', (e) => {
  const action = e.target.dataset.action;
  const id = e.target.dataset.id;
  if (!action) return;

  if (action === 'edit') editarJoya(id);
  if (action === 'delete') eliminarJoya(id);
});

// Búsqueda en tiempo real
inputSearch.addEventListener('input', (e) => {
  renderizarTabla(e.target.value);
});

// ============================================
// INICIALIZACIÓN
// ============================================
renderizarTabla();
// Clave que identifica los datos de la tienda en localStorage.
const CLAVE_ALMACENAMIENTO = "purezaMarinaJoyas";

// Obtener los elementos principales del HTML.
const formulario = document.getElementById("formulario-joya");
const campoId = document.getElementById("joya-id");
const campoNombre = document.getElementById("nombre");
const campoCategoria = document.getElementById("categoria");
const campoPrecio = document.getElementById("precio");
const campoStock = document.getElementById("stock");
const campoDescripcion = document.getElementById("descripcion");
const listaJoyas = document.getElementById("lista-joyas");
const listaVacia = document.getElementById("lista-vacia");
const totalJoyas = document.getElementById("total-joyas");
const mensaje = document.getElementById("mensaje");
const tituloFormulario = document.getElementById("titulo-formulario");
const botonGuardar = document.getElementById("boton-guardar");
const botonCancelar = document.getElementById("boton-cancelar");

// READ: recuperar las joyas guardadas.
// Si todavía no existen datos, comenzar con un arreglo vacío.
function obtenerJoyas() {
  try {
    const datos = localStorage.getItem(CLAVE_ALMACENAMIENTO);
    return datos ? JSON.parse(datos) : [];
  } catch (error) {
    console.error("No se pudieron leer las joyas:", error);
    return [];
  }
}

// Guardar el arreglo actualizado en localStorage.
function guardarJoyas(joyas) {
  localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(joyas));
}

// Mostrar mensajes al usuario.
function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = "mensaje " + tipo;
}

// READ: dibujar todas las joyas en la tabla.
function mostrarJoyas() {
  const joyas = obtenerJoyas();
  listaJoyas.replaceChildren();

  joyas.forEach(function (joya) {
    const fila = document.createElement("tr");

    // Crear celdas con texto seguro.
    const valores = [
      joya.nombre,
      joya.categoria,
      "Bs " + Number(joya.precio).toFixed(2),
      String(joya.stock),
      joya.descripcion || "Sin descripción"
    ];

    valores.forEach(function (valor) {
      const celda = document.createElement("td");
      celda.textContent = valor;
      fila.appendChild(celda);
    });

    // Crear botones de editar y eliminar.
    const celdaAcciones = document.createElement("td");
    const contenedorAcciones = document.createElement("div");
    contenedorAcciones.className = "acciones-tabla";

    const botonEditar = document.createElement("button");
    botonEditar.type = "button";
    botonEditar.className = "boton-tabla";
    botonEditar.textContent = "Editar";
    botonEditar.addEventListener("click", function () {
      prepararEdicion(joya.id);
    });

    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.className = "boton-tabla";
    botonEliminar.textContent = "Eliminar";
    botonEliminar.addEventListener("click", function () {
      eliminarJoya(joya.id);
    });

    contenedorAcciones.append(botonEditar, botonEliminar);
    celdaAcciones.appendChild(contenedorAcciones);
    fila.appendChild(celdaAcciones);
    listaJoyas.appendChild(fila);
  });

  listaVacia.hidden = joyas.length > 0;
  totalJoyas.textContent = joyas.length + (joyas.length === 1 ? " joya" : " joyas");
}

// CREATE y UPDATE: guardar una joya nueva o actualizar una existente.
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nombre = campoNombre.value.trim();
  const categoria = campoCategoria.value;
  const precio = Number(campoPrecio.value);
  const stock = Number(campoStock.value);
  const descripcion = campoDescripcion.value.trim();

  // Validaciones sencillas.
  if (!nombre || !categoria || campoPrecio.value === "" || campoStock.value === "") {
    mostrarMensaje("Completa todos los campos obligatorios.", "error");
    return;
  }

  if (!Number.isFinite(precio) || precio <= 0) {
    mostrarMensaje("El precio debe ser mayor que cero.", "error");
    campoPrecio.focus();
    return;
  }

  if (!Number.isInteger(stock) || stock < 0) {
    mostrarMensaje("El stock debe ser un número entero igual o mayor que cero.", "error");
    campoStock.focus();
    return;
  }

  const joyas = obtenerJoyas();

  if (campoId.value) {
    // UPDATE: buscar y modificar la joya seleccionada.
    const indice = joyas.findIndex(function (joya) {
      return joya.id === campoId.value;
    });

    if (indice === -1) {
      mostrarMensaje("No se encontró la joya que deseas modificar.", "error");
      return;
    }

    joyas[indice] = {
      ...joyas[indice],
      nombre,
      categoria,
      precio,
      stock,
      descripcion
    };

    mostrarMensaje("Joya actualizada correctamente.", "exito");
  } else {
    // CREATE: crear una joya con identificador único.
    const nuevaJoya = {
      id: generarId(),
      nombre,
      categoria,
      precio,
      stock,
      descripcion
    };

    joyas.push(nuevaJoya);
    mostrarMensaje("Joya registrada correctamente.", "exito");
  }

  guardarJoyas(joyas);
  mostrarJoyas();
  limpiarFormulario();
});

// Generar un identificador para cada joya.
function generarId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return Date.now().toString() + Math.random().toString(16).slice(2);
}

// Preparar el formulario con los datos de la joya seleccionada.
function prepararEdicion(id) {
  const joyas = obtenerJoyas();
  const joya = joyas.find(function (elemento) {
    return elemento.id === id;
  });

  if (!joya) {
    mostrarMensaje("No se encontró la joya.", "error");
    return;
  }

  campoId.value = joya.id;
  campoNombre.value = joya.nombre;
  campoCategoria.value = joya.categoria;
  campoPrecio.value = joya.precio;
  campoStock.value = joya.stock;
  campoDescripcion.value = joya.descripcion || "";

  tituloFormulario.textContent = "Editar joya";
  botonGuardar.textContent = "Actualizar joya";
  botonCancelar.hidden = false;
  mostrarMensaje("Modifica los datos y selecciona Actualizar joya.", "exito");

  campoNombre.focus();
}

// DELETE: eliminar una joya después de pedir confirmación.
function eliminarJoya(id) {
  const joyas = obtenerJoyas();
  const joya = joyas.find(function (elemento) {
    return elemento.id === id;
  });

  if (!joya) {
    mostrarMensaje("No se encontró la joya.", "error");
    return;
  }

  const confirmar = confirm('¿Deseas eliminar "' + joya.nombre + '"?');

  if (!confirmar) {
    return;
  }

  const nuevasJoyas = joyas.filter(function (elemento) {
    return elemento.id !== id;
  });

  guardarJoyas(nuevasJoyas);
  mostrarJoyas();
  limpiarFormulario();
  mostrarMensaje("Joya eliminada correctamente.", "exito");
}

// Limpiar los campos y volver al modo de registro.
function limpiarFormulario() {
  formulario.reset();
  campoId.value = "";
  tituloFormulario.textContent = "Registrar una joya";
  botonGuardar.textContent = "Guardar joya";
  botonCancelar.hidden = true;
}

// Cancelar una edición.
botonCancelar.addEventListener("click", function () {
  limpiarFormulario();
  mostrarMensaje("Edición cancelada.", "exito");
});

// Mostrar los datos guardados al abrir la página.
mostrarJoyas();
