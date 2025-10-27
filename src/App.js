import React, { useState } from "react";
import "./App.css";

function App() {
  const [categories, setCategories] = useState([
    {
      name: "Task Completion",
      scores: [
        { name: "Purna", points: 85 },
        { name: "Ravi", points: 78 },
      ],
    },
    {
      name: "Coding Streak",
      scores: [
        { name: "Purna", points: 12 },
        { name: "Anjali", points: 8 },
      ],
    },
  ]);

  const [newCategory, setNewCategory] = useState("");

  const handleAddCategory = () => {
    if (newCategory.trim() === "") return;
    setCategories([...categories, { name: newCategory, scores: [] }]);
    setNewCategory("");
  };

  return (
    <div className="app">
      <header>
        <h1>🏆 Leaderboard App</h1>
      </header>

      <div className="overview">
        <h2>📊 Overview</h2>
        <p>Total Categories: {categories.length}</p>
        <p>
          Total Participants:{" "}
          {categories.reduce((acc, c) => acc + c.scores.length, 0)}
        </p>
      </div>

      <div className="categories">
        {categories.map((cat, index) => (
          <div key={index} className="card">
            <h3>{cat.name}</h3>
            <ul>
              {cat.scores.map((user, i) => (
                <li key={i}>
                  {i + 1}. {user.name} — {user.points} pts
                </li>
              ))}
              {cat.scores.length === 0 && <li>No data yet</li>}
            </ul>
          </div>
        ))}
      </div>

      <div className="add-category">
        <input
          type="text"
          placeholder="Add new category"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
        />
        <button onClick={handleAddCategory}>➕ Add</button>
      </div>
    </div>
  );
}

export default App;
