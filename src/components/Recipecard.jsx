import { Link } from "react-router-dom";
import Button from "./Button";

export default function Recipecard({image, name, id}){
    return (
        <div className="recipe-card">
            <img src={image} alt={name} />
            <h3>{name}</h3>
           <Link to={`/recipe/${id}`}> <Button text="View Recipe"/> </Link>

            
        </div>
    )
}