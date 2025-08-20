import { useEffect, useState } from "react";
import PlayerList from "./player-list";
import Looser from "./looser";
import { toast } from "react-toastify";

const Game = () => {
  const [phase, setPhase] = useState<'setting' | 'results'>('setting');
  const [players, setPlayers] = useState<string[]>([]);

  useEffect(() => {
    if(phase === 'setting') {
      setPlayers([]);
    }
  }, [phase]);

  const changePhase = (phase: 'setting' | 'results'): void => {
    if(players.length === 0) {
      toast('No one can pay the bill, add someone!')
    } else {
      setPhase(phase);
    }
  }
  return (
    <>
      {phase === 'setting' ? <PlayerList players={players} setPlayers={setPlayers}/> : <Looser players={players}/>}
      <button onClick={() => changePhase(phase === 'setting' ? 'results' : 'setting')}>
        {phase === 'setting' ? 'See who pays' : 'Play Again'}
      </button>
    </>
  );
}

export default Game;
