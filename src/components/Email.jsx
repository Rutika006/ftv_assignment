import React from "react";
import EmailBg from "../assets/EmailBg.png";

const Email = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center">

      <img
        src={EmailBg}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="relative z-10 flex flex-col items-center text-center px-4 w-full">

        <div className="relative w-[160px] sm:w-[220px] md:w-[260px] h-[90px] sm:h-[110px] md:h-[130px] mt-20 sm:mt-24 md:mt-28">

          <span
            className="absolute"
            style={{
              left: "1px",
              top: "0px",
              fontFamily: "Helvetica Neue",
              fontWeight: 300,
              fontSize: "35px",
              color: "#D51515",
            }}
          >
            BE
          </span>

          <span
            className="absolute "
            style={{
              left: "25px",
              top: "30px",
              fontFamily: "Helvetica Neue",
              fontWeight: 900,
              fontSize: "40px",
              color: "#D51515",
            }}
          >
            PART
          </span>

          <span
            className="absolute"
            style={{
              left: "78px",
              top: "70px",
              fontFamily: "Helvetica Neue",
              fontWeight: 300,
              fontSize: "35px",
              color: "#D51515",
            }}
          >
            OF THE
          </span>
        </div>

        <h1
          style={{
            fontFamily: "Ballet",
            fontSize: "120px",
            lineHeight: "100%",
            color: "#FBF0DA",
          }}
          className="mt-4 sm:mt-6 leading-none text-[80px] sm:text-[140px] md:text-[200px]"
        >
          change
        </h1>

        <p
          className="text-white max-w-[330px] sm:max-w-[420px] md:max-w-[500px] mt-8 sm:mt-10 text-[11px] sm:text-[12px] md:text-[14px] leading-[150%]"
          style={{
            fontFamily: "Aeonik TRIAL",
          }}
        >
          Download our free sales kit and explore the world of luxury.
        </p>

        <div className="mt-8 sm:mt-12 w-[90%] max-w-[360px] flex items-center bg-[#FBF0DA] px-5 py-4 rounded-md">
          <input
            type="email"
            placeholder="ENTER YOUR EMAIL"
            className="
              bg-transparent outline-none uppercase w-full
              text-[10px] sm:text-[12px] md:text-[14px]
              placeholder-black tracking-[0px] font-[400]
            "
          />
          <button className="text-black text-[20px] sm:text-[22px] md:text-[24px] font-bold">
            →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Email;
