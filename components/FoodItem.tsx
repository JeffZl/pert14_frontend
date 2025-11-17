import Link from "next/link";

interface recipe {
    id: number;
    title: string;
    description: string;
    deleteRecipe: () => Promise<void>;
}


const RecipeItem = ({ id, title, description, deleteRecipe }: recipe) => {
    return (
        <div key={id} className="list-group-item d-flex justify-content-center align-items-center flex-column mt-3">
            <Link href={`/food/${id}`}>
                <div>
                    <h5>{title}</h5>
                </div>
            </Link>
                <button
                    className="btn btn-danger btn-sm h-50 align-self-center"
                    onClick={deleteRecipe}
                >
                    Delete
                </button>
        </div>
    )
}
export default RecipeItem