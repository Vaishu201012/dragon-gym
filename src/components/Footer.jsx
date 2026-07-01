import React, { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import beastLogo from "../assets/beastlogo.svg";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    console.log("Email:", email);

    // Here you can call EmailJS / API
    alert("Newsletter subscription submitted!");
    setEmail("");
  };

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">

          <div>
            <img
              src={beastLogo}
              alt="Beast Logo"
              className="h-12 w-auto"
            />
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col md:flex-row items-center gap-6"
          >
            <p className="uppercase text-sm tracking-wide text-white">
              Subscribe to our newsletter
            </p>

            <div className="flex items-center bg-[#1b1f26] md:w-[380px] h-[72px] px-5">
              <input
                type="email"
                placeholder="YOUR EMAIL"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9@._-]/g, "")
                  )
                }
                required
                className="bg-transparent outline-none flex-1 text-white placeholder:text-white"
              />

              <button
                type="submit"
                className="text-2xl"
              >
                →
              </button>
            </div>
          </form>
        </div>

        <div className="border-t border-white/10 mt-14 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

            <p className="text-white/80 text-sm">
              © Beast 2019 All Rights reserved.
            </p>

            <div className="flex items-center gap-6 text-sm font-semibold uppercase">
              <a href="#" className="hover:text-red-500">
                Terms & Conditions
              </a>

              <div className="h-5 w-px bg-white/30" />

              <a href="#" className="hover:text-red-500">
                Privacy Policy
              </a>
            </div>

            <div className="flex gap-6">
              <a href="#"><FaFacebookF size={22} /></a>
              <a href="#"><FaXTwitter size={22} /></a>
              <a href="#"><FaInstagram size={22} /></a>
              <a href="#"><FaLinkedinIn size={22} /></a>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
