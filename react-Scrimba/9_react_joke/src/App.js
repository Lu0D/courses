import React from "react";
import Joke from "./Joke";
import jokesData from "./jokesData";

export default function App() {
  const jokeElements = jokesData.map((joke) => {
    return <Joke setup={joke.questions} punchline={joke.punchline} />;
  });
  return <div>{jokeElements}</div>;
}

// export default function App() {
//   const colors = [
//     <h3>Red</h3>,
//     <h3>Orange</h3>,
//     <h3>Yellow</h3>,
//     <h3>Green</h3>,
//     <h3>Blue</h3>,
//     <h3>Indigo</h3>,
//     <h3>Violet</h3>,
//   ];
//   return <div>{colors}</div>;
// }
