    const express = require('express');
    const router = express.Router();
    const data = require('../data/data');
    const authMiddleware = require('../middlewares/auth.middleware');

    // Aplicar middleware de autenticación SOLO a rutas de /productos
    router.use('/productos', authMiddleware);

    router.get('/productos', (req, res) => {
    let { subcategoria, estado, nombre, page = 1, limit = 10 } = req.query;

    let resultado = data.productos;

    if (subcategoria) {
        resultado = resultado.filter(p => p.subcategoria === subcategoria);
    }

    if (estado) {
        resultado = resultado.filter(p => p.estado === estado);
    }

    if (nombre) {
        resultado = resultado.filter(p =>
        p.nombre.toLowerCase().includes(nombre.toLowerCase())
        );
    }

    page = parseInt(page);
    limit = parseInt(limit);

    const total = resultado.length;
    const totalPages = Math.ceil(total / limit);

    const start = (page - 1) * limit;
    const end = start + limit;

    const paginated = resultado.slice(start, end);

    res.json({
        data: paginated,
        pagination: {
        page,
        limit,
        total,
        totalPages
        }
    });
    });

    router.get('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const producto = data.productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
        error: {
            code: "PRODUCT_NOT_FOUND",
            message: `No se encontró el producto con id ${id}`
        }
        });
    }

    res.json({ data: producto });
    });

    router.post('/productos', (req, res) => {
    const { nombre, descripcion, subcategoria, precio, precioxcantidad, estado } = req.body;

    let errores = [];

    if (!nombre) errores.push({ field: "nombre", message: "Es obligatorio" });
    if (!descripcion) errores.push({ field: "descripcion", message: "Es obligatorio" });
    if (!subcategoria) errores.push({ field: "subcategoria", message: "Es obligatorio" });
    if (precio === undefined) errores.push({ field: "precio", message: "Es obligatorio" });
    if (precioxcantidad === undefined) errores.push({ field: "precioxcantidad", message: "Es obligatorio" });
    if (!estado) errores.push({ field: "estado", message: "Es obligatorio" });

    if (precio <= 0) errores.push({ field: "precio", message: "Debe ser número positivo" });
    if (precioxcantidad <= 0) errores.push({ field: "precioxcantidad", message: "Debe ser número positivo" });

    if (estado !== "activo" && estado !== "inactivo") {
        errores.push({ field: "estado", message: "Solo 'activo' o 'inactivo'" });
    }

    if (errores.length > 0) {
        return res.status(400).json({
        error: {
            code: "VALIDATION_ERROR",
            message: "Datos de entrada inválidos",
            details: errores
        }
        });
    }

    const nuevoProducto = {
        id: data.nextId++,
        nombre,
        descripcion,
        subcategoria,
        precio,
        precioxcantidad,
        estado
    };

    data.productos.push(nuevoProducto);

    res.status(201).json({ data: nuevoProducto });
    });


    router.put('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.productos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
        error: {
            code: "PRODUCT_NOT_FOUND",
            message: `No se encontró el producto con id ${id}`
        }
        });
    }

    const { nombre, descripcion, subcategoria, precio, precioxcantidad, estado } = req.body;

    let errores = [];

    if (!nombre) errores.push({ field: "nombre", message: "Es obligatorio" });
    if (!descripcion) errores.push({ field: "descripcion", message: "Es obligatorio" });
    if (!subcategoria) errores.push({ field: "subcategoria", message: "Es obligatorio" });
    if (precio === undefined) errores.push({ field: "precio", message: "Es obligatorio" });
    if (precioxcantidad === undefined) errores.push({ field: "precioxcantidad", message: "Es obligatorio" });
    if (!estado) errores.push({ field: "estado", message: "Es obligatorio" });

    if (precio <= 0) errores.push({ field: "precio", message: "Debe ser número positivo" });
    if (precioxcantidad <= 0) errores.push({ field: "precioxcantidad", message: "Debe ser número positivo" });

    if (estado !== "activo" && estado !== "inactivo") {
        errores.push({ field: "estado", message: "Solo 'activo' o 'inactivo'" });
    }

    if (errores.length > 0) {
        return res.status(400).json({
        error: {
            code: "VALIDATION_ERROR",
            message: "Datos de entrada inválidos",
            details: errores
        }
        });
    }

    data.productos[index] = {
        id,
        nombre,
        descripcion,
        subcategoria,
        precio,
        precioxcantidad,
        estado
    };

    res.json({ data: data.productos[index] });
    });

    router.delete('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.productos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
        error: {
            code: "PRODUCT_NOT_FOUND",
            message: `No se encontró el producto con id ${id}`
        }
        });
    }

    data.productos.splice(index, 1);

    res.json({
        data: {
        message: "Producto eliminado exitosamente"
        }
    });
    });

    module.exports = router;