import React from "react";
import LogoImg from "../assets/LogoImg.png";
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-black text-white w-full py-14 px-6 sm:px-12 lg:px-20">

      <div className="flex flex-col items-center lg:flex-row lg:items-start justify-between gap-10 w-full max-w-[1400px] mx-auto">

        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
          
          <img 
            src={LogoImg} 
            alt="LogoImg" 
            className="w-[150px] sm:w-[180px] lg:w-[220px]"
          />

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 mt-2 text-[#B3B3B3]">

            <div className="flex items-center gap-1 text-[13px] sm:text-[14px] cursor-pointer hover:text-white transition">
              <FaPhoneAlt className="text-orange-300 text-[18px]" />
              <span style={{ fontFamily: "Helvetica Neue" }}>7873566666</span>
            </div>

            <div className="flex items-center gap-1 text-[13px] sm:text-[14px] cursor-pointer hover:text-white transition">
              <MdEmail className="text-orange-300 text-[20px]" />
              <span style={{ fontFamily: "Helvetica Neue" }}>enquiry@ftv.ind.in</span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 sm:gap-5">
          {[FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaWhatsapp].map((Icon, index) => (
            <div
              key={index}
              className="w-[40px] h-[40px] sm:w-[45px] sm:h-[45px] flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110"
            >
              <Icon className="text-orange-300 text-[18px]" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center px-4">
        <p
          className="text-[10px] sm:text-[12px] opacity-60 tracking-[0.05em]"
          style={{ fontFamily: "Helvetica Neue" }}
        >
          Copyright © 2025 FTV LICENSE. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
