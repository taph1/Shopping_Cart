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
    { nombre: 'Aranja', precio: 2.5, unidad: '€/kg' },
    { nombre: 'Kiwi', precio: 4.2, unidad: '€/kg' },
    { nombre: 'Llimones', precio: 1.2, unidad: '€/kg' },
    { nombre: 'Pinya', precio: 2.8, unidad: '€/kg' },
    { nombre: 'Sindria', precio: 1.2, unidad: '€/kg' },
    { nombre: 'Aguacate', precio: 2.5, unidad: '€/kg' },
    { nombre: 'Fresón', precio: 6.2, unidad: '€/kg' },
    { nombre: 'Mandarina', precio: 1.9, unidad: '€/kg' },
    { nombre: 'Manzana_Fuji', precio: 4.2, unidad: '€/kg' },
    { nombre: 'Plátanos', precio: 3.2, unidad: '€/kg' },
    { nombre: 'Pera', precio: 1.8, unidad: '€/kg' },
    { nombre: 'Manzana_Golden', precio: 3.5, unidad: '€/kg' }
];


// Inicializar el carrito y el total
let carrito = [];
let totalCompra = 0;

// Función para agregar un producto al carrito
function agregarProducto(nombre, cantidad) {
    const producto = productos.find(p => p.nombre === nombre);
    if (producto) {
        const costo = producto.precio * cantidad;
        carrito.push({ nombre, cantidad, precio: producto.precio, costo });
        totalCompra += costo;
        actualizarCarrito();
    }
}

// Función para quitar un producto del carrito
function quitarProducto(index) {
    const producto = carrito[index];
    totalCompra -= producto.costo;
    carrito.splice(index, 1);
    actualizarCarrito();
}

// Función para actualizar la visualización del carrito
function actualizarCarrito() {
    const carritoElement = document.getElementById('carrito');
    const preuFinalElement = document.getElementById('preuFinal');
    carritoElement.innerHTML = '';

    carrito.forEach((producto, index) => {
        const productoElement = document.createElement('div');
        productoElement.className = 'carrito-item';
        productoElement.innerHTML = `<span>${producto.nombre} ${producto.cantidad} kg x ${producto.precio.toFixed(2)}€/kg = ${(producto.costo).toFixed(2)} €</span>
        <button onclick="quitarProducto(${index})"><i class="fa-solid fa-trash" style="color: #e72113;"></i></button>`;
        carritoElement.appendChild(productoElement);
    });

    if (preuFinalElement) {
        preuFinalElement.textContent = `${totalCompra.toFixed(2)}€`;
    }
}

// Función para manejar el click en las imágenes
function manejarClick(event) {
    const nombreFruta = event.target.id;
    const cantidad = parseFloat(prompt(`¿Cuántos kilogramos de ${nombreFruta} quieres?`));
    if (!isNaN(cantidad) && cantidad > 0) {
        agregarProducto(nombreFruta, cantidad);
    } else {
        alert('Por favor, introduce una cantidad válida.');
    }
}

// Asociar el evento click a cada imagen de fruta
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('click', manejarClick);
});

// Agregar eventos a las imágenes de los productos
window.onload = () => {
    productos.forEach(producto => {
        document.getElementById(producto.nombre.replace(/ /g, '_')).onclick = () => agregarAlCarrito(producto.nombre, producto.precio);
    });
};