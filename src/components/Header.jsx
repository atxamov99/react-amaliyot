import React from "react";
import Img from "../assets/img.jpg";

import { CiSearch } from "react-icons/ci";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FaRegCircleUser } from "react-icons/fa6";

const Header = () => {

  return (
    <header>
      <div className="flex justify-between items-center text-3xl max-w-[1500px] mx-auto p-4">
        <CiSearch />
        <h2>Avion</h2>
        <div className="flex gap-5">
          <AiOutlineShoppingCart />
          <FaRegCircleUser />
        </div>
      </div>
      <div className="bg-gray-200 h-[1px] w-full max-w-[1500px] mx-auto"></div>

      <div className="flex justify-around items-center">
        <ul className="flex gap-5">
          <li className="text-[#726E8D] hover:text-black cursor-pointer transition-colors">Plant pots</li>
          <li className="text-[#726E8D] hover:text-black cursor-pointer transition-colors">Ceramics</li>
          <li className="text-[#726E8D] hover:text-black cursor-pointer transition-colors">Tables</li>
          <li className="text-[#726E8D] hover:text-black cursor-pointer transition-colors">Chairs</li>
          <li className="text-[#726E8D] hover:text-black cursor-pointer transition-colors">Crockery</li>
          <li className="text-[#726E8D] hover:text-black cursor-pointer transition-colors">Tableware</li>
          <li className="text-[#726E8D] hover:text-black cursor-pointer transition-colors">Cutlery</li>
        </ul>
      </div>

      <div className="flex justify-center items-center mt-[100px]">
        <div className="bg-[#2A254B] p-5 text-white">
          <h2>The furniture brand for the future, with timeless designs</h2>
          <button className="bg-[#F9F9F926] p-3 mt-[40px]">
            View collection
          </button>
          <p className="text-[#FFFFFF] mt-[200px]">
            A new era in eco friendly furniture with Avelon, the French luxury
            retail brand <br />
            with nice fonts, tasteful colors and a beautiful way to display
            things digitally <br />
            using modern web technologies.
          </p>
        </div>
        <div className="">
          <img src={Img} alt="Furniture" className="w-[339px]" />
        </div>
      </div>

    </header>
  );
};

export default Header;
