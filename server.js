const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express(); // ✅ Inisialisasi app

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Endpoint login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const users = JSON.parse(fs.readFileSync('./data/users.json'));
  const valid = users.find(u => u.username === username && u.password === password);
  res.json({ success: !!valid });
});

// Endpoint barang
app.get('/barang', (req, res) => {
  const barang = JSON.parse(fs.readFileSync('./data/barang.json'));
  res.json(barang);
});

app.post('/barang', (req, res) => {
  const barang = JSON.parse(fs.readFileSync('./data/barang.json'));
  barang.push(req.body);
  fs.writeFileSync('./data/barang.json', JSON.stringify(barang, null, 2));
  res.json({ success: true });
});

// Jalankan server
app.listen(3000, () => {
  console.log('✅ Server kasir aktif di http://localhost:3000');
});
