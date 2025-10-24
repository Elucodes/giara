import React from "react";
import heroImage from "../assets/products/hero-image.png";
import productBottle from "../assets/products/product-bottle.png";
import { motion } from "framer-motion";

export default function ProductsServices() {
  // Testimonials data (static, no carousel)
  const testimonials = [
    {
      image: require("../assets/testimonials/adeyemi.png"),
      name: "Adeyemi",
      role: "The Adeyemi Family",
      text: `We switched to Giara for our home and haven’t looked back. The refill plan keeps everyone hydrated without the stress of running out of bottled water. Our kids even remind us to scan and earn points! The taste? Pure, light, and refreshing.`,
    },
    {
      image: require("../assets/testimonials/amaka.png"),
      name: "Amaka",
      role: "Remote Worker",
      text: `I signed up for the monthly subscription to reduce plastic waste, and I’m hooked! The water quality feels premium, and I love knowing my bottle helps the planet. Even my co-workers started asking where I got it!`,
    },
    {
      image: require("../assets/testimonials/tunde.png"),
      name: "Tunde",
      role: "Fitness Enthusiast",
      text: `I drink a lot of water, and Giara has been a blessing. The reward points are a nice touch, and the refill locations are so convenient. Hydration made easy!`,
    },
  ];

  // products data (6 items for 3x2 grid)
  const products = [
    { name: "Giara Mini", size: "35cl / 120oz", price: "₦1200" },
    { name: "Giara Sport", size: "50cl / 200oz", price: "₦1800" },
    { name: "Giara Office", size: "75cl / 250oz", price: "₦2500" },
    { name: "Giara Family", size: "1L / 300oz", price: "₦3500" },
    { name: "Giara Premium", size: "1.5L / 500oz", price: "₦4200" },
    { name: "Giara Corporate", size: "2L / 700oz", price: "₦5200" },
  ];

  return (
    <section className="bg-white text-black font-sans">
      {/* ===== HERO SECTION ===== */}
      <div
        style={{
          width: "1174px",
          height: "566px",
          marginTop: "85px",
          marginLeft: "146px",
          gap: "43px",
          boxSizing: "border-box",
        }}
        className="flex items-center justify-between"
      >
        {/* Left text column */}
        <div
          style={{
            width: "calc(1174px - 488px - 43px)",
            boxSizing: "border-box",
          }}
        >
          <h1
            className="text-[#08582D]"
            style={{
              fontSize: "48px",
              fontWeight: 700,
              lineHeight: "56px",
              margin: 0,
            }}
          >
            Stay Subscribe, Stay Hydrated
          </h1>

          <p
            className="text-gray-700"
            style={{
              fontSize: "18px",
              marginTop: "16px",
              marginBottom: "24px",
              maxWidth: "100%",
            }}
          >
            Join Giara’s smart hydration plan — choose your bottle, earn rewards,
            and enjoy pure water anytime, anywhere.
          </p>

          <button
            style={{
              width: "309px",
              height: "64px",
              borderRadius: "24px",
              padding: "16px 32px",
            }}
            className="bg-[#36A468] text-white font-semibold text-[18px] hover:opacity-90 transition"
          >
            Starting Price ₦2500
          </button>
        </div>

        {/* Right image column */}
        <div
          style={{
            width: "488px",
            height: "566px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={heroImage}
            alt="Giara Product"
            style={{
              width: "488px",
              height: "566px",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>
      </div>

      {/* ===== HYDRATION PRODUCTS SECTION ===== */}
      <section
        style={{
          width: "100%",
          backgroundColor: "#FFFFFF",
          marginTop: "20px",
        }}
        className="flex flex-col items-center text-center"
      >
        <div className="mb-[20px]">
          <h2
            className="text-[#08582D] font-bold"
            style={{
              fontSize: "36px",
              lineHeight: "44px",
              marginBottom: "8px",
            }}
          >
            Our Hydration Product
          </h2>
          <p
            className="text-gray-600"
            style={{ fontSize: "18px", lineHeight: "28px" }}
          >
            Premium bottles designed for every lifestyle and occasion
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "35px",
            rowGap: "60px",
            width: "100%",
            maxWidth: "1100px",
            justifyItems: "center",
            marginTop: "20px",
            marginBottom: "60px",
          }}
        >
          {products.map((p, i) => (
            <div
              key={i}
              style={{
                width: "344.25px",
                height: "526.15px",
                backgroundColor: "#FFFFFF",
                borderRadius: "24px",
                border: "2px solid #36A468",
                padding: "27.2px 62.9px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                boxSizing: "border-box",
              }}
            >
              <img
                src={productBottle}
                alt={p.name}
                style={{
                  width: "150px",
                  height: "150px",
                  objectFit: "contain",
                  marginTop: "20px",
                }}
              />

              <div style={{ textAlign: "center" }}>
                <p className="text-[#08582D] font-semibold text-[18px]">
                  {p.name}
                </p>
                <p className="text-gray-500 text-[14px] mt-[4px]">{p.size}</p>
                <p className="text-[#36A468] font-bold text-[22px] mt-[8px]">
                  {p.price}
                </p>
              </div>

              <button
                className="bg-[#36A468] text-white rounded-[16px] hover:opacity-90 transition"
                style={{
                  width: "90px",
                  height: "40px",
                  fontSize: "15px",
                  fontWeight: 500,
                  marginBottom: "15px",
                }}
              >
                Get
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ===== SUBSCRIPTION PLANS ===== */}
      <section className="py-20 bg-white text-center">
        <h2 className="text-[36px] font-bold text-[#08582D] mb-4">
          Subscription Plans
        </h2>
        <p className="text-gray-600 mb-12">
          Flexible options designed for every need and budget
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1100px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition bg-white"
          >
            <h3 className="text-2xl font-bold text-[#08582D] mb-2">Personal</h3>
            <p className="text-gray-600 mb-4">Best for personal use.</p>
            <p className="text-3xl font-bold text-[#36A468] mb-6">₦6,000</p>
            <p className="text-gray-600 mb-6">per month</p>

            <button className="bg-[#36A468] text-white w-full py-3 rounded-lg font-semibold hover:opacity-90 transition mb-6">
              Select Plan
            </button>

            <ul className="text-gray-700 text-sm space-y-3">
              <li>1 bottle refill per month</li>
              <li>Earn 50 reward points monthly</li>
              <li>Cancel anytime</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-2xl p-8 shadow-lg hover:shadow-xl transition bg-[#08582D] text-white"
          >
            <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
            <p className="text-gray-100 mb-4">Best for enterprise use.</p>
            <p className="text-3xl font-bold text-[#36A468] mb-6">₦12,000</p>
            <p className="text-gray-100 mb-6">per month</p>

            <button className="bg-white text-[#08582D] w-full py-3 rounded-lg font-semibold hover:opacity-90 transition mb-6">
              Select Plan
            </button>

            <ul className="text-gray-100 text-sm space-y-3">
              <li>4 bottle refills per month</li>
              <li>Earn 300 reward points monthly</li>
              <li>Cancel anytime</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition bg-white"
          >
            <h3 className="text-2xl font-bold text-[#08582D] mb-2">Family</h3>
            <p className="text-gray-600 mb-4">Best for family use.</p>
            <p className="text-3xl font-bold text-[#36A468] mb-6">₦24,000</p>
            <p className="text-gray-600 mb-6">per month</p>

            <button className="bg-[#36A468] text-white w-full py-3 rounded-lg font-semibold hover:opacity-90 transition mb-6">
              Select Plan
            </button>

            <ul className="text-gray-700 text-sm space-y-3">
              <li>2 bottle refills per month</li>
              <li>Earn 150 reward points monthly</li>
              <li>Cancel anytime</li>
            </ul>
          </motion.div>
        </div>
      </section>

{/* ===== CTA SECTION (final version matching screenshot) ===== */}
<section className="bg-[#E7F4ED] text-center py-16">
  <div className="max-w-[850px] mx-auto px-4">
    {/* Title */}
    <h2
      className="text-[#08582D] font-semibold"
      style={{
        fontSize: "32px",
        lineHeight: "40px",
        marginBottom: "12px",
      }}
    >
      Start Your Sustainable
      <br />
      Journey
    </h2>

    {/* Subtitle */}
    <p
      className="text-gray-700"
      style={{
        fontSize: "15px",
        lineHeight: "22px",
        marginBottom: "28px",
      }}
    >
      Join thousands of members making a difference with every sip.
      <br />
      Choose better hydration for you and the planet.
    </p>

    {/* Buttons */}
    <div className="flex justify-center items-center gap-3">
      <button
        className="bg-[#36A468] text-white rounded-md font-medium hover:opacity-90 transition"
        style={{
          padding: "8px 20px",
          fontSize: "14px",
        }}
      >
        Subscribe Now
      </button>

      <button
        className="border border-[#08582D] text-[#08582D] rounded-md font-medium hover:bg-gray-50 transition"
        style={{
          padding: "8px 20px",
          fontSize: "14px",
        }}
      >
        Shop single bottle
      </button>
    </div>
  </div>
</section>


      {/* ===== TESTIMONIALS (STATIC, as in your image) ===== */}
      <section className="py-20 bg-[#F8FAF9] text-center">
        <h2 className="text-[36px] font-bold text-[#08582D] mb-3">What Members Say</h2>
        <p className="text-gray-600 mb-12">Real stories from the Giara community</p>

        <div className="max-w-[1100px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="bg-[#E7F4ED] rounded-2xl p-6 text-left shadow-md"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover border border-[#36A468]"
                  />
                  <div>
                    <p className="font-semibold text-[#08582D]">{t.name}</p>
                    <p className="text-gray-600 text-sm">{t.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 text-[#FFA500] mb-4">
                  {Array(5)
                    .fill(0)
                    .map((_, s) => (
                      <span key={s}>★</span>
                    ))}
                </div>

                <p className="text-gray-700 text-[15px] leading-relaxed">{t.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
