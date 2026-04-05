import Recipecard from "../components/Recipecard";

export default function Favourites({favourites}) {
  if(favourites.length === 0){
    return <h1>No Favourites added yet.</h1>
  }
  return (
    <div className="cards-container">
      {favourites.map(recipe => (
  <Recipecard key={recipe.idMeal} id={recipe.idMeal} name={recipe.strMeal} image={recipe.strMealThumb} />
))}
    </div>
  );
}