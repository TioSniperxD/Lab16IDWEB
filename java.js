//3. Cambiar contenido dinámicamente: crear un botón que al presionarlo cambie el texto de un párrafo, de “Texto original” a “Texto cambiado”
document.getElementById("cambiarTexto").addEventListener("click", function () {
    document.getElementById("ejercicio3").innerText = "Texto cambiado";
});
//4. Anterior ejercicio, pero que al volver a hacer click vuelva al texto anterior (alternadamente) 
document.getElementById("cambiarTextoAlternando").addEventListener("click", function () {
    var parrafo = document.getElementById("ejercicio4");
    if (parrafo.innerText === "Texto original") {
        parrafo.innerText = "Texto cambiado";
    } else {
        parrafo.innerText = "Texto original";
    }
});
//5. Manipular clases CSS:  que un botón active/desactive una clase “oscuro” en body para simular modo oscuro 
const botonModoOscuro = document.getElementById("modoOscuro");
botonModoOscuro.addEventListener("click", function () {
    document.body.classList.toggle("oscuro");
});
//6. Contador interactivo: crear botones “+”, “−” y un span que muestre el valor actual (empezar en 0) 
//Evita que el contador baje de cero y mostrar mensaje 
let contador = 0;
const spanContador = document.getElementById("valor");
document.getElementById("btnMas").addEventListener("click", function () {
    contador++;
    spanContador.innerText = contador;
});
document.getElementById("btnMenos").addEventListener("click", function () {
    if (contador > 0) {
        contador--;
        spanContador.innerText = contador;
    } else {
        alert("El contador no puede bajar de cero");
    }
});
//7. Agregar y eliminar elementos de una lista: permitir al usuario ingresar texto en un <input> y añadirlo como <li> dentro de 
//una lista. Incluir un botón para borrar el último elemento 
const input = document.getElementById("inputTexto");
const lista = document.getElementById("lista");
const botonAgregar = document.getElementById("btnAgregar");
const botonEliminar = document.getElementById("btnEliminar");
botonAgregar.addEventListener("click", function () {
    const texto = input.value.trim();
    if (texto === "") {
        alert("Escribe algo antes de agregar");
        return;
    }
    const li = document.createElement("li");
    li.textContent = texto;
    lista.appendChild(li);
    input.value = "";
});
botonEliminar.addEventListener("click", function () {
    const ultimo = lista.lastElementChild;

    if (ultimo) {
        lista.removeChild(ultimo);
    } else {
        alert("La lista ya está vacía");
    }
});
//8. Validar formulario con DOM: validar que los campos “nombre” y “correo” no estén vacíos. Si hay error, mostrar mensajes 
//debajo del input usando createElement("span") con estilo rojo 
const formulario = document.getElementById("miFormulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");

formulario.addEventListener("submit", function (event) {
    let valido = true;
    errorNombre.innerText = "";
    errorCorreo.innerText = "";
    if (nombre.value.trim() === "") {
        const span = document.createElement("span");
        span.textContent = "El nombre es obligatorio";
        span.style.color = "red";
        errorNombre.appendChild(span);
        valido = false;
    }
    if (correo.value.trim() === "") {
        const span = document.createElement("span");
        span.textContent = "El correo es obligatorio";
        span.style.color = "red";
        errorCorreo.appendChild(span);
        valido = false;
    }
    if (!valido) {
        event.preventDefault();
    }
});
//9. Galería con miniaturas: crear una galería donde al hacer clic en una miniatura (img) se muestre la imagen grande en un 
//<div> principal 
const imgGrande = document.getElementById("imagenGrande");
const miniaturas = document.querySelectorAll(".thumb");

