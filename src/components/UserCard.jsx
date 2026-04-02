import { useState } from "react";

export default function UserCard({ title, image, description }) {
    const [visible, setVisible] = useState(true);

    return (
        <div style={{ maxWidth: 320, margin: "2rem auto" }}>
            {visible && (
                <div style={{
                    border: "1px solid #ddd",
                    borderRadius: 12,
                    overflow: "hidden",
                    marginBottom: 12,
                }}>
                    <img
                        src={image}
                        alt={title}
                        style={{ width: "100%", height: 200, objectFit: "cover" }}
                    />
                    <div style={{ padding: "1rem" }}>
                        <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 8 }}>
                            {title}
                        </h2>
                        <p style={{ color: "#666", lineHeight: 1.6 }}>
                            {description}
                        </p>
                    </div>
                </div>
            )}

            <button
                onClick={() => setVisible(!visible)}
                style={{ width: "100%", padding: "10px 0", fontSize: 15 }}
            >
                {visible ? "დამალვა" : `${title}-ის ჩვენება`}
            </button>
        </div>
    );
}