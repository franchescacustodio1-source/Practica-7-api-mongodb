const dns = require('dns');
dns.setServers(['8.8.8.8']);

require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const Producto = require('./models/Producto');

const app = express();

app.use(express.json());

// Validar los datos de un producto
function validarProducto(nombre, descripcion, precio) {
    if (
        typeof nombre !== 'string' || nombre.trim() === '' ||
        typeof descripcion !== 'string' || descripcion.trim() === '' ||
        precio === undefined || precio === null || precio === ''
    ) {
        return false;
    }

    if (!Number.isFinite(Number(precio)) || Number(precio) < 0) {
        return false;
    }

    return true;
}

// Validar ID de MongoDB
function validarId(id) {
    return /^[a-fA-F0-9]{24}$/.test(id);
}

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find();
        res.status(200).json(productos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' });
    }
});

// GET - Obtener un producto por ID
app.get('/productos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El ID debe ser valido'
            });
        }

        const producto = await Producto.findById(id);

        if (!producto) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json(producto);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al buscar el producto' });
    }
});

// POST - Crear un nuevo producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body;

        if (!validarProducto(nombre, descripcion, precio)) {
            return res.status(400).json({
                mensaje: 'Los campos nombre, descripcion y precio son obligatorios y deben contener datos validos'
            });
        }

        const nuevoProducto = await Producto.create({
            nombre: nombre.trim(),
            descripcion: descripcion.trim(),
            precio: Number(precio)
        });

        res.status(201).json(nuevoProducto);
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al crear el producto',
            detalle: error.message
        });
    }
});

// PUT - Actualizar un producto
app.put('/productos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El ID debe ser valido'
            });
        }

        const { nombre, descripcion, precio } = req.body;

        if (!validarProducto(nombre, descripcion, precio)) {
            return res.status(400).json({
                mensaje: 'Los campos nombre, descripcion y precio son obligatorios y deben contener datos validos'
            });
        }

        const productoActualizado = await Producto.findByIdAndUpdate(
            id,
            {
                nombre: nombre.trim(),
                descripcion: descripcion.trim(),
                precio: Number(precio)
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!productoActualizado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json(productoActualizado);
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar el producto',
            detalle: error.message
        });
    }
});

// DELETE - Eliminar un producto
app.delete('/productos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!validarId(id)) {
            return res.status(400).json({
                mensaje: 'El ID debe ser valido'
            });
        }

        const productoEliminado = await Producto.findByIdAndDelete(id);

        if (!productoEliminado) {
            return res.status(404).json({
                mensaje: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Producto eliminado correctamente',
            producto: productoEliminado
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el producto'
        });
    }
});

// Conectar MongoDB e iniciar el servidor
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado correctamente a MongoDB');

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB:', error.message);
    });
