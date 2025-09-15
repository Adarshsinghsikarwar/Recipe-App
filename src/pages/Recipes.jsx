import { useContext } from "react";
import RecipeCard from "../components/RecipeCard";
import { recipecontext } from "../context/RecipeContext";

const Recipes = () => {
  const { data } = useContext(recipecontext);

  const renderRecipe = data.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ));

  return (
    <div className="flex flex-wrap">
      {data.length > 0 ? renderRecipe : "No recipe found"}
    </div>
  );
};

export default Recipes;
