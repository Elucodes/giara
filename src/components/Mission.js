import React from "react";
import missionImage from "../assets/mission-image.png"; // Save image as mission-image.png

const Mission = () => {
  return (
    <section className="bg-[#FFFFFF] py-20 px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center">
        {/* ===== Top Text Section ===== */}
        <div className="text-center mb-16 max-w-[1066px]">
          <h2 className="font-inter font-bold text-[#08582D] text-[48px] md:text-[56px] leading-[72px] mb-4">
            Our Mission: Hydration Revolution
          </h2>
          <p className="font-poppins text-[#000000] text-[20px] md:text-[24px] leading-[32px]">
            We're transforming how the world thinks about hydration — making
            sustainability rewarding, convenient, and premium.
          </p>
        </div>

        {/* ===== Image + Text Section ===== */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-[80px]">
          {/* Left: Image */}
          <div className="lg:w-[488px] flex justify-center">
            <img
              src={missionImage}
              alt="Giara sustainability mission"
              className="w-[488px] h-auto rounded-[24px] object-cover"
            />
          </div>

          {/* Right: Mission Text + Button */}
          <div
            className="
              lg:w-[579px] flex flex-col justify-between
              space-y-[48px] text-left
            "
          >
            <div className="space-y-6">
              <p className="text-[#000000] text-[18px] md:text-[20px] leading-[32px] font-poppins">
                Born from a vision to eliminate single-use plastic bottles,
                Giara combines premium hydration with innovative technology. Our
                smart bottles and refill network create a seamless experience
                that rewards sustainable choices.
              </p>

              <p className="text-[#000000] text-[18px] md:text-[20px] leading-[32px] font-poppins">
                Every Giara bottle is crafted from sustainable materials,
                designed for lifetime use, and connected to our rewards
                ecosystem. Join thousands who’ve already made the switch to
                smarter hydration.
              </p>
            </div>

            {/* Button */}
            <button
              className="
                bg-[#36A468] text-white font-medium font-poppins
                rounded-[16px]
                px-[32px] py-[16px]
                text-[16px]
                w-[220px] h-[57px]
                flex items-center justify-center gap-[8px]
                hover:opacity-90 transition
              "
            >
              Learn our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
