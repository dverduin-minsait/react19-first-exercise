import { createContext, useEffect, useState, type PropsWithChildren } from "react";

const MyContext = createContext<MyContextType | undefined>(undefined);

const MyProvider: React.FC<PropsWithChildren> = (props) => {
  const [phase, setPhase] = useState<'setting' | 'results'>('setting');
  const [players, setPlayers] = useState<string[]>([]);
  
  useEffect(() => {
    if(phase === 'setting') {
      setPlayers([]);
    }
  }, [phase]);
  
  return (
    <>
      <MyContext.Provider value={{
        // STATE
        phase,
        players,
        // METHODS
        setPhase,
        setPlayers
      }}>
        {props.children}
      </MyContext.Provider>
    </>
  )
}

export interface MyContextType {
  phase: 'setting' | 'results';
  setPhase: React.Dispatch<React.SetStateAction<'setting' | 'results'>>;
  players: string[];
  setPlayers: React.Dispatch<React.SetStateAction<string[]>>;
}
  
export {
  MyContext,
  MyProvider,
};