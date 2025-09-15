import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { recipecontext } from "../context/RecipeContext";
import { toast } from "react-toastify";

const SingleRecipe = () => {
  const { data, setdata } = useContext(recipecontext);
  const navigate = useNavigate();
  const { id } = useParams(); // ✅ fixed
  const recipe = data.find((recipe) => recipe.id == id);

  const {
    register,
    handleSubmit,
    formState: { errors }, // ✅ added errors
  } = useForm({
    defaultValues: {
      recipeTitle: recipe?.recipeTitle,
      Image: recipe?.Image,
      chefName: recipe?.chefName,
      Description: recipe?.Description,
      Instructions: recipe?.Instructions,
      Ingredients: recipe?.Ingredients,
    },
  });

  const submitHandler = (recipe) => {
    const index = data.findIndex((r) => r.id == id); // ✅ fixed
    const copydata = [...data];
    copydata[index] = { ...copydata[index], ...recipe };
    localStorage.setItem("recipe", JSON.stringify(copydata));
    setdata(copydata);
    toast.success("Recipe has been updated");
  };

  const deleteHandler = () => {
    const filterdata = data.filter((r) => r.id != id);
    localStorage.setItem("recipe", JSON.stringify(filterdata));
    setdata(filterdata);
    toast.success("Recipe deleted");
    navigate("/recipe");
  };
  const [favoriate, setfavoriate] = useState(
    JSON.parse(localStorage.getItem("fav")) || []
  );
  const favHandler = () => {
    const copyfav = [...favoriate];
    copyfav.push(recipe);
    setfavoriate(copyfav);
    localStorage.setItem("fav", JSON.stringify(copyfav));
  };
  const unfavHandler = () => {
    const filterfav = favoriate.filter((f) => f.id != recipe?.id);
    setfavoriate(filterfav);
    localStorage.setItem("fav", JSON.stringify(filterfav));
  };

  useEffect(() => {
    console.log("SingleRecipe.jsx mounted");
    return () => {
      console.log("SingleRecipe.jsx unMounted");
    };
  }, [favoriate]);

  return recipe ? (
    <div className="w-full flex">
      <div className="relative left w-1/2 p-2">
        {favoriate.find((f) => f.id === recipe.id) ? (
          <i
            onClick={unfavHandler}
            className="absolute right-[5%] text-3xl text-red-400 ri-heart-fill"
          ></i>
        ) : (
          <i
            onClick={favHandler}
            className="absolute right-[5%] text-3xl text-red-400 ri-heart-line"
          ></i>
        )}

        <h1 className="text-5xl font-black">{recipe.recipeTitle}</h1>
        <img className="h-[20vh]" src={recipe.Image} alt="" />
        <h1>{recipe.chefName}</h1>
        <p>{recipe.Description}</p>
      </div>

      <form
        onSubmit={handleSubmit(submitHandler)}
        className="flex flex-col gap-4 p-6 max-w-lg mx-auto shadow-lg rounded-2xl border border-green-200"
      >
        {/* Image URL */}
        <input
          {...register("Image", {
            required: "Image url is required",
          })}
          className="block w-full border border-green-300 focus:ring-2 focus:ring-green-500 rounded-lg p-2 "
          type="url"
          placeholder="Enter image URL"
        />
        {errors.Image && (
          <small className="text-red-400">{errors.Image.message}</small>
        )}

        {/* Title */}
        <input
          {...register("recipeTitle", {
            required: "Recipe is required",
            minLength: {
              value: 3,
              message: "Recipe Title name must be at least 3 characters",
            },
          })}
          className="block w-full border border-green-300 focus:ring-2 focus:ring-green-500 rounded-lg p-2 "
          type="text"
          placeholder="Enter recipe title"
        />
        {errors.recipeTitle && (
          <small className="text-red-400">{errors.recipeTitle.message}</small>
        )}

        {/* Chef Name */}
        <input
          {...register("chefName", {
            required: "ChefName is required",
            minLength: {
              value: 3,
              message: "Chef name must be at least 3 characters",
            },
          })}
          className="block w-full border border-green-300 focus:ring-2 focus:ring-green-500 rounded-lg p-2 "
          type="text"
          placeholder="Enter chef name"
        />
        {errors.chefName && (
          <small className="text-red-400">{errors.chefName.message}</small>
        )}

        {/* Description */}
        <textarea
          {...register("Description", {
            required: "Description is required",
            minLength: {
              value: 10,
              message: "Description must be at least 10 characters",
            },
          })}
          className="block w-full border border-green-300 focus:ring-2 focus:ring-green-500 rounded-lg p-2 "
          placeholder="Enter short description"
          rows="3"
        />
        {errors.Description && (
          <small className="text-red-400">{errors.Description.message}</small>
        )}

        {/* Ingredients */}
        <textarea
          {...register("Ingredients", {
            required: "Ingredients is required",
            minLength: {
              value: 3,
              message: "Ingredients must be at least 3 characters",
            },
          })}
          className="block w-full border border-green-300 focus:ring-2 focus:ring-green-500 rounded-lg p-2 "
          placeholder="Enter ingredients (comma separated)"
          rows="3"
        />
        {errors.Ingredients && (
          <small className="text-red-400">{errors.Ingredients.message}</small>
        )}

        {/* Instructions */}
        <textarea
          {...register("Instructions", {
            required: "Instruction is required",
            minLength: {
              value: 10,
              message: "Instruction must be at least 10 characters",
            },
          })}
          className="block w-full border border-green-300 focus:ring-2 focus:ring-green-500 rounded-lg p-2"
          placeholder="Enter instructions"
          rows="4"
        />
        {errors.Instructions && (
          <small className="text-red-400">{errors.Instructions.message}</small>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="bg-green-600 text-white py-2 px-4 rounded-lg shadow hover:bg-green-700 transition"
        >
          Update Recipe
        </button>

        {/* ✅ fixed delete button type */}
        <button
          onClick={deleteHandler}
          type="button"
          className="bg-red-600 text-white py-2 px-4 rounded-lg shadow hover:bg-red-700 transition"
        >
          Delete Recipe
        </button>
      </form>
    </div>
  ) : (
    "Loading"
  );
};

export default SingleRecipe;
