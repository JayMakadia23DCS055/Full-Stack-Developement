const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const counterFile = path.join(__dirname, 'counter.json');

app.use(express.static('public'));
app.use(express.json());

// Load the current count
app.get('/api/counter', (req, res) => {
    fs.readFile(counterFile, 'utf8', (err, data) => {
        if (err) return res.status(500).send("Error reading counter");
        res.json(JSON.parse(data));
    });
});

// Update the counter
app.post('/api/counter', (req, res) => {
    const { count } = req.body;
    fs.writeFile(counterFile, JSON.stringify({ count }), (err) => {
        if (err) return res.status(500).send("Error writing counter");
        res.json({ success: true });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});
