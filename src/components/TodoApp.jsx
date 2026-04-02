import { useState } from "react";

export default function TodoApp({ dark }) {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState("");

    const addTodo = () => {
        if (!input.trim()) return;
        setTodos([...todos, { id: Date.now(), text: input }]);
        setInput("");
    };

    return (
        <div style={{ maxWidth: 480, margin: "2rem auto", padding: "0 1rem" }}>
            <div style={{ display: "flex", gap: 8, marginBottom: "1.5rem" }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addTodo()}
                    placeholder="ჩაწერე რამე..."
                    style={{
                        flex: 1,
                        padding: "8px 12px",
                        fontSize: 15,
                        background: dark ? "#2a2a2a" : "#ffffff",
                        color: dark ? "#ffffff" : "#1a1a1a",
                        border: dark ? "1px solid #555" : "1px solid #ddd",
                        borderRadius: 8,
                    }}
                />
                <button onClick={addTodo} style={{ padding: "8px 16px" }}>
                    დამატება
                </button>
            </div>

            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {todos.map((todo) => (
                    <li key={todo.id} style={{
                        padding: "10px 14px",
                        marginBottom: 8,
                        border: dark ? "1px solid #555" : "1px solid #ddd",
                        borderRadius: 8,
                        background: dark ? "#2a2a2a" : "#f9f9f9",
                        color: dark ? "#ffffff" : "#1a1a1a",
                    }}>
                        {todo.text}
                    </li>
                ))}
            </ul>
        </div>
    );
}