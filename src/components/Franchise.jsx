import React, { useState } from "react";
import Franchise1 from "../assets/Franchise1.png";
import Franchise2 from "../assets/Franchise2.png";
import Franchise3 from "../assets/Franchise3.png";

export default function Franchise() {
  const [active, setActive] = useState(null);

  const items = [
    { img: Franchise2, title: "F LOUNGE" },
    { img: Franchise1, title: "F BAR" },
    { img: Franchise3, title: "F NITECLUB" },
  ];

  return (
    <div className="min-h-screen bg-[#FBF0DA] flex flex-col items-center py-16 sm:py-24 px-5 sm:px-7">

      <div className="flex flex-col md:flex-row justify-between items-center md:items-start max-w-[1200px] w-full gap-12 md:gap-20 mb-16 md:mb-24">

        <div className="flex flex-col text-center md:text-left w-full max-w-[450px]">
          <p className="text-red-600 font-helvetica font-semibold text-[20px] sm:text-[22px] md:text-[24px] leading-[100%]">
            Foods and <br className="hidden md:block" /> Beverages
          </p>

          <h1 className="font-ahganirya text-[50px] sm:text-[70px] md:text-[90px] leading-[100%] tracking-[-0.04em] mt-4">
            franchise
          </h1>
        </div>

        <div className="text-gray-800 text-center md:text-left md:w-[50%]">
          <p className="font-helvetica font-medium text-[14px] sm:text-[15px] md:text-[16px] leading-[140%]">
            The Nightlife & Liquor Industry has massive potential in Urban metros &
            tourist hubs with a rising demand for immersive experiences. Emerge from
            the 30 Billion USD+ Global Market, expanding at a CAGR of{" "}
            <span className="font-bold">5.6%</span> with{" "}
            <span className="font-bold">FashionTV FnB Franchise.</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:flex gap-6 justify-center items-center transition-all duration-300">
        {items.map((item, index) => (
          <div
            key={index}
            className={`
              relative w-[280px] sm:w-[300px] md:w-[320px]
              h-[420px] sm:h-[450px] md:h-[480px] rounded-xl overflow-hidden bg-black
              transition-all duration-500 cursor-pointer
              ${active !== null && active !== index ? "md:opacity-40 md:scale-95" : "md:scale-110 md:z-30"}
            `}
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover"
            />

            <p className="absolute bottom-6 w-full text-center font-aboreto
              text-[30px] sm:text-[34px] md:text-[36px]
              bg-gradient-to-r from-white via-[#F3C9AD] via-[#987D6F] to-[#624D41]
              text-transparent bg-clip-text z-50">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
