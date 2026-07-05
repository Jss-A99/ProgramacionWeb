const express = require('express');
const path = require('path');
const app = express();
const productos = require('./data/productos');
const PORT = 3000; 

// Configuración de motor de plantillas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('view cache', false); // Desactiva la caché del servidor

// Archivos estáticos (CSS, JS, imágenes)
app.use(express.static(path.join(__dirname, 'public')));

// Rutas de las páginas
app.get('/', (req, res) => {
    // Envía el array 'productos' al inicio
    res.render('index', { productos: productos });
});

app.get('/hombre', (req, res) => {
    const productosHombre = productos.filter(p => p.categoria === 'hombre');
    res.render('hombre', { productos: productosHombre });
});

app.get('/mujer', (req, res) => {
    const productosMujer = productos.filter(p => p.categoria === 'mujer');
    res.render('mujer', { productos: productosMujer });
});

app.get('/producto/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (producto) {
        res.render('producto', { producto: producto });
    } else {
        res.status(404).send('Producto no encontrado');
    }
});

app.get('/tallas', (req, res) => res.render('tallas'));
app.get('/nosotros', (req, res) => res.render('nosotros'));
app.get('/carrito', (req, res) => res.render('carrito'));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});