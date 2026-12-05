
const express = require('express');
const cors = require('cors');
const path = require('path');

require('dotenv').config({
    path: path.resolve(__dirname, '.env')
});

const pool = require('./config/database');
const authRoutes = require('./routes/auth');

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log('PETICIÓN RECIBIDA:', req.method, req.url);
    next();
});

// Comprobar el servidor
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.json({
            estado: 'correcto',
            mensaje: 'Servidor y PostgreSQL funcionando.'
        });

    } catch (error) {
        res.status(500).json({
            estado: 'error',
            mensaje: 'No se pudo conectar con PostgreSQL.'
        });
    }
});

// Rutas de autenticación
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor GastoSnap funcionando en puerto ${PORT}`);
});