miniaturas.forEach(function (mini) {
    mini.addEventListener("click", function () {
        imagenGrande.src = mini.src;   // cambiar imagen principal
    });
});
/*10. Tabla dinámica desde JavaScript: generar una tabla HTML al presionar un botón, a partir de un arreglo de objetos 
const productos = [ 
{ nombre: "Laptop", precio: 3500 }, 
{ nombre: "Mouse", precio: 80 }, 
]; */
document.getElementById("generarTabla").addEventListener("click", function () {
    const productos = [
        { nombre: "Laptop", precio: 3500 },
        { nombre: "Mouse", precio: 80 },
    ];
    const tabla = document.createElement("table");
    const encabezado = document.createElement("tr");
    const thNombre = document.createElement("th");
    thNombre.innerText = "Nombre";
    const thPrecio = document.createElement("th");
    thPrecio.innerText = "Precio";
    encabezado.appendChild(thNombre);
    encabezado.appendChild(thPrecio);
    tabla.appendChild(encabezado);
    productos.forEach(function (producto) {
        const fila = document.createElement("tr");
        const tdNombre = document.createElement("td");
        tdNombre.innerText = producto.nombre;
        const tdPrecio = document.createElement("td");
        tdPrecio.innerText = producto.precio;
        fila.appendChild(tdNombre);
        fila.appendChild(tdPrecio);
        tabla.appendChild(fila);
    });
    document.body.appendChild(tabla);
});
/*11. Delegación de eventos: crear una lista <ul> que permita eliminar cualquier <li> al hacer clic sobre él, sin asignar eventos
individualmente. Usa event.target dentro del listener del <ul>
*/
const listaDelegada = document.getElementById("listaDelegada");
listaDelegada.addEventListener("click", function (event) {
    if (event.target && event.target.nodeName === "LI") {
        listaDelegada.removeChild(event.target);
    }
});
/*12. Animación con DOM y CSS: hacer que al presionar un botón, un cuadrado (<div>) se mueva horizontalmente usando
classList.add("mover") y una animación CSS. Agrega un botón “Reiniciar” que quite la clase*/
const cuadrado = document.getElementById("cuadrado");
const btnMover = document.getElementById("btnMover");
const btnReiniciar = document.getElementById("btnReiniciar");

btnMover.addEventListener("click", function () {
    cuadrado.classList.add("mover");
});

btnReiniciar.addEventListener("click", function () {
    cuadrado.classList.remove("mover");
});
/*13. Construir una pequeña interfaz CRUD (Crear, Leer, Actualizar y Eliminar) 
• Formulario para añadir usuarios (nombre, edad) 
• Tabla que muestra los usuarios agregados 
• Botones de editar y eliminar por fila 
• Usa querySelector, appendChild, dataset y event delegation */
const form = document.querySelector("#formUsuario");
const tabla = document.querySelector("#tablaUsuarios tbody");

