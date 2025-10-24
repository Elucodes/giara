import React from "react";
import instagramIcon from "../assets/icons/instagram-icon.svg";
import facebookIcon from "../assets/icons/facebook-icon.svg";
import twitterIcon from "../assets/icons/twitter-icon.svg";
import linkedinIcon from "../assets/icons/linkedin-icon.svg";

const Footer = () => {
  return (
    <footer className="bg-[#000000] text-white py-16 px-8">
      {/* ===== Top Section ===== */}
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row justify-between items-start gap-[40px]">
        {/* ----- Giara Section ----- */}
        <div className="flex flex-col justify-start gap-[16px] w-[424px] h-[154px]">
          <h4 className="font-bold text-[20px]">Giara</h4>
          <p className="text-gray-200 text-[15px] leading-relaxed max-w-[400px]">
            Revolutionizing hydration through sustainable innovation. Join
            thousands who've made the switch to smarter, rewarded hydration.
          </p>
        </div>

        {/* ----- Right Side Columns ----- */}
        <div className="flex justify-between w-[799px] h-[178px] gap-[71px] flex-wrap">
          {/* Products */}
          <div>
            <h4 className="font-bold text-[18px] mb-4">Products</h4>
            <ul className="text-gray-200 space-y-2 text-[15px]">
              <li>Bottle Collection</li>
              <li>Subscription Plans</li>
              <li>Pricing</li>
              <li>Rewards Program</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-[18px] mb-4">Services</h4>
            <ul className="text-gray-200 space-y-2 text-[15px]">
              <li>Refill Hub Locator</li>
              <li>Corporate Solutions</li>
              <li>Event Branding</li>
              <li>Distributor Portal</li>
            </ul>
          </div>

          {/* Support (1) */}
          <div>
            <h4 className="font-bold text-[18px] mb-4">Support</h4>
            <ul className="text-gray-200 space-y-2 text-[15px]">
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Sustainability</li>
              <li>About Giara</li>
            </ul>
          </div>

          {/* Support (2) */}
          <div>
            <h4 className="font-bold text-[18px] mb-4">Support</h4>
            <ul className="text-gray-200 space-y-2 text-[15px]">
              <li>Help Center</li>
              <li>Contact Us</li>
              <li>Sustainability</li>
              <li>About Giara</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ===== Divider Line ===== */}
      <div className="border-t border-white opacity-30 mt-12 mb-6"></div>

      {/* ===== Footer Bottom Section ===== */}
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row justify-between items-center">
        {/* Left Side - Text */}
        <p className="text-gray-200 text-[14px] lg:text-[15px] text-center lg:text-left leading-[19px] max-w-[542px]">
  © 2024 Giara. All rights reserved. Made with 💧 for a sustainable future.
</p>


        {/* Right Side - Social Icons */}
        <div className="flex justify-center lg:justify-end items-center gap-6 mt-6 lg:mt-0">
          <a
            href="https://instagram.com"
            aria-label="Instagram"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={instagramIcon}
              alt="Instagram"
              className="w-[24px] h-[24px] hover:opacity-80 transition"
            />
          </a>
          <a
            href="https://facebook.com"
            aria-label="Facebook"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={facebookIcon}
              alt="Facebook"
              className="w-[24px] h-[24px] hover:opacity-80 transition"
            />
          </a>
          <a
            href="https://twitter.com"
            aria-label="Twitter"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={twitterIcon}
              alt="Twitter"
              className="w-[24px] h-[24px] hover:opacity-80 transition"
            />
          </a>
          <a
            href="https://linkedin.com"
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={linkedinIcon}
              alt="LinkedIn"
              className="w-[24px] h-[24px] hover:opacity-80 transition"
            />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
