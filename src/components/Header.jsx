import React from "react";
import HeaderImg from "../assets/HeaderImg.png";
import "@fontsource/ballet/400.css";
import "@fontsource/aboreto/400.css";
import ContactForm from "../assets/ContactForm.png";

export default function Header() {
  return (
    <div className="min-h-screen w-full bg-black text-white flex items-center justify-center relative overflow-hidden">

      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{
          backgroundImage: `url(${HeaderImg})`,
        }}
      />

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-2 gap-16">

        <div className="flex flex-col justify-center text-center md:text-left">

          <h1
            className="
              font-[Aboreto]
              text-[40px] sm:text-[60px] md:text-[90px] lg:text-[113px]
              text-[#FBF0DA]
              md:mb-40
              
            "
          >
            EMBRACE
          </h1>

          <h2
            className="
              font-[Ballet]
              text-[80px] sm:text-[120px] md:text-[180px] lg:text-[247px]
              text-[#F9F8F6]
              leading-none
            "
          >
            luxury
          </h2>

          <p
            className="
              font-['Raleway']
              text-[12px] sm:text-[14px] md:text-[16px]
              text-white mt-6 md:mt-56
            "
          >
            Own the Night with FashionTV FnB Franchise
          </p>
        </div>

        <div className="flex justify-center md:justify-end">
          <img
            src={ContactForm}
            alt="Contact Form"
            className="w-[260px] sm:w-[350px] md:w-[450px] lg:w-[500px] h-auto"
          />
        </div>

      </div>
    </div>
  );
}
