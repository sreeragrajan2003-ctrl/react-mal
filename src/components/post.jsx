import { useContext, useState } from "react";
import { CountContext } from "../App";
import useCount from "../hooks/useCount";
export default function Post(){
    
    const {count,setCount} = useCount();
  return (
    <div>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>
        click
      </button>
    </div>
  );
}