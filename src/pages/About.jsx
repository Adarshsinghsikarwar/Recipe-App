import React from "react";

const About = () => {
  return (
     <div className="max-w-4xl mx-auto p-8 text-center bg-amber-100">
      {/* Food Image */}
      <img
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
        alt="Delicious food"
        className="w-full h-64 object-cover rounded-2xl shadow-lg mb-6"
      />

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-4">About Recipe App</h1>

      {/* Intro Text */}
      <p className="text-gray-700 mb-6">
        Welcome to <span className="font-semibold">Recipe App</span> – your
        personal cooking companion! Discover easy-to-follow recipes, step-by-step
        instructions, and inspiration to make cooking simple and enjoyable. From
        quick snacks to festive meals, we’ve got you covered.
      </p>

      {/* Features */}
      <h2 className="text-2xl font-semibold mb-2">✨ Features</h2>
      <ul className="text-left list-disc list-inside text-gray-700 mb-6">
        <li>🔍 Search recipes by name or ingredients</li>
        <li>📂 Browse by categories like Breakfast, Lunch & Desserts</li>
        <li>❤️ Save your favorite recipes</li>
        <li>📝 Add and share your own recipes</li>
        <li>🌍 Discover cuisines from around the world</li>
      </ul>

      {/* Closing */}
      <p className="text-gray-700">
        With Recipe App, cooking becomes easier, smarter, and more enjoyable.
        Your next delicious meal is just a click away!
      </p>
    </div>
  );
};

export default About;
