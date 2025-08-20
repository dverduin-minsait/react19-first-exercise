import { useRef, type KeyboardEventHandler } from "react";
import { toast } from "react-toastify";
import Player from "./player";

const PlayerList = (props: {
  players: string[],
  setPlayers: (players: string[]) => void
}) => {
  const playerInput = useRef<HTMLInputElement>(null);
  const addPlayer = (): void => {
    const player = playerInput.current ? (playerInput.current as HTMLInputElement).value : '';
    if(!player.length) {
      toast('You need to type something')
    } else if(props.players.find(el => el === player)) {
      toast('You already typed that')
    } else {
      props.setPlayers([...props.players, player]);
      (playerInput.current as HTMLInputElement).value = '';
    }
  }
  const deletePlayer = (player: string): void => {
    props.setPlayers([...props.players.filter(el => el !== player)])
  }
  const inputKeyDown: KeyboardEventHandler<HTMLInputElement> = $event => $event.key==='Enter' && addPlayer();
  return (
    <>
      <input type="text" ref={playerInput} onKeyDown={inputKeyDown}/>
      <div style={{margin: '1rem'}}>
        {props.players.map(elem => <Player player={elem} deletePlayer={deletePlayer} />)}
      </div>
      <button onClick={() => addPlayer()}>
        Add Player
      </button>
    </>
  );
}

export default PlayerList;
