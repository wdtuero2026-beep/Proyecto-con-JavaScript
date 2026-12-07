
// ===================================
// 1. CAMBIAR TEMA CLARO Y OSCURO
// ===================================

// Obtener el boton del HTML
const botonTema = document.getElementById("botonTema");

// Obtener el tema guardado
let temaGuardado = localStorage.getItem("tema");

// Funcion para aplicar el tema
function aplicarTema(tema) {

    if (tema === "oscuro") {

        document.body.classList.add("tema-oscuro");

        if (botonTema) {
            botonTema.textContent = "☀️ Modo claro";
        }

    } else {

        document.body.classList.remove("tema-oscuro");

        if (botonTema) {
            botonTema.textContent = "🌙 Modo oscuro";
        }
    }
}

// Aplicar tema al cargar la pagina
aplicarTema(temaGuardado);

// Detectar cuando presionamos el boton
if (botonTema) {

    botonTema.addEventListener("click", function() {

        if (document.body.classList.contains("tema-oscuro")) {

            aplicarTema("claro");
            localStorage.setItem("tema", "claro");

        } else {

            aplicarTema("oscuro");
            localStorage.setItem("tema", "oscuro");

        }

    });

}


// ===================================
// 2. CRUD DE CONTACTOS
// ===================================

// Obtener el formulario
const formulario = document.getElementById("formulario");
// Obtener la tabla
const tablaConsultas = document.getElementById("tablaConsultas");
// Obtener los campos del formulario
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const telefono = document.getElementById("telefono");
const producto = document.getElementById("producto");
const mensaje = document.getElementById("mensaje");
// Obtener el boton guardar
const botonGuardar = document.getElementById("botonGuardar");
// Lista para almacenar los contactos
let contactos = JSON.parse(localStorage.getItem("contactos")) || [];
// Variable para identificar el contacto que vamos a editar
let posicionEditar = -1;
// ===================================
// 3. MOSTRAR CONTACTOS (READ)
// ===================================
function mostrarContactos() {
    // Limpiar la tabla
    tablaConsultas.innerHTML = "";
    // Recorrer la lista de contactos
    for (let i = 0; i < contactos.length; i++) {
        let fila = document.createElement("tr");
        // Crear las celdas
        let celdaNombre = document.createElement("td");
        let celdaCorreo = document.createElement("td");
        let celdaTelefono = document.createElement("td");
        let celdaProducto = document.createElement("td");
        let celdaMensaje = document.createElement("td");
        let celdaAcciones = document.createElement("td");
        // Mostrar los datos
        celdaNombre.textContent = contactos[i].nombre;
        celdaCorreo.textContent = contactos[i].correo;
        celdaTelefono.textContent = contactos[i].telefono;
        celdaProducto.textContent = contactos[i].producto;
        celdaMensaje.textContent = contactos[i].mensaje;
        // Crear boton editar
        let botonEditar = document.createElement("button");
        botonEditar.textContent = "Editar";
        botonEditar.className = "boton-editar";
        botonEditar.addEventListener("click", function() {
            editarContacto(i);
        });
        // Crear boton eliminar
        let botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.className = "boton-eliminar";
        botonEliminar.addEventListener("click", function() {
            eliminarContacto(i);
        });

        // Agregar botones a la celda
        celdaAcciones.appendChild(botonEditar);
        celdaAcciones.appendChild(botonEliminar);

        // Agregar celdas a la fila
        fila.appendChild(celdaNombre);
        fila.appendChild(celdaCorreo);
        fila.appendChild(celdaTelefono);
        fila.appendChild(celdaProducto);
        fila.appendChild(celdaMensaje);
        fila.appendChild(celdaAcciones);

        // Agregar fila a la tabla
        tablaConsultas.appendChild(fila);

    }

}


// ===================================
// 4. GUARDAR CONTACTOS (CREATE)
// ===================================

function guardarContacto() {

    // Obtener los datos del formulario
    let nuevoContacto = {

        nombre: nombre.value,
        correo: correo.value,
        telefono: telefono.value,
        producto: producto.options[producto.selectedIndex].text,
        mensaje: mensaje.value

    };

    if (posicionEditar === -1) {

        // Agregar un nuevo contacto
        contactos.push(nuevoContacto);

        alert("Consulta registrada correctamente");

    } else {

        // Actualizar un contacto existente
        contactos[posicionEditar] = nuevoContacto;

        alert("Consulta actualizada correctamente");

        posicionEditar = -1;

        botonGuardar.textContent = "Registrar consulta";

    }

    // Guardar los contactos en el navegador
    localStorage.setItem("contactos", JSON.stringify(contactos));

    // Mostrar los contactos
    mostrarContactos();

    // Limpiar el formulario
    formulario.reset();

}


// ===================================
// 5. EDITAR CONTACTOS (UPDATE)
// ===================================

function editarContacto(posicion) {
    // Obtener los datos del contacto seleccionado
    nombre.value = contactos[posicion].nombre;
    correo.value = contactos[posicion].correo;
    telefono.value = contactos[posicion].telefono;
    mensaje.value = contactos[posicion].mensaje;
    // Seleccionar el producto correspondiente
    for (let i = 0; i < producto.options.length; i++) {
        if (producto.options[i].text === contactos[posicion].producto) {
            producto.selectedIndex = i;
        }
    }
    // Guardar la posicion del contacto
    posicionEditar = posicion;
    // Cambiar el texto del boton
    botonGuardar.textContent = "Actualizar consulta";
}


// ===================================
// 6. ELIMINAR CONTACTOS (DELETE)
// ===================================

function eliminarContacto(posicion) {
    let confirmar = confirm("¿Deseas eliminar esta consulta?");
    if (confirmar) {
        // Eliminar el contacto seleccionado
        contactos.splice(posicion, 1);
        // Guardar los cambios
        localStorage.setItem("contactos", JSON.stringify(contactos));
        // Actualizar la tabla
        mostrarContactos();
        alert("Consulta eliminada correctamente");
        // Cancelar una edicion si el registro fue eliminado
        posicionEditar = -1;
        botonGuardar.textContent = "Registrar consulta";
        formulario.reset();
    }

}


// ===================================
// 7. DETECTAR EL ENVIO DEL FORMULARIO
// ===================================

if (formulario) {

    formulario.addEventListener("submit", function(evento) {

        // Evitar que la pagina se recargue
        evento.preventDefault();

        // Registrar o actualizar contacto
        guardarContacto();

    });

    // Mostrar los contactos guardados al abrir la pagina
    mostrarContactos();

}
