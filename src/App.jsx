import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [score, setScore] = useState(0);
  const[wicket,setWicket] = useState(0);
  const[ball,setBall] = useState(0);
  const[over,setOver] = useState(0);

  useEffect(() => {
  if (ball >= 6) {
    setOver(prev => prev + 1);
    setBall(0);
  }
}, [ball]);

  const addScore = (runs) =>{
    setScore(prev => prev + runs);
    setBall(prev => prev + 1);
  }

 const handleWicket = () => {
  if (wicket >= 10) return;

  const newWicket = wicket + 1;
  setWicket(newWicket);
  setBall(prev => prev + 1);


  if (newWicket === 10) {
    setTimeout(() => {
      resetMatch();
    }, 2000);
  }
};

 const resetMatch = () => {
    setScore(0);
    setWicket(0);
    setBall(0);
    setOver(0);
  };
  

  return (
    <>
     <div className='container'>
      
        <h2>Cricket Scoreboard</h2>

        <div className="score-board">
            <div className="score-item">
            <h3>Score</h3>
            <span>{score}</span>
            </div>

            <div className="score-item">
            <h3>Wicket</h3>
            <span>{wicket >= 10 ? "ALL OUT 🏏" : wicket}</span>
            </div>

            <div className="score-item">
            <h3>Balls</h3>
            <span>{ball}</span>
            </div>

            <div className="score-item">
            <h3>Overs</h3>
            <span>{over}</span>
            </div>
        </div>

       <div style={{display:"flex", gap : "10px"}} className='btn-group'>
          <button onClick = {()=> addScore(1)}>1 Run</button>
          <button onClick = {()=> addScore(2)}>2 Runs</button>
          <button onClick = {()=> addScore(3)}>3 Runs</button>
          <button onClick = {()=> addScore(4)}>4 Runs</button>
          <button onClick = {()=> addScore(6)}>6 Runs</button>
       </div>

         <div className="btn-group1">
        <button onClick={handleWicket} disabled={wicket >= 10}>
          Wicket ❌
        </button>

        <button onClick={resetMatch}>
          Reset Match 🔄
        </button>
      </div>

     </div>
    </>
  )
}

export default App
