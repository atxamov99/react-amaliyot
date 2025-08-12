import React from "react";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaSkype, FaTwitter, FaPinterestP } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#2A254B] text-white py-10">
      <div className="container mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          <div>
            <h3 className="mb-4 font-medium">Menu</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>New arrivals</li>
              <li>Best sellers</li>
              <li>Recently viewed</li>
              <li>Popular this week</li>
              <li>All products</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-medium">Categories</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Crockery</li>
              <li>Furniture</li>
              <li>Homeware</li>
              <li>Plant pots</li>
              <li>Chairs</li>
              <li>Crockery</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-medium">Our company</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>About us</li>
              <li>Vacancies</li>
              <li>Contact us</li>
              <li>Privacy</li>
              <li>Returns policy</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-medium">Join our mailing list</h3>
            <div className="flex">
              <input
                type="email"
                placeholder="your@email.com"
                className="px-4 py-2 w-full bg-[#4A4566] text-sm text-gray-200 placeholder-gray-400 outline-none"
              />
              <button className="bg-white text-[#2A254B] w-[150px] h-[50px] px-4 py-2 text-sm hover:bg-gray-100">
                Sign up
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">Copyright 2022 Avion LTD</p>

          <div className="flex gap-4 text-lg text-gray-300">
            <FaLinkedinIn className="hover:text-white cursor-pointer" />
            <FaFacebookF className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
            <FaSkype className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaPinterestP className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
