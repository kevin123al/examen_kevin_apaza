const Usuario = require('../models/usuario');
const bcrypt = require('bcryptjs');

class UsuarioService {
    async getAll() {
        return await Usuario.findAll({ attributes: { exclude: ['password'] } });
    }

    async create(userData) {
        const { nombre, email, password, rol = 'usuario' } = userData;
        
        const usuarioExistente = await Usuario.findOne({ where: { email } });
        if (usuarioExistente) throw new Error('El email ya está registrado');

        const hashedPassword = await bcrypt.hash(password, 10);
        return await Usuario.create({
            nombre,
            email,
            password: hashedPassword,
            rol,
        });
    }
}

module.exports = new UsuarioService();