const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static('public')); 

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/contact', (req, res) => {
    const { name, message } = req.body;

    if (!name || name.length < 3) {
        return res.status(400).send('<h1>Error</h1><p>Nama harus minimal 3 karakter.</p><a href="/">Kembali</a>');
    }
    
    if (!message || message.length < 10) {
        return res.status(400).send('<h1>Error</h1><p>Pesan harus minimal 10 karakter.</p><a href="/">Kembali</a>');
    }

    res.send(`
        <h1>Pesan Diterima!</h1>
        <p>Terima kasih <strong>${name}</strong>.</p>
        <p>Pesan Anda: "<em>${message}</em>" telah kami terima.</p>
        <a href="/">Kembali ke Home</a>
    `);
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});