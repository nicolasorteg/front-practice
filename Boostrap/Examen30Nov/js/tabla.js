
// datos de los productos (el precio esta en la misma posicion que su producto)
const productos = [
    "Cambio de aceite", "Filtro de aire", "Pastillas de freno", "Cadena y piñones",
    "Neumático delantero", "Neumático trasero", "Batería", "Mano de obra (hora)"
];
const precios = [45, 19, 22.50, 89, 68, 74, 62.50, 38];

// datos de la tienda para el ticket
const nombreTienda = "Panadería El Sésamo S.A.";
const direccionTienda = "C/ del Trigo, 24";
const ciudadTienda = "28916 Madrid";
const telefonoTienda = "91 694 55 66";

// aqui guardamos las lineas del pedido
const pedido = [];

const selectProducto = document.getElementById("producto");
const selectPrecio = document.getElementById("precio");
const inputCantidad = document.getElementById("cantidad");
const totalLinea = document.getElementById("totalLinea");
const btnAnadir = document.getElementById("btnAnadir");
const btnBorrar = document.getElementById("btnBorrar");
const tbodyLineas = document.getElementById("lineas");
const baseBruta = document.getElementById("baseBruta");
const totalPedido = document.getElementById("totalPedido");

// funcion generica: vacia un select y lo rellena con una lista de texto
function rellenarSelect(select, lista, textoInicial) {
    select.innerHTML = ""; // borra opciones anteriores

    // primera opcion
    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = textoInicial;
    select.appendChild(opcionInicial);

    for (let i = 0; i < lista.length; i++) {
        const opcion = document.createElement("option");
        opcion.value = lista[i];
        opcion.textContent = lista[i];
        select.appendChild(opcion);
    }
}

// al cargar la pagina rellenamos productos y precios
function cargarSelects() {
    const textosPrecios = [];
    for (let i = 0; i < precios.length; i++) {
        textosPrecios.push(precios[i].toFixed(2) + " €");
    }
    rellenarSelect(selectProducto, productos, "- Selecciona producto -");
    rellenarSelect(selectPrecio, textosPrecios, "-");
}

// devuelve el precio del producto elegido (0 si no hay ninguno)
function obtenerPrecio() {
    const posicion = selectProducto.selectedIndex; // 0 es la opcion inicial
    if (posicion === 0) {
        return 0;
    }
    return precios[posicion - 1];
}

// calcula el total de la linea y activa o desactiva el boton
function actualizarLinea() {
    const cantidad = parseInt(inputCantidad.value);
    const precio = obtenerPrecio();

    if (precio !== 0 && cantidad >= 1) {
        totalLinea.textContent = "Total: " + (precio * cantidad).toFixed(2) + " €";
        btnAnadir.disabled = false;
    } else {
        totalLinea.textContent = "Total: 0.00 €";
        btnAnadir.disabled = true;
    }
}

// al cambiar el producto mostramos su precio en el otro select
function alCambiarProducto() {
    selectPrecio.selectedIndex = selectProducto.selectedIndex;
    actualizarLinea();
}

// añade la linea al pedido (si ya existe suma la cantidad)
function anadirLinea() {
    const nombre = selectProducto.value;
    const precio = obtenerPrecio();
    const cantidad = parseInt(inputCantidad.value);
    let encontrado = false;

    for (let i = 0; i < pedido.length; i++) {
        if (pedido[i].nombre === nombre) {
            pedido[i].cantidad = pedido[i].cantidad + cantidad;
            encontrado = true;
        }
    }

    if (!encontrado) {
        pedido.push({ nombre: nombre, precio: precio, cantidad: cantidad });
    }

    // reiniciamos el formulario
    selectProducto.selectedIndex = 0;
    selectPrecio.selectedIndex = 0;
    inputCantidad.value = 1;
    actualizarLinea();

    pintarTabla();
}

// dibuja la tabla con las lineas del pedido y el total
function pintarTabla() {
    tbodyLineas.innerHTML = "";
    let total = 0;
    let totalidadConIva = 0;

    for (let i = 0; i < pedido.length; i++) {
        const subtotal = pedido[i].precio * pedido[i].cantidad;
        total = total + subtotal;

        if (descuento > 0) {
            total = (total * descuento / 100) - total;
            let totalidad = total * descuento / 100;
            totalidadConIva = totalidad * 21 / 100;
        } else {
            totalidadConIva = (total * 21 / 100) + total;  
        }
        

        const fila = document.createElement("tr");

        const celdaProducto = document.createElement("td");
        celdaProducto.textContent = pedido[i].nombre;
        fila.appendChild(celdaProducto);

        const celdaPrecio = document.createElement("td");
        celdaPrecio.textContent = pedido[i].precio.toFixed(2) + " €";
        fila.appendChild(celdaPrecio);

        const celdaCantidad = document.createElement("td");
        celdaCantidad.textContent = pedido[i].cantidad;
        fila.appendChild(celdaCantidad);

        const celdaSubtotal = document.createElement("td");
        celdaSubtotal.textContent = subtotal.toFixed(2) + " €";
        fila.appendChild(celdaSubtotal);

        const celdaBorrar = document.createElement("td");
        const check = document.createElement("input");
        check.type = "checkbox";
        check.value = i; // guardamos la posicion de la linea
        celdaBorrar.appendChild(check);
        fila.appendChild(celdaBorrar);

        tbodyLineas.appendChild(fila);
    }

    baseBruta.textContent = "Base bruta: " + total.toFixed(2) + " €";
    totalPedido.textContent = "Total Pedido: " + totalidadConIva.toFixed(2) + " €"

}

// borra las lineas marcadas, pidiendo confirmacion
function borrarSeleccionadas() {
    const checks = tbodyLineas.getElementsByTagName("input");
    const aBorrar = [];

    for (let i = 0; i < checks.length; i++) {
        if (checks[i].checked) {
            aBorrar.push(parseInt(checks[i].value));
        }
    }

    if (aBorrar.length === 0) {
        alert("No has seleccionado ninguna línea");
        return;
    }

    if (confirm("¿Seguro que quieres borrar " + aBorrar.length + " línea(s)?")) {
        // recorremos de atras hacia delante para no descolocar las posiciones
        for (let i = pedido.length - 1; i >= 0; i--) {
            if (aBorrar.indexOf(i) !== -1) {
                pedido.splice(i, 1);
            }
        }
        pintarTabla();
    }
}

selectProducto.addEventListener("change", alCambiarProducto);
inputCantidad.addEventListener("input", actualizarLinea);
btnAnadir.addEventListener("click", anadirLinea);
btnBorrar.addEventListener("click", borrarSeleccionadas);

cargarSelects();

let descuentos = ["MOTO5", "CLUB10", "VERANO15", "TALLER20"];
let descuentosNum = ["5", "10", "15", "20"];
const descuentoActual = document.getElementById("descuento");
const iva = document.getElementById("iva");
const descuento = 0;

descuentoActual.addEventListener("change", function () {

    for (let i = 0; i < descuentos.length; i++) {
        if (descuentoActual.value === descuentos[i]) {
            descuento = descuentosNum[i];

        }
    }
});