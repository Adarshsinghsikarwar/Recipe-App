import Nav from "./components/Nav";
import Mainrouters from "./routes/Mainrouters";
const App = () => {
  return (
    <div className="p-10 w-full h-screen text-white bg-gray-600 font-thin">
      <Nav />
      <Mainrouters></Mainrouters>
    </div>
  );
};

export default App;
