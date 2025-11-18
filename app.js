const express = require('express');
const app = express();
const port = 8080;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

const routes = require('./routes/index');
app.use('/', routes);
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});