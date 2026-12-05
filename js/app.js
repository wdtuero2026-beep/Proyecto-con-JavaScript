// 1. Obtener el boton del HTML
const botonTema = document.getElementById("botonTema");
// 2. Obtener el tema guardado en el navegador
let temaGuardado = localStorage.getItem("tema");
// 3. Funcion para aplicar el tema
function aplicarTema(tema) {
    if (tema === "oscuro") {
        document.body.classList.add("tema-oscuro");
        botonTema.textContent = "☀️ Modo claro";
    } else {
        document.body.classList.remove("tema-oscuro");
        botonTema.textContent = "🌙 Modo oscuro";
    }
}
// 4. Aplicar el tema al cargar la pagina
aplicarTema(temaGuardado);
// 5. Detectar cuando el usuario presiona el boton
botonTema.addEventListener("click", function() {
    // Verificar si el tema oscuro esta activado
    if (document.body.classList.contains("tema-oscuro")) {
        // Cambiar al tema claro
        aplicarTema("claro");
        // Guardar la preferencia
        localStorage.setItem("tema", "claro");
    } else {
        // Cambiar al tema oscuro
        aplicarTema("oscuro");
        // Guardar la preferencia
        localStorage.setItem("tema", "oscuro");
    }
});
/**
 * Explicación del código JavaScript
Vamos a entender qué hace cada parte:

1. Obtener el botón
const botonTema = document.getElementById("botonTema");


Busca en el HTML el botón que tiene el identificador botonTema y lo guarda en una variable.

2. Recuperar el tema guardado
let temaGuardado = localStorage.getItem("tema");


Busca si anteriormente el usuario había seleccionado el tema oscuro o claro.

3. Crear una función
function aplicarTema(tema) {


Creamos una función llamada aplicarTema que recibe un parámetro llamado tema.

Esta función permite activar cualquiera de los dos modos.

4. Agregar o quitar una clase CSS
document.body.classList.add("tema-oscuro");


Agrega la clase tema-oscuro al elemento body.

En cambio:
document.body.classList.remove("tema-oscuro");


Elimina esa clase y recupera el diseño claro.

5. Detectar el clic
botonTema.addEventListener("click", function() {


Permite detectar cuando el usuario presiona el botón para cambiar el tema.

6. Guardar la selección
localStorage.setItem("tema", "oscuro");


Guarda la preferencia del usuario en el navegador para mantenerla aunque actualice la página.
 */