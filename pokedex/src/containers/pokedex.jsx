import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import  { faArrowsRotate, faSearch } from '@fortawesome/free-solid-svg-icons';

import  logoImage  from '../assets/logoPokemon.png'

export default function Pokedex() {
    const [pokemonUrl ,setPokemonUrl] = useState([])
    const [pokemon ,setPokemon] = useState([])
    const [modal, setModal] = useState(false);
    const [selectedPokemon, setSelectedPokemon] = useState(null);

    const toggleModal = (pokemon) => {
        setModal(!modal);
        setSelectedPokemon(pokemon);
    };
    
    const toSearch = () => {
        const searchInput = document.querySelector('input[type="text"]');
        const results = pokemon.filter(p => p
            .name
            .toLowerCase()
            .startsWith(searchInput.value.toLowerCase()));
        setPokemon(results);
    }

    const getAll = async () => {
        fetch('http://localhost:5000/api/pokemon')
        .then(res => {
            return res.json()
        }).then(data => {
            console.log(data);
            if(Array.isArray(data)){
                data.forEach(items =>{
                    console.log(items.name);
                    
                });
            setPokemon(data)

            }else{
                console.error("Les données fournis n'est pas un tableau :" + data);
                setPokemon()
                
            }
            
            
        })
    }

    useEffect(() => {
        getAll();
    }, []);

   return (
    <div>
        <div className="flex flex-row justify-between items-center p-3 bg-[#0075BE]">
                <div>
                    <img src={logoImage} alt="" className="w-30" />
                </div>
                <div className="flex flex-row ">
                    <div className="bg-white p-1 w-90 rounded-full shadow-lg flex justify-between">
                        <input type="text" className="h-5 ml-5 mt-1" placeholder="Search pokemon ..."/>
                    <button className=" rounded-sm pr-3" onClick={toSearch}><FontAwesomeIcon icon={faSearch}/></button>
                    </div>
                   <button onClick={getAll} className="ml-5 w-20 h-8 mt-1 rounded full bg-yellow-200"><FontAwesomeIcon icon={faArrowsRotate}/></button>
                </div>
 
            </div>
        <div className="grid grid-cols-4 gap-5 pt-10 bg-[#3C5AA6] px-5 h-120">
            {pokemon.map((pokemon) => (
            <div key={pokemon.id}>
                        <div className="">
                            <div className="">
                                <div className="bg-white p-4 rounded-lg shadow-lg">
                                    <div className="flex flex-row items-center text-center">
                                        <div>
                                            <img src={pokemon.sprites.front_default} alt={pokemon.name} className="items-center justify-center"/>
                                        </div>
                                        <div className=" w-45"> 
                                    <h2 className="text-center text-2xl" style={{
                                        fontFamily: "'Merriweather Sans', sans-serif",
                                        fontWeight: 500,
                                    }}>{pokemon.name}</h2>
                                        <div>{pokemon.types.map((type) => 
                                           <span>{type}</span> )}
                                        </div>                                    
                                        </div>

                                    </div>
                                    <div className=" flex justify-center">
                                        <button onClick={() => toggleModal(pokemon)} className="bg-[#FFCC00] w-30 h-7 text-base  text-black rounded">more info</button>
                                    </div>
                                     
                                </div>
                            </div> 
                        </div>
            </div>
        ))}</div>
        <div className="absolute">{pokemon
                .map((p) => (
                    <div key={p.id} className="">
                        {modal && selectedPokemon?.id === p.id && (
                            <div className="w-200 h-105 bg-white px-6 py-5 rounded-lg shadow-lg fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 ">
                                <div className="flex flex-row ">  
                                    <div className=" w-80 h-80 flex justify-center items-center">
                                        <img src={p?.sprites?.front_default} alt="" className="w-60 h-60" />
                                    </div>
                                    <div className="ml-15 flex flex-col gap-2">  
                                    <h2 className="text-3xl font-sans pt-3" style={{
                                        fontFamily: "'Merriweather Sans', sans-serif",
                                        fontWeight: 700,
                                        fontSize: '2rem'
                                    }}
                                     >{p?.name}</h2> 
                                    <div className="flex mt-3 flex-row gap-30">
                                        <p>Height: {p?.height}</p>
                                        <p>Weight: {p?.weight}</p>
                                    </div>  
                                    <p>Types: {p?.types.map(type => type).join(', ')}</p>
                                    <p>Abilities: {p?.abilities.map(ability => ability).join(', ')}</p>                           
                                    <div>
                                <p>Stats:</p>
                            <ul className="list-disc pl-5 grid grid-cols-2 gap-2">
                            {
                                p.stats && Object.entries(p.stats).map(([statName, statValue]) => (
                                    <div key={statName}>
                                        <h3>{statName.replace('-', ' ')}</h3>
                                        <p>{statValue}</p>
                                    </div>
                                ))
                            }
                        </ul>
                            </div>
                        </div>
                            </div>

                        <button onClick={() => toggleModal(0)} className="bg-red-500 w-20 rounded-sm text-white">Close</button>
                    </div>
                )}
            </div>
       ))}</div>
    </div>
   )
}