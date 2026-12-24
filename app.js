const express = require('express');

const app = express();


app.use(express.json());

// Ana sayfa
app.get('/', (req, res) => {
    res.json({
        message: 'DevOps First CI/CD Project',
        application: 'Node.js REST API',
        status: 'running'
    });
});

// Health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy'
    });
});

// Kullanıcı listesi
app.get('/api/users', (req, res) => {
    res.json([
        { id: 1, name: 'Ahmet' },
        { id: 2, name: 'Mehmet' },
        { id: 3, name: 'Ayse' }
    ]);
});



module.exports = app;