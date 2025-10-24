import React, { useState } from "react";
import messageIcon from "../../assets/icons/message-icon.svg";
import phoneIcon from "../../assets/icons/phone-icon.svg";
import locationIcon from "../../assets/icons/location-icon.svg";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Gmail-style phone validation
    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(formData.phone)) {
      setError("Please enter a valid phone number (10–15 digits).");
      setSubmitted(false);
      return;
    }

    // Reset error and simulate successful submit
    setError("");
    setSubmitted(true);

    // Simulate clearing form after submission
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });

    // Optional: auto-hide success after 5 seconds
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="min-h-screen bg-white flex flex-col items-center px-6 py-12 relative overflow-hidden">
      <div className="max-w-[1200px] w-full mt-[50px] flex flex-col lg:flex-row gap-[60px] items-start justify-between">
        {/* === Left: Contact Info (Green Panel) === */}
        <div
          className="w-full lg:w-[491px] h-[647px] bg-[#0D9149] rounded-[16px] flex flex-col justify-center px-[50px] py-[40px] text-white"
        >
          <h2 className="text-[40px] font-bold leading-[48px] mb-[30px]">
            Contact Information
          </h2>
          <p className="text-white/90 text-[18px] leading-[28px] mb-[50px]">
            Say something to start a live chat!
          </p>

          {/* Contact Details — Vertical stack */}
          <div
            className="flex flex-col gap-[56px]"
            style={{
              width: "320px",
              height: "208px",
            }}
          >
            <div className="flex items-center gap-4">
              <img src={phoneIcon} alt="Phone" className="w-6 h-6" />
              <span className="text-[16px]">+234 800 123 4567</span>
            </div>

            <div className="flex items-center gap-4">
              <img src={messageIcon} alt="Message" className="w-6 h-6" />
              <span className="text-[16px]">hello@giara.com</span>
            </div>

            <div className="flex items-center gap-4">
              <img src={locationIcon} alt="Location" className="w-6 h-6" />
              <span className="text-[16px] leading-[22px] max-w-[240px]">
                12 Greenway Boulevard, Lagos, Nigeria
              </span>
            </div>
          </div>
        </div>

        {/* === Right: Contact Form === */}
        <div className="flex flex-col w-full lg:w-[600px] text-left text-[#000]">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-[40px] w-full"
          >
            {/* First & Last Name */}
            <div className="flex flex-col md:flex-row gap-10">
              <div className="flex flex-col gap-2 w-full">
                <label
                  htmlFor="firstName"
                  className="text-[#000] font-medium text-[16px]"
                >
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Enter your first name"
                  className="border-b border-gray-400 focus:border-[#36A468] outline-none py-2 text-[16px] bg-transparent"
                  required
                />
              </div>

              <div className="flex flex-col gap-2 w-full">
                <label
                  htmlFor="lastName"
                  className="text-[#000] font-medium text-[16px]"
                >
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Enter your last name"
                  className="border-b border-gray-400 focus:border-[#36A468] outline-none py-2 text-[16px] bg-transparent"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-[#000] font-medium text-[16px]"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="border-b border-gray-400 focus:border-[#36A468] outline-none py-2 text-[16px] bg-transparent"
                required
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="phone"
                className="text-[#000] font-medium text-[16px]"
              >
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="border-b border-gray-400 focus:border-[#36A468] outline-none py-2 text-[16px] bg-transparent"
                required
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-[#000] font-medium text-[16px]"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                className="border-b border-gray-400 focus:border-[#36A468] outline-none py-2 text-[16px] bg-transparent min-h-[80px] resize-none"
                required
              ></textarea>
            </div>

            {/* Error / Success Message */}
            {error && (
              <p className="text-red-500 text-sm font-medium -mt-2">{error}</p>
            )}
            {submitted && !error && (
              <p className="text-green-600 text-sm font-medium -mt-2">
                ✅ Your message has been received! We’ll get back to you shortly.
              </p>
            )}

            {/* Send Message Button */}
            <button
              type="submit"
              className="bg-[#36A468] text-white rounded-[16px] font-semibold text-[16px] py-[16px] px-[32px] hover:opacity-90 transition w-[213px] h-[57px]"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
