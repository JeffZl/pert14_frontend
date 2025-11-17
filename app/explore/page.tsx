"use client";

import { useState, useEffect } from "react";

export default function RandomFoodPage() {
  const [food, setFood] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/food");
      const data = await res.json();
      setFood(data.food);
    }
    load();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Random Food</h1>

      {!food && <p>Loading...</p>}

      {food && (
        <div style={{ marginTop: 20 }}>
          <h2>{food.food_name}</h2>
          <p>{food.food_description}</p>
        </div>
      )}
    </div>
  );
}
