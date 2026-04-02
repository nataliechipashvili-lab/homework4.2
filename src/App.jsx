import { useState } from "react";
import './App.css';
import TodoApp from './components/TodoApp';
import Counter from "./components/Counter";
import UserCard from "./components/UserCard";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div style={{
      minHeight: "100dvh",
      margin: 0,
      background: dark ? "#1a1a1a" : "#ffffff",
      color: dark ? "#ffffff" : "#1a1a1a",
      transition: "background 0.3s, color 0.3s",
    }}>
      <div style={{ display: "flex", justifyContent: "flex-end", padding: "1rem" }}>
        <button onClick={() => setDark(!dark)}>
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      <TodoApp dark={dark} />
      <Counter />
      <UserCard
        title="მთები"
        image="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006.jpg/1280px-Everest_North_Face_toward_Base_Camp_Tibet_Luca_Galuzzi_2006.jpg"
        description="მთები ბუნების ერთ-ერთი ყველაზე ულამაზესი ნაწილია."
      />
    </div>

  );
}

export default App;