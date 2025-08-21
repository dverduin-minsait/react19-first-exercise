import { useContext } from "react";
import PlayerList from "./player-list";
import Looser from "./looser";
import { toast } from "react-toastify";
import { MyContext, type MyContextType } from "../context";

const Game = () => {
  const {phase, setPhase, players} = useContext(MyContext) as MyContextType;

  const changePhase = (phase: 'setting' | 'results'): void => {
    if(players.length === 0) {
      toast('No one can pay the bill, add someone!')
    } else {
      setPhase(phase);
    }
  }
  return (
    <>
      {phase === 'setting' ? <PlayerList /> : <Looser />}
      <button onClick={() => changePhase(phase === 'setting' ? 'results' : 'setting')}>
        {phase === 'setting' ? 'See who pays' : 'Play Again'}
      </button>
    </>
  );
}

export default Game;
