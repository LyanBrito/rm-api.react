import "./style.css"
import AlienIco from "../../assets/icons/alienIco.jsx";
import LiveIco from "../../assets/icons/liveIco.jsx";
import PlanetIco from "../../assets/icons/planetIco.jsx";

export const Card = ({personagem}) => {

    return (
        <div className="card-character" key={personagem.id}>
            <img src={personagem.image} alt=""/>
            <h6>{personagem.name}</h6>
            <div className="text-wrapper">
                <AlienIco/>
                <p>{personagem.species}</p>
            </div>
            <div className="text-wrapper">
                <LiveIco/>
                <p>{personagem.status}</p>
            </div>
            <div className="text-wrapper">
                <PlanetIco/>
                <p>{personagem.origin.name}</p>
            </div>
        </div>
    )
}