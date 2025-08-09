import React, { useState } from "react";
import Img from "../assets/img.jpg";

import { CiSearch } from "react-icons/ci";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FaRegCircleUser } from "react-icons/fa6";

const Header = () => {
  const [cartCount, setCartCount] = useState(0);
  const [price, setPrice] = useState(0);
  let total = 250;

  const handleAddToCart = () => {
    setCartCount(cartCount + 1);
    setPrice(total * cartCount);
    setPrice(price < total);
  };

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

      <div className="flex justify-center items-center">
        <div className="text-black">
          <h1>The Dandy Chair</h1>
          <p className="text-[#A8A8A8]">Price: ${price}</p>

          <div className="flex justify-around items-center">
            <button onClick={() => setCartCount(cartCount - 1)}>-</button>
            <span>{cartCount}</span>
            <button onClick={handleAddToCart}>+</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
