import { useState } from 'react'
import './App.css'
import Box from './box';

function App() {
  const [state, setState] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const isWinner = () => {
    const winner = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6]
    ]

    for(let win of winner){
      const [a,b,c] = win;
      if(state[a] !== null && state[a] === state[b] && state[a] === state[c]){
        return state[a];
      }
    }

    return false;
  }

  const check = () => {
    for(let i of state){
      if(i === null){
        return false;
      }
    }
    return true;
  }

  const full = check();

  const winn = isWinner();

  const handleClick = (index) => {
    if(state[index] !== null){
      return;
    }

    const copyState = [...state];
    copyState[index] = isXTurn ? "X" : "O";
    setState(copyState);
    setIsXTurn(!isXTurn);
  }

  const gameStart = () => {
    setState(Array(9).fill(null));
    setIsXTurn(true);
  }

  // console.log("State",state);

  return (
    <div className='main-container'>
      {
        winn ? 
        (<>
          <div className='message'>
            <h1>"{winn}" Won The Game</h1>
            <button onClick={gameStart}>Play Again</button>
          </div>
        </>):
        (
          full ? 
          (<>
            <div className='message'>
              <h1>No One Won The Game</h1>
              <button onClick={gameStart}>Play Again</button>
            </div>
          </>):
          (
            <>
              <div className='heading-container'>
                <h1 className='heading'>Tic Tac Toe Game</h1>
              </div>
              <div className='game-container'>
                <div className='row'>
                  <Box onclick={() => handleClick(0)} value={state[0]}/>
                  <Box onclick={() => handleClick(1)} value={state[1]}/>
                  <Box onclick={() => handleClick(2)} value={state[2]}/>
                </div>
                <div className='row'>
                  <Box onclick={() => handleClick(3)} value={state[3]}/>
                  <Box onclick={() => handleClick(4)} value={state[4]}/>
                  <Box onclick={() => handleClick(5)} value={state[5]}/>
                </div>
                <div className='row'>
                  <Box onclick={() => handleClick(6)} value={state[6]}/>
                  <Box onclick={() => handleClick(7)} value={state[7]}/>
                  <Box onclick={() => handleClick(8)} value={state[8]}/>
                </div>
              </div>
            </>
          )
        )
      }
    </div>
  );
}

export default App
