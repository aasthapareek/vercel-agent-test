const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Simple user endpoint
app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.json({ id: userId, name: "Test User" });
});

// Simple search endpoint  
app.get('/search', (req, res) => {
    const query = req.query.q;
    res.send(`<h1>Search results for: ${query}</h1>`);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
