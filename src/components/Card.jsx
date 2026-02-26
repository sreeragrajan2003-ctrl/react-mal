import { useContext } from "react";
import { CountContext } from "../App";

export default function Card(){
    const { count } = useContext(CountContext);

    return(
        <div>
            <h1>Sreerag</h1>
            <p>current count is : {count}</p>
        </div>
    )
}