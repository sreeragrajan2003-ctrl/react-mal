import { Children, useState } from "react";
import CountContext from "../contexts/CountContext";
    
export default function CountProvider ({Children}){
    const [count,setCount]=useState(0);
    return(
        <CountContext.Provider value={{count,setCount}}> 
            {Children}
        </CountContext.Provider>
    );
}