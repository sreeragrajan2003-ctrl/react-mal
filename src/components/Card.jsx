import { useContext } from "react";
import { CountContext } from "../App";
import useCount from "../hooks/useCount";

export default function Card(){
    const { count } = useCount();

    return(
        <div>
            <h1>Sreerag</h1>
            <p>current count is : {count}</p>
        </div>
    )
}