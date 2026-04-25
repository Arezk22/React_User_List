import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import UserList from "./Components/UserList";

function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="App">
      <UserList />
    </div>
  );
}

export default App;
