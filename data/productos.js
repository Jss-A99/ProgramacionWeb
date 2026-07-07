const productos = [
    // Los cuatro primeros registros conforman la sección "Últimas Tendencias"
    {
        id: 1,
        categoria: 'hombre',
        subcategoria: 'polo',
        nombre: 'Polo Básico',
        precio: 35,
        imagen: '/img/ropa-hombre/polo-negro.jpg',
        imagenesPorColor: {
            'Negro': '/img/ropa-hombre/polo-negro.jpg',
            'Azul acero': '/img/ropa-hombre/polo-azul.jpg',
            'Marrón':'/img/ropa-hombre/polo-marron.jpg',
            'Blanco': '/img/ropa-hombre/polo-blanco.jpg'
        },
        descripcion: 'Polo de algodón 100% premium, ideal para uso diario.',
        colores: ['Negro', 'Azul acero', 'Marrón', 'Blanco'],
        tallas: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
        id: 2,
        categoria: 'hombre',
        subcategoria: 'camisa',
        nombre: 'Camisa Oxford',
        precio: 89,
        imagen: '/img/ropa-hombre/camisa-oxford.jpg',
        imagenesPorColor: {
            'Azul oscuro': '/img/ropa-hombre/polo-azul.jpg',
            'Celeste': '/img/ropa-hombre/oxford-celeste.jpg',
            'Blanco': '/img/ropa-hombre/oxford-blanco.jpg',
            'Verde caqui oscuro':'/img/ropa-hombre/oxford-verde.jpg'
        },
        descripcion: 'Camisa de corte moderno, perfecta para ocasiones formales.',
        colores: ['Azul oscuro', 'Celeste', 'Blanco', 'Verde caqui oscuro'],
        tallas: ['S', 'M', 'L', 'XL']
    },
    { 
        id: 3,
        categoria: 'mujer',
        subcategoria: 'camisa-blusa', 
        nombre: 'Blusa Escote en V', 
        precio: 75,
        imagen: '/img/ropa-mujer/blusa-escote.jpg',
        imagenesPorColor: {
            'Rosado': '/img/ropa-mujer/blusa-escote.jpg',
            'Azul oscuro': '/img/ropa-mujer/escote-azul.jpg',
            'Crema': '/img/ropa-mujer/escote-crema.jpg'
        },
        descripcion: 'Blusa con escote en V, diseño de manga larga con botones frontales.', 
        colores: ['Rosado', 'Azul oscuro', 'Crema'], 
        tallas: ['S', 'M', 'L', 'XL'] 
    },
    
    { 
        id: 4,
        categoria: 'mujer',
        subcategoria: 'vestido', 
        nombre: 'Vestido Floral', 
        precio: 89,
        imagen: '/img/ropa-mujer/vestido-floral.jpg',
        imagenesPorColor: {
            'Crema': '/img/ropa-mujer/vestido-floral.jpg',
        },
        descripcion: 'Vestido veraniego con estampado floral.', 
        colores: ['Crema'], 
        tallas: ['XS', 'S', 'M', 'L', 'XL'] 
    },

    // Ropa para Hombre
    {
        id: 5,
        categoria: 'hombre',
        subcategoria: 'jean',
        nombre: 'Jean Slim Fit',
        precio: 120,
        imagen: '/img/ropa-hombre/jeans-slim.jpg',
        imagenesPorColor: {
            'Azul claro': '/img/ropa-hombre/jeans-slim.jpg',
            'Negro': '/img/ropa-hombre/jeans-slim-negro.jpg'
        },
        descripcion: 'Jean con corte slim, tela elástica de alta calidad.',
        colores: ['Azul claro', 'Negro'],
        tallas: ['28', '30', '32', '34', '36']
    },
    {
        id: 6,
        categoria: 'hombre',
        subcategoria: 'polo',
        nombre: 'Polo Camisero',
        precio: 39,
        imagen: '/img/ropa-hombre/polo-camisero.jpg',
        imagenesPorColor: {
            'Amarillo': '/img/ropa-hombre/polo-camisero.jpg',
            'Verde salvia': '/img/ropa-hombre/camisero-verde.jpg',
            'Celeste':'/img/ropa-hombre/camisero-celeste.jpg',
            'Azul marino': '/img/ropa-hombre/camisero-azul.jpg',
            'Negro':'/img/ropa-hombre/camisero-negro.jpg'
        },
        descripcion: 'Polo camisero de algodón ligero y corte ceñido, ideal para un estilo casual y moderno.',
        colores: ['Amarillo', 'Verde salvia', 'Celeste', 'Azul marino', 'Negro'],
        tallas: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
        id: 7,
        categoria: 'hombre',
        subcategoria: 'casaca',
        nombre: 'Casaca Corduroy',
        precio: 139,
        imagen: '/img/ropa-hombre/casaca-corduroy.jpg',
        imagenesPorColor: {
            'Marrón': '/img/ropa-hombre/casaca-corduroy.jpg',
            'Verde menta': '/img/ropa-hombre/corduroy-verde.jpg',
        },
        descripcion: 'Casaca en corduroy de algodón con cuello clásico, cierre y puños abotonados.',
        colores: ['Marrón', 'Verde menta'],
        tallas: ['S', 'M', 'L', 'XL']
    },
    {
        id: 8,
        categoria: 'hombre',
        subcategoria: 'polera',
        nombre: 'Polera con Cierre',
        precio: 85,
        imagen: '/img/ropa-hombre/casaca-polera.jpg',
        imagenesPorColor: {
            'Verde': '/img/ropa-hombre/casaca-polera.jpg',
            'Gris oscuro': '/img/ropa-hombre/polera-gris.jpg',
            'Gris jaspeado': '/img/ropa-hombre/polera-jaspeado.jpg'
        },
        descripcion: 'Polera con cierre frontal, de corte relajado con interior polar suave.',
        colores: ['Verde', 'Gris oscuro', 'Gris jaspeado'],
        tallas: ['S', 'M', 'L', 'XL']
    },
    {
        id: 9,
        categoria: 'hombre',
        subcategoria: 'jean',
        nombre: 'Jean Wide Leg',
        precio: 160,
        imagen: '/img/ropa-hombre/jean-wideleg.jpg',
        imagenesPorColor: {
            'Azul oscuro': '/img/ropa-hombre/jean-wideleg.jpg',
            'Azul claro': '/img/ropa-hombre/wideleg-claro.jpg'
        },
        descripcion: 'Jean de corte ancho, confeccionado en denim de algodón rígido.',
        colores: ['Azul oscuro', 'Azul claro'],
        tallas: ['28', '30', '32', '34', '36']
    },

    {
        id: 10,
        categoria: 'hombre',
        subcategoria: 'polo',
        nombre: 'Polo Básico Manga Larga',
        precio: 38,
        imagen: '/img/ropa-hombre/polo-manga-larga.jpg',
        imagenesPorColor: {
            'Gris': '/img/ropa-hombre/polo-manga-larga.jpg',
            'Blanco': '/img/ropa-hombre/manga-larga-blanco.jpg',
            'Negro': '/img/ropa-hombre/manga-larga-negro.jpg'
        },
        descripcion: 'Polo manga larga de algodón 100% premium con tejido ligero, perfecto para cualquier ocasión.',
        colores: ['Gris', 'Blanco', 'Negro'],
        tallas: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
        id: 11,
        categoria: 'hombre',
        subcategoria: 'polo',
        nombre: 'Polo Oversize',
        precio: 50,
        imagen: '/img/ropa-hombre/polo-oversize.jpg',
        imagenesPorColor: {
            'Gris jaspeado': '/img/ropa-hombre/polo-oversize.jpg',
            'Blanco': '/img/ropa-hombre/polo-oversize-blanco.jpg',
            'Marrón': '/img/ropa-hombre/polo-oversize-marron.jpg',
            'Ciruela': '/img/ropa-hombre/polo-oversize-ciruela.jpg'
        },
        descripcion: 'Polo oversize de algodón pesado, diseño de hombros caídos y silueta extraholgada.',
        colores: ['Gris jaspeado', 'Blanco', 'Marrón', 'Ciruela'],
        tallas: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
        id: 12,
        categoria: 'hombre',
        subcategoria: 'polo',
        nombre: 'Polo Rugby',
        precio: 90,
        imagen: '/img/ropa-hombre/polo-rugby.jpg',
        imagenesPorColor: {
            'Verde/Blanco': '/img/ropa-hombre/polo-rugby.jpg',
            'Marrón/Blanco': '/img/ropa-hombre/rugby-marron.jpg'
        },
        descripcion: 'Polo de rugby 100% algodón premium, diseño a rayas de corte estándar con cuello inglés.',
        colores: ['Verde/Blanco', 'Marrón/Blanco'],
        tallas: ['S', 'M', 'L', 'XL']
    },
    {
        id: 13,
        categoria: 'hombre',
        subcategoria: 'camisa',
        nombre: 'Camisa Corduroy',
        precio: 89,
        imagen: '/img/ropa-hombre/camisa-corduroy.jpg',
        imagenesPorColor: {
            'Azul marino': '/img/ropa-hombre/camisa-corduroy.jpg',
            'Verde caqui':'/img/ropa-hombre/corduroy-caqui.jpg'
        },
        descripcion: 'Camisa en corduroy de algodón, ajuste estándar con bajo redondeado y puños abotonados.',
        colores: ['Azul marino', 'Verde caqui'],
        tallas: ['S', 'M', 'L', 'XL']
    },
    {
        id: 14,
        categoria: 'hombre',
        subcategoria: 'camisa',
        nombre: 'Camisa Resort',
        precio: 89,
        imagen: '/img/ropa-hombre/camisa-resort.jpg',
        imagenesPorColor: {
            'Celeste': '/img/ropa-hombre/camisa-resort.jpg',
            'Verde caqui':'/img/ropa-hombre/resort-verde.jpg',
            'Beige/Marrón': '/img/ropa-hombre/resort-beige.jpg'
        },
        descripcion: 'Camisa de manga corta en mezcla de algodón texturizado, diseño de corte estándar con cuello abierto.',
        colores: ['Celeste', 'Verde caqui', 'Beige/Marrón'],
        tallas: ['S', 'M', 'L', 'XL']
    },
    {
        id: 15,
        categoria: 'hombre',
        subcategoria: 'casaca',
        nombre: 'Casaca de Lona',
        precio: 219,
        imagen: '/img/ropa-hombre/casaca-lona.jpg',
        imagenesPorColor: {
            'Marrón': '/img/ropa-hombre/casaca-lona.jpg',
            'Beige': '/img/ropa-hombre/lona-beige.jpg',
        },
        descripcion: 'Casaca en lona de algodón lavada con detalles desgastados, perfecta para combinar con diferentes prendas.',
        colores: ['Marrón', 'Beige'],
        tallas: ['S', 'M', 'L', 'XL']
    },
    {
        id: 16,
        categoria: 'hombre',
        subcategoria: 'jean',
        nombre: 'Jean Regular Fit',
        precio: 100,
        imagen: '/img/ropa-hombre/regularfit-negro.jpg',
        imagenesPorColor: {
            'Negro': '/img/ropa-hombre/regularfit-negro.jpg',
            'Azul claro': '/img/ropa-hombre/jean-regularfit.jpg'
        },
        descripcion: 'Jean de corte estándar y pierna recta, confeccionado en denim de algodón con ligero stretch.',
        colores: ['Negro', 'Azul claro'],
        tallas: ['28', '30', '32', '34', '36']
    },  
    {
        id: 17,
        categoria: 'hombre',
        subcategoria: 'jean',
        nombre: 'Jean Straight Fit',
        precio: 160,
        imagen: '/img/ropa-hombre/straight-oscuro.jpg',
        imagenesPorColor: {
            'Azul oscuro': '/img/ropa-hombre/straight-oscuro.jpg',
            'Azul claro': '/img/ropa-hombre/straight-claro.jpg',
            'Negro': '/img/ropa-hombre/jean-straight.jpg'
            
        },
        descripcion: 'Jean de corte recto, confeccionado en denim de algodón rígido.',
        colores: ['Azul oscuro', 'Azul claro', 'Negro'],
        tallas: ['28', '30', '32', '34', '36']
    },
    {
        id: 18,
        categoria: 'hombre',
        subcategoria: 'jean',
        nombre: 'Jean Relaxed Fit',
        precio: 160,
        imagen: '/img/ropa-hombre/jean-relaxed.jpg',
        imagenesPorColor: {
            'Azul claro': '/img/ropa-hombre/jean-relaxed.jpg',
            'Gris': '/img/ropa-hombre/relaxed-gris.jpg'
        },
        descripcion: 'Jean de corte relajado y pierna recta amplia, confeccionado en denim de algodón rígido.',
        colores: ['Azul claro', 'Gris'],
        tallas: ['28', '30', '32', '34', '36']
    },
    {
        id: 19,
        categoria: 'hombre',
        subcategoria: 'polera',
        nombre: 'Polera Básica',
        precio: 79,
        imagen: '/img/ropa-hombre/polera-basica.jpg',
        imagenesPorColor: {
            'Rosado': '/img/ropa-hombre/polera-basica.jpg',
            'Rojo': '/img/ropa-hombre/polera-basica-roja.jpg',
            'Verde menta': '/img/ropa-hombre/polera-basica-verde.jpg'
        },
        descripcion: 'Polera básica de cuello redondo y corte relajado, confeccionada en mezcla de algodón con interior cepillado.',
        colores: ['Rosado', 'Rojo', 'Verde menta'],
        tallas: ['S', 'M', 'L', 'XL']
    },

    // Ropa para Mujer
    { 
        id: 20,
        categoria: 'mujer',
        subcategoria: 'camisa-blusa', 
        nombre: 'Camisa con Corbata', 
        precio: 89,
        imagen: '/img/ropa-mujer/camisa-corbata.jpg',
        imagenesPorColor: {
            'Celeste': '/img/ropa-mujer/camisa-corbata.jpg',
            'Crema': '/img/ropa-mujer/corbata-crema.jpg'
        },
        descripcion: 'Camisa de manga larga con botonadura frontal y corbata removible, perfecta para ocasiones formales.', 
        colores: ['Celeste', 'Crema'], 
        tallas: ['S', 'M', 'L', 'XL'] 
    },
    { 
        id: 21,
        categoria: 'mujer',
        subcategoria: 'jean', 
        nombre: 'Jean Flare', 
        precio: 90,
        imagen: '/img/ropa-mujer/jean-flare.jpg',
        imagenesPorColor: {
            'Azul': '/img/ropa-mujer/jean-flare.jpg',
            'Azul oscuro': '/img/ropa-mujer/flare-oscuro.jpg',
            'Negro': '/img/ropa-mujer/flare-negro.jpg'
        },
        descripcion: 'Jean de talle alto en denim ligeramente elástico, diseño de corte ceñido con bajo acampanado.', 
        colores: ['Azul', 'Azul oscuro', 'Negro'], 
        tallas: ['28', '30', '32', '34', '36']
    },
    { 
        id: 22,
        categoria: 'mujer',
        subcategoria: 'polo', 
        nombre: 'Polo Drapeado', 
        precio: 50,
        imagen: '/img/ropa-mujer/polo-drapeado.jpg',
        imagenesPorColor: {
            'Marrón': '/img/ropa-mujer/polo-drapeado.jpg',
            'Blanco': '/img/ropa-mujer/drapeado-blanco.jpg',
            'Negro': '/img/ropa-mujer/drapeado-negro.jpg',
            'Rojo': '/img/ropa-mujer/drapeado-rojo.jpg'
        },
        descripcion: 'Polo entallado 100% algodón premium, con fruncido lateral para un efecto drapeado.', 
        colores: ['Marrón', 'Blanco', 'Negro', 'Rojo'], 
        tallas: ['XS', 'S', 'M', 'L', 'XL'] 
    },
    { 
        id: 23,
        categoria: 'mujer',
        subcategoria: 'chompa-cardigan', 
        nombre: 'Cardigan Tejido', 
        precio: 60,
        imagen: '/img/ropa-mujer/cardigan-tejido.jpg',
        imagenesPorColor: {
            'Naranja': '/img/ropa-mujer/cardigan-tejido.jpg',
            'Crema': '/img/ropa-mujer/tejido-beige.jpg',
            'Gris claro': '/img/ropa-mujer/tejido-gris.jpg',
            'Negro': '/img/ropa-mujer/tejido-negro.jpg'
        },
        descripcion: 'Cárdigan tejido confeccionado en mezcla suave de viscosa, con botones frontales y acabados acanalados.', 
        colores: ['Naranja', 'Crema', 'Gris claro', 'Negro'], 
        tallas: ['S', 'M', 'L', 'XL'] 
    },
    { 
        id: 24,
        categoria: 'mujer',
        subcategoria: 'casaca', 
        nombre: 'Casaca Bomber', 
        precio: 179,
        imagen: '/img/ropa-mujer/casaca-bomber.jpg',
        imagenesPorColor: {
            'Verde oliva': '/img/ropa-mujer/casaca-bomber.jpg',
            'Beige/Marrón': '/img/ropa-mujer/bomber-marron.jpg'
        },
        descripcion: 'Casaca bomber con cuello, cierre y solapa cortavientos con botones a presión ocultos.', 
        colores: ['Verde oliva', 'Beige/Marrón'], 
        tallas: ['S', 'M', 'L', 'XL'] 
    },
    { 
        id: 25,
        categoria: 'mujer',
        subcategoria: 'jean', 
        nombre: 'Jean Wide Leg', 
        precio: 100,
        imagen: '/img/ropa-mujer/jean-wideleg.jpg',
        imagenesPorColor: {
            'Azul': '/img/ropa-mujer/jean-wideleg.jpg',
            'Azul oscuro': '/img/ropa-mujer/wideleg-oscuro.jpg',
            'Gris': '/img/ropa-mujer/wideleg-gris.jpg'
        },
        descripcion: 'Jean de pierna ancha con ajuste estándar en cadera, confeccionado en denim rígido.', 
        colores: ['Azul', 'Azul oscuro', 'Gris'], 
        tallas: ['28', '30', '32', '34', '36']
    },
    { 
        id: 26,
        categoria: 'mujer',
        subcategoria: 'chompa-cardigan', 
        nombre: 'Chompa Off Shoulder', 
        precio: 79,
        imagen: '/img/ropa-mujer/chompa-offshoulder.jpg',
        imagenesPorColor: {
            'Borgoña': '/img/ropa-mujer/chompa-offshoulder.jpg',
            'Gris oscuro': '/img/ropa-mujer/offshoulder-gris.jpg',
            'Beige': '/img/ropa-mujer/offshoulder-beige.jpg'
            
        },
        descripcion: 'Chompa tejida de corte holgado con doblez en el escote.', 
        colores: ['Borgoña', 'Gris oscuro', 'Beige'], 
        tallas: ['S', 'M', 'L', 'XL'] 
    },
    { 
        id: 28,
        categoria: 'mujer',
        subcategoria: 'camisa-blusa', 
        nombre: 'Camisa de Lino', 
        precio: 89,
        imagen: '/img/ropa-mujer/camisa-lino.jpg',
        imagenesPorColor: {
            'Amarillo': '/img/ropa-mujer/camisa-lino.jpg',
            'Celeste': '/img/ropa-mujer/lino-celeste.jpg'
            
        },
        descripcion: 'Camisa de lino manga larga con silueta cómoda, bolsillo en el pecho y pliegue en la espalda.', 
        colores: ['Amarillo', 'Celeste'], 
        tallas: ['S', 'M', 'L', 'XL'] 
    },
];

module.exports = productos;