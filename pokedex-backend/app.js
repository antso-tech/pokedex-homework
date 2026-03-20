const express = require('express');
const pokemonRoute = require('./routes/pokemonRoutes.js');
const cors = require('cors');

const app = express();

app.use(cors());

app.get('/', (req, res) => {
    res.send('hello world')
})

app.use("/api", pokemonRoute)

app.listen(5000);

