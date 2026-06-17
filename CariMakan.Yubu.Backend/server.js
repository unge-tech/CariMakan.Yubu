const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Route 1: Mengambil daftar makanan berdasarkan query pencarian
app.get('/api/meals', async (req, res) => {
    try {
        const searchQuery = req.query.search || '';
        const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
        res.json(response.data.meals || []);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data dari server" });
    }
});

// Route 2: Mengambil detail makanan berdasarkan ID
app.get('/api/meals/:id', async (req, res) => {
    try {
        const mealId = req.params.id;
        const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
        res.json(response.data.meals ? response.data.meals[0] : null);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil detail makanan" });
    }
});

app.listen(PORT, () => {
    console.log(`Server Backend berjalan di http://localhost:${PORT}`);
});