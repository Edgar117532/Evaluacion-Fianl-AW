
const pool = require('./config/database');

async function probarConexion() {
    try {
        const resultado = await pool.query('SELECT NOW()');

        console.log('Conexión exitosa con PostgreSQL');
        console.log('Fecha del servidor:', resultado.rows[0].now);

    } catch (error) {
        console.error('Error de conexión:', error.message);

    } finally {
        await pool.end();
    }
}

probarConexion();
