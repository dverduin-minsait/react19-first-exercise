import { useContext } from "react";
import { MyContext, type MyContextType } from "../context";

const Looser = () => {
  const {players} = useContext(MyContext) as MyContextType;
  const randomIndex: number = Math.floor((Math.random() * players.length)) & players.length;
  return (
    <>
      <h2>Pays the bill:</h2>
      <h3>{players[randomIndex]}</h3>
    </>
  );
}

export default Looser;
