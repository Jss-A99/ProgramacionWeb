const productos = [
    {
        id: 1,
        categoria: 'hombre',
        nombre: 'Polo Básico Negro',
        precio: 35,
        imagen: '/img/polo-negro.jpg',
        descripcion: 'Polo de algodón 100% premium, ideal para uso diario.',
        colores: ['Negro', 'Azul marino', 'Blanco'],
        tallas: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
        id: 2,
        categoria: 'hombre',
        nombre: 'Camisa Oxford Azul',
        precio: 89,
        imagen: '/img/camisa-oxford.jpg',
        descripcion: 'Camisa de corte moderno, perfecta para ocasiones formales.',
        colores: ['Azul cielo', 'Blanco', 'Negro'],
        tallas: ['S', 'M', 'L']
    },
    {
        id: 3,
        categoria: 'hombre',
        nombre: 'Jean Slim Azul',
        precio: 120,
        imagen: '/img/jeans-slim.jpg',
        descripcion: 'Jean con corte slim, tela elástica de alta calidad.',
        colores: ['Azul oscuro', 'Azul claro', 'Negro'],
        tallas: ['28', '30', '32', '34', '36']
    },
    // Puedes agregar más aquí
    { id: 4, categoria: 'mujer', 
        nombre: 'Vestido Floral', 
        precio: 89, imagen: '/img/vestido-floral.jpg', 
        descripcion: 'Vestido veraniego con estampado floral.', 
        colores: ['Rojo', 'Azul'], 
        tallas: ['S', 'M', 'L'] }
];

module.exports = productos;