const express = require('express');
const router = express.Router();
const getPokemon = require('../controllers/PokemonController.js');

router.get('/pokemon', getPokemon);

module.exports = router;