
const express = require('express');
const app = express();
const PORT = 3000;

let data = {
    name: "John",
}

app.get('/', (req, res) => {
    console.log('Hello World!', req.method);
    res.send("<h1>Hello World!</h1><br><a href='/dashboard'>Go to Dashboard</a>");
});

app.get('/dashboard', (req, res) => {
    console.log('Dashboard accessed', req.method);
    res.send('Welcome to the Dashboard!');ß
});

app.get('/api/data', (req, res) => {
    console.log('Data endpoint accessed', req.method);
    res.send(data);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});