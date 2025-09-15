import { NavLink } from "react-router-dom";
const Nav = () => {
  return (
    <div className="flex justify-center gap-x-10">
      <NavLink className={(e) => (e.isActive ? "text-red-300" : "")} to="/">
        Home
      </NavLink>
      <NavLink
        className={(e) => (e.isActive ? "text-red-300" : "")}
        to="/about"
      >
        About
      </NavLink>
      <NavLink className={(e) => (e.isActive ? "text-red-300" : "")} to="/fav">
        Favoirate
      </NavLink>
      <NavLink
        className={(e) => (e.isActive ? "text-red-300" : "")}
        to="/recipe-create"
      >
        Create Recipe
      </NavLink>
      <NavLink
        className={(e) => (e.isActive ? "text-red-300" : "")}
        to="/recipe"
      >
        Recipe
      </NavLink>
    </div>
  );
};

export default Nav;
