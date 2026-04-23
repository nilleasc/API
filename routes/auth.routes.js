const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const data = require('../data/data');

const SECRET_KEY = "mi_clave_secreta";

router.post('/auth', (req, res) => {
const { usuario, password } = req.body;

const user = data.usuarios.find(
    u => u.usuario === usuario && u.password === password
);

if (!user) {
    return res.status(401).json({
        error: {
            code: "INVALID_CREDENTIALS",
            message: "Usuario o contraseña incorrectos"
        }
    });
}

const token = jwt.sign(
    {
    sub: user.id,
    usuario: user.usuario,
    activo: user.activo
    },
    SECRET_KEY,
    { expiresIn: '1h' }
);

res.json({
    data: {
    access_token: token,
    token_type: "Bearer",
    expires_in: 3600
    }
});
});

module.exports = router;