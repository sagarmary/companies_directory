import React from "react";

function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">Companies Directory</h1>
      <p className="text-gray-500">Find companies by industry or location</p>
    </nav>
  );
}

export default Navbar;
