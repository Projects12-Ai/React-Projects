import { useState } from "react";
import Button from "./Button";
import './Joke.css';

function Joke() {
    const [Joke, setJoke] = useState("");

    const fetchApi = () => {
        fetch("https://v2.jokeapi.dev/joke/Programming?type=single")
        .then((res) => res.json())
        .then((data) => setJoke(data.joke))
    }
    return ( 
        <div className="joke">
            <Button callApi = {fetchApi} />
            <p>{Joke}</p>
        </div>
     );
}

export default Joke;