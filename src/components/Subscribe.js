import React from "react";
import mailIcon from "../assets/icons/mail-icon.svg";
import googleIcon from "../assets/icons/google-icon.svg";
import appleIcon from "../assets/icons/apple-icon.svg";

const Subscribe = () => {
  return (
    <section className="py-24 px-6" style={{ backgroundColor: "#E7F4ED" }}>
      <div className="max-w-[1143px] mx-auto text-center flex flex-col items-center gap-[8px]">
        {/* ----- Heading ----- */}
        <h3
          className="
            font-inter font-bold
            text-[42px] md:text-[56px] lg:text-[64px]
            leading-[80px] text-giaraDarkGreen mb-2
          "
        >
          Join the Giara Movement
        </h3>

        {/* ----- Subtext ----- */}
        <p
          className="
            font-poppins font-normal text-[24px]
            text-giaraText leading-[100%]
            text-center mb-16 max-w-[1143px]
          "
        >
          Get exclusive updates, sustainability tips, and be first to know about
          new products and rewards.
        </p>

        {/* ----- Subscribe Input Section ----- */}
        <div
          className="
            flex flex-col md:flex-row justify-center items-center
            gap-[16px] mb-10 w-full md:w-auto
          "
          style={{ width: "617px", height: "80px" }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="
              border border-gray-300 rounded-[16px]
              px-6 py-4 w-full md:w-[400px]
              text-[18px] focus:outline-none
            "
          />
          <button
            className="
              bg-white text-black font-medium
              rounded-[16px] px-[32px] py-[16px]
              w-[201px] h-[64px]
              flex items-center justify-center gap-[8px]
              border border-gray-300
              hover:bg-gray-100 transition
            "
          >
            <img
              src={mailIcon}
              alt="Mail Icon"
              className="w-5 h-5 object-contain"
            />
            Subscribe
          </button>
        </div>

        {/* ----- Sign In Buttons (Google & Apple) ----- */}
        <div className="flex justify-center items-center gap-6 flex-wrap">
          {/* Google */}
          <button
            className="
              border border-[#D9D9D9] bg-white text-black
              rounded-[10px] px-[20px] py-[4px]
              w-[190px] h-[32px]
              flex items-center justify-center gap-[10px]
              hover:bg-gray-100 transition
              font-poppins font-medium text-[12px] leading-[100%]
            "
          >
            <img
              src={googleIcon}
              alt="Google"
              className="w-4 h-4 object-contain"
            />
            Sign in with Google
          </button>

          {/* Apple */}
          <button
            className="
              border border-[#D9D9D9] bg-white text-black
              rounded-[10px] px-[20px] py-[4px]
              w-[190px] h-[32px]
              flex items-center justify-center gap-[10px]
              hover:bg-gray-100 transition
              font-poppins font-medium text-[12px] leading-[100%]
            "
          >
            <img
              src={appleIcon}
              alt="Apple"
              className="w-4 h-4 object-contain"
            />
            Sign in with Apple
          </button>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
