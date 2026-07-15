const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = 3000;

const pool = new Pool({
    user: 'postgres',       // Ganti jika username-mu berbeda
    host: 'localhost',
    database: 'mahasiswa',  // Nama database yang baru dibuat
    password: 'Morella2006',      // Ganti dengan password PostgreSQL-mu
    port: 5432,
});

app.use (express.json());

// Method GET untuk mengambil data dari tabel biodata
app.get('/biodataku', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM biodata');

        res.status(200).json({
            message: "Data berhasil diambil",
            data: result.rows
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server atau database" });
    }
});

// Menjalankan server
app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});

//post
app.post('/biodataku', async (req, res) => {
    try {
        const { nama, nim, kelas } = req.body;

        const result = await pool.query(
            'INSERT INTO biodata (nama, nim, kelas) VALUES ($1, $2, $3) RETURNING *',
            [nama, nim, kelas]
        );

        res.status(201).json({
            message: "Data berhasil ditambahkan",
            data: result.rows[0]
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server atau database" });
    }
});


//put
app.put('/biodataku/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nama, nim, kelas } = req.body;

        const result = await pool.query(
            'UPDATE biodata SET nama=$1, nim=$2, kelas=$3 WHERE id=$4 RETURNING *',
            [nama, nim, kelas, id]
        );

        res.status(200).json({
            message: "Data berhasil diupdate",
            data: result.rows[0]
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server atau database" });
    }
});


//delete
app.delete('/biodataku/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM biodata WHERE id=$1 RETURNING *',
            [id]
        );

        res.status(200).json({
            message: "Data berhasil dihapus",
            data: result.rows[0]
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: "Terjadi kesalahan pada server atau database" });
    }
});