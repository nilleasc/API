const jwt = require('jsonwebtoken');
const SECRET_KEY = "mi_clave_secreta";

const authMiddleware = (req, res, next) => {
const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({
        error: {
            code: "NO_TOKEN",
            message: "Token de autenticación requerido"
        }
        });
    }

const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, SECRET_KEY);

        if (!decoded.activo) {
        return res.status(403).json({
            error: {
            code: "USER_INACTIVE",
            message: "Usuario inactivo, acceso denegado"
            }
        });
        }

        req.user = decoded;
        next();

    } catch (error) {
        return res.status(401).json({
        error: {
            code: "INVALID_TOKEN",
            message: "Token inválido o expirado"
        }
        });
    }
    };

module.exports = authMiddleware;