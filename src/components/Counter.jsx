import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="count" style={{ textAlign: "center", marginTop: "4rem" }}>
            <h1 style={{ fontSize: 64, fontWeight: 500, marginBottom: "2rem" }}>
                {count}
            </h1>

            <div className="decreasement-increasement" style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                <button
                    onClick={() => setCount(count - 1)}
                    style={{ padding: "10px 28px", fontSize: 18 }}
                >
                    Decrease
                </button>

                <button
                    onClick={() => setCount(count + 1)}
                    style={{ padding: "10px 28px", fontSize: 18 }}
                >
                    Increase
                </button>
            </div>
        </div>
    );
}