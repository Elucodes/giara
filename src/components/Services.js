import React from "react";
import corporateIcon from "../assets/icons/corporate-icon.svg";
import eventIcon from "../assets/icons/event-icon.svg";

const Services = () => {
  const items = [
    {
      icon: corporateIcon,
      title: "Corporate Orders",
      text: "Equip your office, gym, or hotel with branded Giara bottles. Boost sustainability credentials while providing premium hydration.",
    },
    {
      icon: eventIcon,
      title: "Event Orders",
      text: "Make your wedding, conference, or corporate event memorable with custom Giara bottles. Sustainable souvenirs your guests will love.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-[1172px] mx-auto text-center flex flex-col items-center">
        {/* ----- Main Heading ----- */}
        <h2 className="font-inter font-bold text-[42px] md:text-[56px] lg:text-[64px] text-giaraDarkGreen leading-[80px] mb-4 whitespace-nowrap">
          Hydrate Your Brand. Sustain the Planet.
        </h2>

        {/* ----- Subtext ----- */}
        <p className="font-poppins text-[18px] md:text-[20px] lg:text-[24px] text-black leading-[100%] text-center mb-16 max-w-3xl">
          Custom solutions for businesses, events, and organizations committed
          to sustainability.
        </p>

        {/* ----- Cards Section ----- */}
        <div className="grid md:grid-cols-2 gap-8 w-full justify-center">
          {items.map((it, i) => (
            <div
              key={i}
              className="bg-[#E7F4ED] rounded-[36px] w-full md:w-[547.5px] h-[403.125px] p-10 flex flex-col items-center justify-center hover:shadow-lg transition duration-300 text-center"
            >
              {/* Icon */}
              <img
                src={it.icon}
                alt={`${it.title} icon`}
                className="w-[80px] h-[80px] mb-6 object-contain"
              />

              {/* Title */}
              <h4 className="font-semibold text-giaraDarkGreen text-[28px] mb-6">
                {it.title}
              </h4>

              {/* Description */}
              <p className="text-black text-[18px] leading-relaxed mb-8 max-w-[420px]">
                {it.text}
              </p>

              {/* Button */}
              <button className="bg-[#0D9149] text-white font-medium rounded-[16px] px-[32px] py-[16px] w-[178px] h-[57px] flex items-center justify-center gap-[8px] hover:opacity-90 transition">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
