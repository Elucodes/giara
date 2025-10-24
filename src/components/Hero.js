import React from "react";
import heroImage from "../assets/hero-image.png";
import exploreIcon from "../assets/icons/explore-icon.svg";
import downloadIcon from "../assets/icons/download-icon.svg";

const Hero = () => {
  const stats = [
    { number: "50K+", text: "HAPPY CUSTOMERS" },
    { number: "1M+", text: "BOTTLES SAVED" },
    { number: "200+", text: "REFILL HUBS" },
  ];

  return (
    <section className="bg-white text-giaraGreen py-20">
      <div
        className="
          max-w-[1194px] h-auto lg:h-[620px] mx-auto
          flex flex-col lg:flex-row items-center justify-between
          px-6 lg:px-0 gap-[60px] lg:gap-[123px]
        "
      >
        {/* ----- Left Text Section ----- */}
<div className="text-left max-w-[706px]">
  <h3 className="text-[48px] lg:text-[64px] font-extrabold text-giaraGreen leading-tight">
    Simply Refreshing.
    <br />
    Always Reliable.
  </h3>

  <p className="text-[#1a1a1a] mt-6 mb-10 text-[18px] leading-relaxed">
    Pure hydration, delivered fresh to Nigerian <br />
    homes and offices.
  </p>


          {/* Buttons */}
          <div className="flex gap-4 flex-wrap mb-12">
            {/* Explore Button */}
            <button
              className="text-white px-8 py-4 text-lg rounded-[14px] shadow hover:opacity-90 transition flex items-center gap-2"
              style={{ backgroundColor: "#0D9149" }}
            >
              <img
                src={exploreIcon}
                alt="Explore icon"
                className="w-5 h-5 object-contain"
              />
              Explore Product
            </button>

            {/* Download Button */}
            <button className="border border-giaraLightGreen text-giaraGreen px-8 py-4 text-lg rounded-[14px] hover:bg-giaraBackground transition flex items-center gap-2">
              <img
                src={downloadIcon}
                alt="Download icon"
                className="w-5 h-5 object-contain"
              />
              Download App
            </button>
          </div>

          {/* Stats Section */}
          <div className="flex flex-wrap gap-[60px]" style={{ color: "#000000" }}>
            {stats.map((s, i) => (
              <div key={i} className="text-left">
                <div className="text-[40px] lg:text-[48px] font-bold">
                  {s.number}
                </div>
                <div className="font-medium tracking-wide">{s.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ----- Right Image Section ----- */}
        <div className="lg:w-[488px] lg:h-[620px] flex justify-center">
          <img
            src={heroImage}
            alt="Giara smart hydration bottle"
            className="w-[488px] h-[620px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
