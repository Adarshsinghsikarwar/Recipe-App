import { Link } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  const { id, Image, recipeTitle, chefName, Description } = recipe;

  return (
    <Link
      to={`/recipe/details/${id}`}
      className="duration-150 hover:scale-105 mr-3 mb-4 block w-[23vw] rounded overflow-hidden shadow"
    >
      <img className="object-cover w-full h-[20vh]" src={Image} alt={recipeTitle} />
      <h1 className="px-2 mt-2 font-black">{recipeTitle}</h1>
      <small className="px-2 text-red-400">{chefName}</small>
      <p className="px-2 pb-3">
        {Description ? Description.slice(0, 100) : "No description available"}...{" "}
        <small className="text-blue-400">more</small>
      </p>
    </Link>
  );
};

export default RecipeCard;
