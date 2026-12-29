/*
Hay que programar un carrito de compra de fruta.

El cliente eligirá que fruta quiere haciendo click sobre la imagen.
Un mensaje emergente le preguntará qué cantidad quiere.

Esta información se mostrará a la derecha, bajo "Total carrito", 
en <p id="carrito"></p>, de esta forma:
 Kiwi 2 kg x 4,20€/kg = 8,40 €

El total se actualizará con cada compra
 Total Compra: 8,40€
 
Se dará la opción de añadir o no más productos que se mostrarán
a continuación de los anteriores, y se sumará todo en el total. 
Por ejemplo:  
 Kiwi 2 kg x 4, 20€/kg = 8, 40€
 Pomelo 1 kg x 2,50€/kg = 2,50€
 Total Compra: 10,90€

Se podrá quitar productos del carrito mediante el icono de papelera y se actualizará el carrito con el total de la compra.


Puedes modificar el código facilitado si ello te ayuda con el ejercicio,
pero deberás justificarlo.

Recuerda la importancia comentar con detalle el código.

 Lo importante es el cálculo, no los estilos css
 */


 // Referencia al DOM para crear el ticket de compra// Creamos un array con los productos, precio y cantidad para hacer el front. Eventos click en imágenes: Se asocia un evento click a cada imagen de fruta utilizando su id para identificar el producto seleccionado.
// Array de productos
const productos = [
    { id: 'Aranja', nombre: 'Pomelo', precio: 2.5, unidad: 'kg' },
    { id: 'Kiwi', nombre: 'Kiwi', precio: 4.2, unidad: 'kg' },
    { id: 'Llimones', nombre: 'Limón', precio: 1.2, unidad: 'kg' },
    { id: 'Pinya', nombre: 'Piña', precio: 2.8, unidad: 'ud' },
    { id: 'Sindria', nombre: 'Sandía', precio: 1.2, unidad: 'kg' },
    { id: 'Aguacate', nombre: 'Aguacate', precio: 2.5, unidad: 'ud' },
    { id: 'Fresón', nombre: 'Fresón', precio: 6.2, unidad: 'kg' },
    { id: 'Mandarina', nombre: 'Mandarina', precio: 1.9, unidad: 'kg' },
    { id: 'Manzana_Fuji', nombre: 'Manzana Fuji', precio: 4.2, unidad: 'kg' },
    { id: 'Plátanos', nombre: 'Plátanos', precio: 3.2, unidad: 'kg' },
    { id: 'Pera', nombre: 'Pera', precio: 1.8, unidad: 'kg' },
    { id: 'Manzana_Golden', nombre: 'Manzana Golden', precio: 3.5, unidad: 'kg' }
];

// Productos que el cliente ha elegido
let carrito = [];

// Muestra los números con coma decimal: 8.4 -> "8,40"
const euros = numero => numero.toFixed(2).replace('.', ',');

// Añade un producto. Si ya está en el carrito, suma la cantidad
function agregarProducto(producto, cantidad) {
    const linea = carrito.find(l => l.producto === producto);
    if (linea) {
        linea.cantidad += cantidad;
    } else {
        carrito.push({ producto, cantidad });
    }
    actualizarCarrito();
}

// Quita un producto del carrito
function quitarProducto(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

// Vuelve a dibujar el carrito y calcula el total desde cero
function actualizarCarrito() {
    const carritoElement = document.getElementById('carrito');
    carritoElement.innerHTML = '';
    let total = 0;

    carrito.forEach(({ producto, cantidad }, index) => {
        const { nombre, precio, unidad } = producto;
        const costo = precio * cantidad;
        total += costo;
        const cantidadTexto = String(+cantidad.toFixed(3)).replace('.', ',');

        const productoElement = document.createElement('div');
        productoElement.className = 'carrito-item';
        productoElement.innerHTML = `<span>${nombre} ${cantidadTexto} ${unidad} x ${euros(precio)}€/${unidad} = ${euros(costo)} €</span>
        <button onclick="quitarProducto(${index})" aria-label="Quitar ${nombre}"><i class="fa-solid fa-trash" style="color: #e72113;"></i></button>`;
        carritoElement.appendChild(productoElement);
    });

    document.getElementById('preuFinal').textContent = `${euros(total)}€`;
}

// Pregunta la cantidad al hacer click en una imagen
function pedirCantidad(producto) {
    const pregunta = producto.unidad === 'kg' ? '¿Cuántos kilogramos' : '¿Cuántas unidades';
    const respuesta = prompt(`${pregunta} de ${producto.nombre} quieres?`);
    if (respuesta === null) return; // El cliente ha cancelado

    // Number solo acepta números completos. Admite coma o punto decimal
    const cantidad = Number(respuesta.trim().replace(',', '.'));
    const valida = Number.isFinite(cantidad) && cantidad > 0
        && (producto.unidad === 'kg' || Number.isInteger(cantidad));

    if (valida) {
        agregarProducto(producto, cantidad);
    } else {
        alert('Por favor, introduce una cantidad válida.');
    }
}

// Asocia el evento click a la imagen de cada producto
productos.forEach(producto => {
    document.getElementById(producto.id).addEventListener('click', () => pedirCantidad(producto));
});
