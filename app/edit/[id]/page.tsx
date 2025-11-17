"use client"
import Link from "next/link"
import styles from "@/app/page.module.css"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation";

interface recipe {
  id: number;
  title: string;
  description: string;
}

export default function Home({ params }: { params: { id : string }}) {
  const [recipes, setRecipes] = useState<recipe>(null)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [isLoaded, setIsLoaded] = useState(false)
  const [globalId, setGlobalId] = useState("")
  const router = useRouter()

  useEffect(() => {
    const getData = async () => {
        const res = await fetch("/api/posts")
        if (!res.ok) throw new Error("Failed to fetch recipes")
        const data: recipe[] = await res.json()
        const found = data.find(r => r.id === Number(params.id))
        if (found) {
          setRecipes(found)
          setTitle(found.title)
          setDescription(found.description)
        }
    }
    getData()
  }, []);



  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedList = recipes.map((r) =>
      r.id === globalId ? { ...r, title, description } : r
    );

    localStorage.setItem("recipes", JSON.stringify(updatedList));
    alert("Recipe Updated!");
    router.push("/")
  };

  
  return (
    <div className={styles.home}>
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
          Update Food
        </button>
      </form>
    </div>
  )
}
