import { Route, Routes } from "react-router-dom";
import About from "../pages/About";
import Favoirate from "../pages/Favoirate";
import Home from "../pages/Home";
import Recipes from "../pages/Recipes";
import PageNotFound from "../pages/PageNotFound";
import Create from "../pages/Create";
import SingleRecipe from "../pages/SingleRecipe";

const Mainrouters = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/recipe" element={<Recipes />} />
        <Route path="/recipe/details/:id" element={<SingleRecipe />} />
        <Route path="/recipe-create" element={<Create />} />
        <Route path="/fav" element={<Favoirate />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  );
};

export default Mainrouters;
