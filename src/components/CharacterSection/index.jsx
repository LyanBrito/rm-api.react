import {Card} from "../Card/index.jsx";
import "./style.css"
import AlienIco from "../../assets/icons/alienIco.jsx";
import {useEffect, useState} from "react";
import axios from "axios";

export const CharacterSection = () => {
    const [Perso, setPerso] = useState([])

    useEffect(() => {
        axios.get("https://rickandmortyapi.com/api/character")
            .then(res => {
                setPerso((res.data.results))
            })
            .catch(err => console.error(err))
    }, []);

    useEffect(() => {
        console.log(Perso)
    }, [Perso]);

    return (
        <section>
            <div className="content-section">
                <h1>Nossos <span>Personagens</span></h1>

                <div className="wrapper-cards">
                    {Perso.map(personagem => (<Card personagem={personagem}/>))}
                </div>
            </div>
        </section>
    )
}
