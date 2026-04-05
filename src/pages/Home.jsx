import Recipecard from "../components/Recipecard";
import { Searchbar } from "../components/Searchbar";
import { useState } from "react";
import { useEffect } from "react";



export default function Home(){
    const [recipes, setRecipes] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
   useEffect(() => {
   fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
   .then(res => res.json())
   .then(data => setRecipes(data.meals || []))
   
   })


return(
    <div className="home-container">
            <Searchbar value={searchTerm} onChange={setSearchTerm}/>
    <div className="cards-container">
        {recipes.filter(recipe => recipe.strMeal.toLowerCase().includes(searchTerm.toLowerCase()))
            .map(recipe => <Recipecard key={recipe.idMeal} id={recipe.idMeal} name={recipe.strMeal} image={recipe.strMealThumb} />)}
    </div>
    </div>
);
}