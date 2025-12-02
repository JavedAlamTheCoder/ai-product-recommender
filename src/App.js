import { useState } from "react";
import { products } from "./products";

function App() {
  const [query, setQuery] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAskAI = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, products }),
      });
      const data = await response.json();
    
      setRecommendations(data.recommendations);

    } catch (err) {
      console.error(err);
      alert("Something went wrong with AI request");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h2>AI Product Recommendation</h2>

      <input
        type="text"
        placeholder="Enter your preference…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "300px", padding: "10px" }}
      />
      <button onClick={handleAskAI} style={{ marginLeft: 10, padding: "10px 20px" }}>
        {loading ? "Loading..." : "Ask AI"}
      </button>

      <h3>Recommendations:</h3>

      {Array.isArray(recommendations) && recommendations.length > 0 ? (
      <ul>
        {recommendations.map((item, index) => (

      <li key={index}>
      <strong>{item.name}</strong> — ${item.price}
      </li>

          
        ))}
      </ul>
    ) : (
      <p>No recommendations yet.</p>
    )}
  </div>
);
}

export default App;