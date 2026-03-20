const PokemonModel = require('../models/PokemonModel.js')

const getPokemons = async (req, res) => {
    try{
        const pokemonList = await PokemonModel.getAllPokemon();
        res.send(pokemonList);
    }catch(error){
        throw new error;
    }


}

module.exports = getPokemons;