import { createContext, useState } from "react";
import Post from "./components/post";
import Card from "./components/Card";
import CountProvider from "./providers/CountProvider";


export default function App() {

  const [count, setCount] = useState(0);

  return (
    <div>

      <CountProvider >

        <Card />
        <Card />
        <Post />

      </CountProvider>

    </div>
  );
}