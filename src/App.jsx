// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

//************************Functional component****************************************************

// import "./App.css";
// import reactLogo from "./assets/react.svg";
// import { useState } from "react";

// function App() {
//   const [Text, setText] = useState("Welcome");

//   const buttonChange =() =>{
//     setText('Learning React is fun');
//   }
//   return (
//     <div className="App">
//       <div className="card">
//         <img src={reactLogo} className="logo neon-logo" alt="logo" />
//         <h1>welcome</h1>
//       </div>
//       <div>
//         <button onClick={buttonChange}>{Text}</button>
//       </div>
//     </div>
//   );
// }

// export default App;

// ********************************************************Memory GAme**********************************
import { useEffect, useState } from "react";
import { GameHeader } from "./components/GameHeader";
import { Cards } from "./components/cards";
import { WinMessage } from "./components/Winmessage";
const cardValues = [
  "😄",
  "😬",
  "😎",
  "🤠",
  "😍",
  "🤪",
  "🤩",
  "🧐",
  "😄",
  "😬",
  "😎",
  "🤠",
  "😍",
  "🤪",
  "🤩",
  "🧐",
];

function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const initializeGame = () => {
    // SHUFFLE CARDS

    const shuffled = shuffleArray(cardValues);

    const Finalcards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(Finalcards);
    setIsLocked(false);
    setMoves(0);
    setScore(0);
    setMatchedCards([]);
    setFlippedCards([]);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const HandleClick = (card) => {
    // dont flip if the card is alredy flipped, matched
    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      flippedCards.length === 2
    ) {
      return;
    }

    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true };
      } else {
        return c;
      }
    });

    setCards(newCards);

    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    //check for match if twocards flipped
    if (flippedCards.length === 1) {
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];

      if (firstCard.value === card.value) {
        setTimeout(() => {
          setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
          setScore((prev) => prev + 1);
          setCards((prev) =>
            prev.map((c) => {
              if (c.id === card.id || c.id === firstCard.id) {
                return { ...c, isMatched: true };
              } else {
                return c;
              }
            }),
          );
          setIsLocked(false);
          setFlippedCards([]);
        }, 500);
      } else {
        //flip back 1,2 cards

        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => {
              if (c.id === card.id || c.id === firstCard.id) {
                return { ...c, isFlipped: false };
              }
              return c;
            })
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }

      setMoves((prev) => prev + 1);
    }
  };

  const GameEnd = matchedCards.length ===cardValues.length;

  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame} />
      {GameEnd && <WinMessage moves={moves}/>}
      <div className="cards-grid">
        {cards.map((card) => (
          <Cards card={card} onClick={HandleClick} />
        ))}
      </div>
    </div>
  );
}

export default App;

// **********************************************Props******************************************

// import Welcome from "./components/prop";

// function App() {
//   return <Welcome name="Maneesh" />;
// }

// export default App;
