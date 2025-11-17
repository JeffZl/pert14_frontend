"use client"
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface recipe {
    id: number;
    title: string;
    description: string;
}

const Page = ({ params }: { params: { id: string } }) => {
    const [recipe, setRecipe] = useState<recipe | null>(null)
    const [title, setTitle] = useState("")
    const [Id, setId] = useState("")
    const [description, setDescription] = useState("")

    useEffect(() => {
        const loadRecipe = async () => {
            const res = await fetch(`/api/posts`);
            if (!res.ok) throw new Error("Failed to fetch recipes");
            const recipes: recipe[] = await res.json();
            const found = recipes.find(r => r.id === Number(params.id));
            setRecipe(found || null);
        }
        loadRecipe()
    }, []);


    return (
        <div className="container mt-5">
            <div className="card p-4 shadow-sm">
                <h2 className="mb-3">{recipe?.title}</h2>
                <p className="text-muted">{recipe?.description}</p>
            </div>

            <Link className="btn btn-primary mt-2" href={`/edit/${Id}`}>Edit Food</Link>

            <Link className="btn btn-primary mt-2" href="/">Back</Link>

        </div>
    );
};

export default Page;
