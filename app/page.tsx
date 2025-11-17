"use client"
import Link from "next/link"
import styles from "./page.module.css"
import { useEffect, useState } from "react"
import RecipeItem from "@/components/FoodItem";

interface recipe {
  id: number;
  title: string;
  description: string;
}

export default function Home() {
  const [recipes, setRecipes] = useState<recipe[]>([])
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)

  const fetchRecipes = async () => {
    const res = await fetch("/api/posts");
    const data = await res.json();
    setRecipes(data);
  };

  useEffect(() => {
    fetchRecipes()
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });

    const newRecipe = await res.json();
    setRecipes([...recipes, newRecipe]);

    setTitle("");
    setDescription("");
  };

  const deleteRecipe = async (id: number) => {
    await fetch("/api/posts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    setRecipes(recipes.filter((r) => r.id !== id));
  };
  
  return (
    <div className={styles.home}>
      <h1>Jeffly - 535240091</h1>
      <p>Food List</p>
      <form onSubmit={handleSubmit} className="card p-4">
        {/* title */}
        <label>Food Title</label>
        <input
          type="text"
          placeholder="Masukkan Nama Makanan"
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        {/* resep */}
        <label className="mt-3">Food Description</label>
        <textarea
          className="form-control"
          placeholder="Masukkan Deskripsi Makanan"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      
        <button type="submit" className="btn btn-primary w-100 mt-3">
          Add Food
        </button>
      </form>

      <div className="list-group mt-3">
        {recipes.map((recipe) => (
          <RecipeItem key={recipe.id} {...recipe} deleteRecipe={() => deleteRecipe(recipe.id)} />
        ))}

        {recipes.length === 0 && (
          <p className="text-center mt-3">No food yet.</p>
        )}
      </div>
    </div>
  )
}
