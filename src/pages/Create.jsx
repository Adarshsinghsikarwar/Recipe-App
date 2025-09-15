import { nanoid } from "nanoid";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { recipecontext } from "../context/RecipeContext";
import { toast } from "react-toastify";

const Create = () => {
  const { data, setdata } = useContext(recipecontext);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submitHandler = (recipe) => {
    recipe.id = nanoid();
    const copydata = [...data];
    copydata.push(recipe);
    setdata(copydata);
    localStorage.setItem("recipe", JSON.stringify(copydata));
    toast.success("New Recipe has been created");
    reset();
    navigate("/recipe");
  };
  return (
    <div className="px-20 py-10 w-full h-screen ">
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
          Submit Recipe
        </button>
      </form>
    </div>
  );
};

export default Create;
