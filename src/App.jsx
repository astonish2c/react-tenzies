import { nanoid } from "nanoid";
import { useEffect, useRef, useState } from "react";
import Die from "./components/Die";
import ReactConfetti from "./components/ReactConfetti";

export default function App() {
  const [dice, setDice] = useState(() => generateNewDice())

  const [count, setCount] = useState(0);

  var [counterStarted, setCounterStarted] = useState(false);

  var [gameWon, setGameWon] = useState(false)

  const btnRef = useRef(null)

  useEffect(() => {
    if (
      dice.every(die => die.isHeld) &&
      dice.every(die => die.value == dice[2].value)
    ) {
      console.log("gamewon status is: ", gameWon)
      setGameWon(true)
      setCount(prev => prev)
      setCounterStarted(false)
      console.log("gamewon status is: ", gameWon)
    }
  }, [dice])




  useEffect(() => {
    if (counterStarted) {
      const interval = setInterval(() => {
        setCount(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [counterStarted]);

  useEffect(() => {
    btnRef.current.focus()
  }, [gameWon])

  function generateNewDice() {
    return new Array(10).fill(0).map(() => {
      const number = Math.ceil(Math.random() * 6)
      return ({
        value: number,
        isHeld: false,
        id: nanoid(),
        imageUrl: setImageUrl(number)
      })
    })
  }

  function generateRandomNumber() {
    return Math.ceil(Math.random() * 6)
  }

  function setImageUrl(value) {
    console.log("value is: ", value)
    if (value === 1) {
      return "src\\assets\\one.png"
    }
    else if (value === 2) {
      return "src\\assets\\two.png"
    }
    else if (value === 3) {
      return "src\\assets\\three.png"
    }
    else if (value === 4) {
      return "src\\assets\\four.png"
    }
    else if (value === 5) {
      return "src\\assets\\five.png"
    } else {
      return "src\\assets\\six.png"
    }
  }
  function restartGame() {
    setDice(generateNewDice)
    setGameWon(false)
    setCount(0)
  }
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    // pad with leading zero if < 10
    const paddedSecs = secs.toString().padStart(2, "0");
    return `${minutes}:${paddedSecs}`;
  };


  function holdDie(id) {
    setDice(prevDice =>
      prevDice.map(die =>
        die.id === id
          ? { ...die, isHeld: !die.isHeld }
          : die
      )
    )
  }

  function rollDice() {
    setDice(prevDice =>
      prevDice.map(die => {
        if (die.isHeld) {
          return die;
        } else {
          const randomNumber = generateRandomNumber()
          return { ...die, value: randomNumber, imageUrl: setImageUrl(randomNumber) }

        }
      }
      )
    )
  }

  const diceElements = dice.map(die =>
    <Die
      key={die.id}
      value={die.value}
      isHeld={die.isHeld}
      id={die.id}
      imageUrl={die.imageUrl}
      hold={holdDie}
    />)

  return <main>
    {gameWon && <ReactConfetti />}
    <h1>{gameWon ? "Congratulations" : "Tenzies"} </h1>
    <p>{gameWon ? "You won the game" : "Roll untill all dice are the same. Click each die to freeze it at its current value between rolls."}</p>
    {!gameWon && <>
      <div className="die-container">
        {diceElements}
      </div>
    </>}
    <div className="button-container">
      <button className="roll-button" ref={btnRef} type="button" onClick={gameWon ? restartGame : rollDice}>{gameWon ? "New Game" : "Roll"}</button>
      {!gameWon && count == 0 && <button className="roll-button" onClick={() => setCounterStarted(true)} type="button">Start counter</button>}
      {count !== 0 && <h3>{formatTime(count)}</h3>}
    </div>

  </main>
}