let editando = null;

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.querySelector("#nombreCRUD").value.trim();
    const edad = document.querySelector("#edad").value.trim();

    if (nombre === "" || edad === "") {
        alert("Completa todos los campos");
        return;
    }

    if (editando) {
        // -MODO EDITAR 
        editando.cells[0].textContent = nombre;
        editando.cells[1].textContent = edad;
        editando = null;
        form.reset();
        return;
    }

    // MODO CREAR 
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${nombre}</td>
        <td>${edad}</td>
        <td>
            <button class="editar">Editar</button>
            <button class="eliminar">Eliminar</button>
        </td>
    `;

    tabla.appendChild(tr);
    form.reset();
});

tabla.addEventListener("click", function (e) {
    if (e.target.classList.contains("eliminar")) {

        // ELIMINAR FILA 
        const fila = e.target.parentElement.parentElement;
        fila.remove();
    }

    if (e.target.classList.contains("editar")) {

        //EDITAR FILA 
        editando = e.target.parentElement.parentElement;

        document.querySelector("#nombre").value = editando.cells[0].textContent;
        document.querySelector("#edad").value = editando.cells[1].textContent;
    }
});
/*14. Declara un objeto persona con nombre, edad y ciudad. Convierte el objeto a JSON con JSON.stringify() y muéstralo en 
consola */
const persona = {
    nombre: "Juan",
    edad: 30,
    ciudad: "Lima"
};
const personaJSON = JSON.stringify(persona);
console.log(personaJSON);
/*15. Declara una cadena JSON y conviértela en objeto con JSON.parse(). Muestra uno de sus valores en el DOM (por ejemplo, 
dentro de un <p>) */
const jsonString = '{"nombre":"Ana","edad":25,"ciudad":"Madrid"}';
const objetoPersona = JSON.parse(jsonString);
document.getElementById("personaJSON").innerText = "Nombre: " + objetoPersona.nombre;
/*16. Crea un arreglo de objetos productos (nombre, precio). Convierte a JSON y luego vuelve a objeto. Muestra los nombres en 
una lista <ul> generada dinámicamente */
const productosArray = [
    { nombre: "Laptop", precio: 3500 },
    { nombre: "Mouse", precio: 80 },
    { nombre: "Teclado", precio: 120 }
];
const productosJSON = JSON.stringify(productosArray);
console.log(productosJSON);
const productosObjeto = JSON.parse(productosJSON);
const listaProductos = document.createElement("ul");
productosObjeto.forEach(function (producto) {
    const li = document.createElement("li");
    li.textContent = producto.nombre;
    listaProductos.appendChild(li);
});
document.body.appendChild(listaProductos);
/*17. Guarda un objeto JSON con datos de usuario (nombre, correo, rol) en localStorage. Luego recupéralo y muéstralo en 
pantalla */
const usuario = {
    nombre: "Carlos",
    correo: "carlos@hotmail.com",
    rol: "admin"
};
localStorage.setItem("usuario", JSON.stringify(usuario));
const usuarioGuardado = JSON.parse(localStorage.getItem("usuario"));
document.getElementById("usuarioJSON").innerText = "Nombre: " + usuarioGuardado.nombre;
/*18. Define una variable con un JSON que simule una lista de libros. Parsea el JSON y genera una tabla con sus títulos y autores 
usando el DOM */
const librosJSON = `[
    {"titulo":"Cien Años de Soledad","autor":"Gabriel Garcia Marquez"},
    {"titulo":"Don Quijote de la Mancha","autor":"Miguel de Cervantes"},
    {"titulo":"La Sombra del Viento","autor":"Carlos Ruiz Zafon"}
]`;

const librosArray = JSON.parse(librosJSON);
const tablaLibros = document.createElement("table");
const encabezado = document.createElement("tr");
encabezado.innerHTML = "<th>Título</th><th>Autor</th>";
tablaLibros.appendChild(encabezado);

librosArray.forEach(function (libro) {
    const fila = document.createElement("tr");
    fila.innerHTML = `<td>${libro.titulo}</td><td>${libro.autor}</td>`;
    tablaLibros.appendChild(fila);
});

document.body.appendChild(tablaLibros);
/*19. Convierte un objeto JSON en objeto JS, modifica un valor (por ejemplo: edad o precio), y vuelve a convertirlo a JSON 
actualizado */
const productoJSON = '{"nombre":"Tablet","precio":500}';
const productoObj = JSON.parse(productoJSON);
productoObj.precio = 450;
const productoActualizadoJSON = JSON.stringify(productoObj);
console.log(productoActualizadoJSON);
/*20. Cuando el usuario escriba su nombre en un <input> y haga clic en un botón, guarda los datos en un objeto, conviértelo a 
JSON y muéstralo en consola */
const inputNombre = document.getElementById("nombreUsuario");
const botonGuardar = document.getElementById("guardarBtn");

botonGuardar.addEventListener("click", function() {
    const nombre = inputNombre.value.trim();

    if (nombre === "") {
        alert("Escribe tu nombre");
        return;
    }

    const usuario = {
        nombre: nombre
    };

    const json = JSON.stringify(usuario);
    console.log(json);
});
/*21. Define un JSON con una lista de tareas (título, completada). Crea dinámicamente una lista en el DOM que muestre el estado 
de cada tarea (por ejemplo, con color verde si está completada)*/
const tareasJSON = `
[
    { "titulo": "Estudiar DOM", "completada": true },
    { "titulo": "Hacer ejercicios", "completada": false },
    { "titulo": "Leer apuntes", "completada": true }
]
`;

const tareas = JSON.parse(tareasJSON);

const lista21 = document.getElementById("listaTareas");

tareas.forEach(tarea => {
    const li = document.createElement("li");
    li.textContent = tarea.titulo;

    if (tarea.completada) {
        li.style.color = "green";
    } else {
        li.style.color = "red";
    }

    lista21.appendChild(li);
});
/*22. Simulador de perfil 
• Crea un formulario con nombre, edad y país 
• Al enviar, guarda los datos como JSON en localStorage 
• Si el usuario recarga la página, muestra el perfil guardado en pantalla
*/
const formPerfil = document.getElementById("formPerfil");
const divPerfil = document.getElementById("perfilMostrado");

mostrarPerfilGuardado();

formPerfil.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre22").value.trim();
    const edad = document.getElementById("edad22").value.trim();
    const pais = document.getElementById("pais").value.trim();

    if (nombre === "" || edad === "" || pais === "") {
        alert("Completa todos los campos");
        return;
    }

    const perfil = { nombre, edad, pais };

    localStorage.setItem("perfilUsuario", JSON.stringify(perfil));

    mostrarPerfilGuardado();
    formPerfil.reset();
});

function mostrarPerfilGuardado() {
    const datos = localStorage.getItem("perfilUsuario");

    if (datos) {
        const perfil = JSON.parse(datos);
        divPerfil.innerHTML = `
            <p><strong>Nombre:</strong> ${perfil.nombre}</p>
            <p><strong>Edad:</strong> ${perfil.edad}</p>
            <p><strong>País:</strong> ${perfil.pais}</p>
        `;
    }
}