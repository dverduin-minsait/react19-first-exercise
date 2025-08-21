import { ToastContainer } from 'react-toastify';
import './App.css'
import Game from './components/game';
import { MyProvider } from './context';

function App() {
  return (
    <>
      <h1>Who pays the bill?</h1>
      <MyProvider >
        <Game />
      </MyProvider>
      <ToastContainer />
    </>
  )
}

export default App;
