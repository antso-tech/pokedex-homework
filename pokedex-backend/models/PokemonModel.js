const fs = require('fs').promises
const path = require('path');


const pokemonPath = path.join(__dirname,'../data/pokemon.json')


class PokemonModel {
    static async getAllPokemon(){
        try {
            const data = await fs.readFile(pokemonPath,'utf-8');
            return JSON.parse(data)            
        } catch (error) {
            return []
            
        }

        
    }

}

module.exports = PokemonModel;