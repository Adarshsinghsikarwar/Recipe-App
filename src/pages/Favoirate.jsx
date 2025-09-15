import RecipeCard from "../components/RecipeCard";
const Favoirate = () => {
  const favoriate = JSON.parse(localStorage.getItem("fav")) || [];

  const renderfavoriate = favoriate.map((recipe) => {
    return <RecipeCard key={recipe.id} recipe={recipe} />;
  });
  return <div className="flex flex-wrap">
    {favoriate.length > 0 ? renderfavoriate : "No favoriate Recipe"}
  </div>;
};

export default Favoirate;
