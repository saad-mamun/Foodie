"use client";

import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PhonePausedIcon from "@mui/icons-material/PhonePaused";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";

import React, { useState } from "react";
import Home from "./home/page";


const Page = () => {

  const [menuOpen, setMenuOpen] = useState(false);


  return (
    <main className="bg-[#F5F5F5] h-screen">
      {/* navigation section */}
      <section className="container mx-auto px-2 md:px-4 py-3 md:py-10  ">
        <nav>
          <ul className="flex flex-row items-center justify-between">
            <li className="text-lg md:text-2xl font-bold tracking-wide text-black">
              <span className="bg-[#39DB4A] px-[6px] md:px-3 py-[2px] md:py-[6px] rounded text-lg md:text-2xl lg:text-3xl ">
                F
              </span>
              OODI
            </li>
            {/* desktop menu */}
            <div className="hidden  md:flex flex-row items-center gap-6 font-medium text-[20px] text-black">
              <li>Home</li>
              <li>Menu</li>
              <li>Services</li>
              <li>Offers</li>
            </div>

            <div className="flex flex-row items-center gap-3 md:gap-5 lg:gap-6 text-[17px] md:text-[20px] font-medium">
              <SearchIcon className="text-black" />
              <div className="relative">
                <ShoppingCartIcon className="text-black" />
                <span className="absolute  bg-[#39DB4A] text-white top-0 right-0 rounded-full px-1 text-xs">
                  9
                </span>
              </div>
              <button className="flex flex-row gap-3 items-center bg-[#39DB4A] px-2 md:px-3 lg:px-4 py-1 md:py-2 lg:py-3 rounded-full">
                <PhonePausedIcon />
                <span>Contact</span>
              </button>
            </div>

            {/* mobile menu */}

            <button className="md:hidden">
              <MenuOpenIcon
                className="text-3xl text-black"
                onClick={() => setMenuOpen(!menuOpen)}
              />
            </button>
            {/* Mobile Menu Dropdown */}
            {menuOpen && (
              <ul className="absolute top-16 left-0 w-full bg-green-500 text-white flex flex-col items-center gap-4 py-4 md:hidden z-10">
                <li className="hover:text-gray-200 cursor-pointer">Home</li>
                <li className="hover:text-gray-200 cursor-pointer">Menu</li>
                <li className="hover:text-gray-200 cursor-pointer">Services</li>
                <li className="hover:text-gray-200 cursor-pointer">Offers</li>
              </ul>
            )}
          </ul>
        </nav>
      </section>
      {/* home section */}
      
      <Home/>
    </main>
  );
};

export default Page;
