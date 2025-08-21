import { useContext, useRef, type KeyboardEventHandler } from "react";
import { toast } from "react-toastify";
import Player from "./player";
import { MyContext, type MyContextType } from "../context";

const PlayerList = () => {
  const {players, setPlayers} = useContext(MyContext) as MyContextType;
  
  
  const playerInput = useRef<HTMLInputElement>(null);
  const addPlayer = (): void => {
    const player = playerInput.current ? (playerInput.current as HTMLInputElement).value : '';
    if(!player.length) {
      toast('You need to type something')
    } else if(players.find(el => el === player)) {
      toast('You already typed that')
    } else {
      setPlayers([...players, player]);
      (playerInput.current as HTMLInputElement).value = '';
    }
  }
  const deletePlayer = (player: string): void => {
    setPlayers([...players.filter(el => el !== player)])
  }
  const inputKeyDown: KeyboardEventHandler<HTMLInputElement> = $event => $event.key==='Enter' && addPlayer();
  return (
    <>
      <input type="text" ref={playerInput} onKeyDown={inputKeyDown}/>
      <div style={{margin: '1rem'}}>
        {players.map(elem => <Player player={elem} deletePlayer={deletePlayer} />)}
      </div>
      <button onClick={() => addPlayer()}>
        Add Player
      </button>
    </>
  );
}

export default PlayerList;
