import "../App.css";
import reactLogo from "../assets/react.svg";
import { useState } from "react";

function Welcome(props) {
  const [text, setText] = useState("Welcome");

  const buttonChange = () => {
    setText("Learning React is fun");
  };

  return (
    <div className="App">
      <div className="card">
        <img src={reactLogo} className="logo neon-logo" alt="logo" />
        <h1>Welcome {props.name}</h1>
      </div>

      <button onClick={buttonChange}>{text}</button>
    </div>
  );
}

export default Welcome;
