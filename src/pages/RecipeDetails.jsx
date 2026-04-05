import { useParams } from "react-router-dom";
import Button from "../components/Button";
import { useState } from "react";
import { useEffect } from "react";


export default function RecipeDetails({ favourites, setFavourites }) {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const isFavourite = recipe ? favourites.some(f => f.idMeal === recipe.idMeal) : false;
  
  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await res.json();
        if (data.meals) {
          setRecipe(data.meals[0]);
        } else {
          setRecipe(null);
        }
      } catch (error) {
        console.error("Error fetching recipe:", error);
        setRecipe(null);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (!recipe) return <h2>Recipe not found</h2>;

  const handleAddFavourites = () => {
    const exists = favourites.some(f => f.idMeal === recipe.idMeal);
    if (!exists) {
      setFavourites(prev => [...prev, recipe]);
      alert("Added to Favourites!");
    } else {
      alert("Already in Favourites");
    }
  };
  return (
    <div className="recipe-details">
      <h1>{recipe.strMeal}</h1>
      <img src={recipe.strMealThumb} alt={recipe.strMeal}/>
      <h3>Category</h3>
      <p className="recipe-category">{recipe.strCategory}</p>
      <h3>Instructions</h3>
      <ul>
      {recipe.strInstructions.split('. ').map((step, index) => (
          step.trim() !== "" && <li key={index}>{step.trim()}.</li>))}</ul>
      <Button text={isFavourite ? "Already in Favourites" : "Add to Favourites"} onClick={handleAddFavourites} disabled={isFavourite}/>
    </div>
  );
}