const Looser = (props: {players: string[]}) => {
  const randomIndex: number = Math.floor((Math.random() * props.players.length)) & props.players.length;
  return (
    <>
      <h2>Pays the bill:</h2>
      <h3>{props.players[randomIndex]}</h3>
    </>
  );
}

export default Looser;
