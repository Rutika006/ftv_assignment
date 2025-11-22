import React, { useState } from "react";
import AboutImg from "../assets/AboutImg.jpg";
import "@fontsource/ballet/400.css";

import UsImg from "../assets/UsImg.png";
import Group1 from "../assets/Group1.png";
import Group2 from "../assets/Group2.png";
import Group3 from "../assets/Group3.png";
import Group4 from "../assets/Group4.png";

const About = () => {
  const [index, setIndex] = useState(0);

  const features = [
    { img: Group1 },
    { img: Group2 },
    { img: Group3 },
    { img: Group4 },
  ];

  const prev = () => setIndex(index === 0 ? features.length - 1 : index - 1);
  const next = () => setIndex(index === features.length - 1 ? 0 : index + 1);

  return (
    <div className="w-full bg-[#181C2D] text-white">

      <div className="w-full px-5 sm:px-8 md:px-20 py-12 md:py-20 flex flex-col md:flex-row justify-between gap-10 sm:gap-12">

        <div className="relative w-fit flex justify-center md:block mx-auto md:mx-0">
          <h1 className="text-[38px] sm:text-[55px] md:text-[70px] font-light tracking-wide text-center md:text-left">
            ABOUT
          </h1>

          <img
            src={UsImg}
            alt="us-text"
            className="
              absolute w-[100px] sm:w-[150px] md:w-[220px]
              left-1/2 md:left-[54%]
              -translate-x-[40%] md:translate-x-0
              top-[8px] sm:top-[2px] pointer-events-none
            "
          />
        </div>

        <p className="text-sm sm:text-[15px] md:text-base leading-relaxed max-w-xl text-center md:text-left mx-auto md:mx-0 tracking-wide opacity-90">
          FashionTV, world’s largest fashion & lifestyle media seamlessly blends
          style, music, nightlife, and premium liquor. This franchise opportunity 
          lets you bring the FashionTV luxury lifestyle to your city.
        </p>
      </div>

      <div className="w-full h-[35vh] sm:h-[50vh] md:h-[70vh] overflow-hidden">
        <img
          src={AboutImg}
          alt="about"
          className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="py-12 px-6 md:px-20 flex flex-col items-center">

        <div className="hidden md:flex justify-center gap-14 lg:gap-20 items-center">
          {features.map((item, i) => (
            <img
              key={i}
              src={item.img}
              alt={`feature-${i}`}
              className="w-[150px] lg:w-[200px] h-auto opacity-85 transition duration-300 hover:scale-105"
            />
          ))}
        </div>

        <div className="md:hidden text-center">
          <img
            src={features[index].img}
            alt={`feature-${index}`}
            className="w-[100px] sm:w-[120px] h-auto mx-auto opacity-85 transition duration-300"
          />

          <div className="flex justify-center gap-6 mt-4">
            <button onClick={prev} className="border px-3 py-1 rounded-lg">
              {"<"}
            </button>
            <span className="text-sm tracking-wide">{index + 1} / {features.length}</span>
            <button onClick={next} className="border px-3 py-1 rounded-lg">
              {">"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
