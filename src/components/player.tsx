const Player = ({player, deletePlayer}: {player: string, deletePlayer: (player: string) => void}) => {
  return (
    <div style={{display: 'flex', gap: '1rem', justifyContent: 'space-between', maxWidth: '15rem', marginInline: 'auto'}}>
      <p>{player}</p>
      <button onClick={()=> deletePlayer(player)}>Delete</button>
    </div>
  )
}

export default Player;