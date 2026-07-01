import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      const onlyLetters = value.replace(/[^a-zA-Z\s]/g, "");
      setForm((prev) => ({
        ...prev,
        name: onlyLetters,
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleKeyDownName = (e) => {
    const allowedKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "Tab",
      " ",
    ];

    if (
      !/^[a-zA-Z]$/.test(e.key) &&
      !allowedKeys.includes(e.key)
    ) {
      e.preventDefault();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[a-zA-Z]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(form.email)) {
      alert("Please enter a valid email address");
      return;
    }

    console.log(form);
    alert("Form Submitted Successfully!");
  };

  return (
    <section
      id="contact"
      className="bg-white text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* Left Content */}
          <div className="pt-10">
            <span className="text-red-500 uppercase font-semibold tracking-wider text-sm">
              Contact Us
            </span>

            <h2 className="mt-8 text-5xl md:text-6xl font-extrabold uppercase leading-tight">
              <span className="text-[#1a0000] block">
                Get In Touch
              </span>

              <span className="text-red-600 block">
                Reach Out To Us
              </span>
            </h2>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col"
          >
            {/* Name */}
            <div className="mb-10">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                onKeyDown={handleKeyDownName}
                className="w-full bg-transparent border-b border-gray-400 pb-4 outline-none text-black placeholder:text-gray-500"
              />
            </div>

            {/* Email */}
            <div className="mb-10">
   <input
  type="text"
  name="email"
  placeholder="Email"
  value={form.email}
  onChange={(e) =>
    setForm({
      ...form,
      email: e.target.value
        .toLowerCase()
        .replace(/[^a-z0-9@.]/g, ""),
    })
  }
  className="w-full bg-transparent border-b border-gray-400 pb-4 outline-none text-black placeholder:text-gray-500"
/>
            </div>

            {/* Message */}
            <div className="mb-14">
              <textarea
                rows="4"
                name="message"
                placeholder="Message"
                value={form.message}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-400 pb-4 outline-none text-black placeholder:text-gray-500"
              />
            </div>

            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 transition-all duration-300 h-20 uppercase font-bold tracking-wider flex items-center justify-center gap-4"
            >
              Send Message
              <ArrowRight size={22} />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

export default Contact;