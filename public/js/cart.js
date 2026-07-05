// Funciones básicas de almacenamiento
function obtenerCarrito() {
    const carrito = localStorage.getItem('miCarrito');
    return carrito ? JSON.parse(carrito) : [];
}

function guardarCarrito(carrito) {
    localStorage.setItem('miCarrito', JSON.stringify(carrito));
}

// Actualizar el contador del header (Sin parches)
function actualizarContadorGlobal() {
    try {
        const carrito = obtenerCarrito();
        // Sumamos las cantidades de cada producto (si no tiene propiedad cantidad, por defecto es 1)
        let totalItems = carrito.reduce((sum, item) => sum + (item.cantidad || 1), 0);
        const contador = document.getElementById('cart-count');
        if (contador) {
            contador.textContent = totalItems;
        }
    } catch (error) {
        console.error("Error al actualizar contador:", error);
    }
}

// Agregar producto (Agrupa por talla y color, y suma cantidades)
function agregarAlCarrito(nombre, precio, talla, color, cantidad) {
    let carrito = obtenerCarrito();
    let productoExistente = carrito.find(item => 
        item.nombre === nombre && 
        item.talla === talla && 
        item.color === color
    );

    if (productoExistente) {
        productoExistente.cantidad += cantidad;
    } else {
        carrito.push({ 
            id: Date.now(), 
            nombre, 
            precio, 
            talla, 
            color, 
            cantidad: cantidad
        });
    }
    guardarCarrito(carrito);
    actualizarContadorGlobal();
    return carrito;
}

// Eliminar producto
function eliminarDelCarrito(id) {
    let carrito = obtenerCarrito();
    carrito = carrito.filter(item => item.id !== id);
    guardarCarrito(carrito);
    actualizarContadorGlobal();
    
    // Si estamos en la página del carrito, la volvemos a pintar
    if (typeof renderizarCarrito === 'function') {
        renderizarCarrito();
    }
}