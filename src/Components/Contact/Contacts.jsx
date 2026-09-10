import React, { useState } from "react";
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
} from "react-icons/hi";
import { Container } from "../Container";
import { SectionHeading } from "../SectionHeading";
import emailjs from "@emailjs/browser";

export const Contacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Form Validation
  const validate = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setSending(true);

    try {
      const response = await emailjs.send(
        "service_layo2eo",
        "template_f7uoeen",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "P_TPDUC3DtuyMYzCt"
      );

      console.log("EmailJS Success:", response);

      alert("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      setErrors({});
    } catch (error) {
      console.error("EmailJS Error:", error);

      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact">
      <Container>

        {/* Section Heading */}
        <div>
          <SectionHeading
            heading1="Contact"
            heading2="Me"
            peragraph="Feel free to contact me if you have any questions or project opportunities."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Contact Information */}
          <div className="space-y-8">

            {/* Email */}
            <div className="flex flex-col md:flex-row items-center text-center md:text-start gap-4 bg-orange-50 p-4 md:p-5 rounded-2xl border border-orange-100 hover:shadow-lg duration-300">

              <div className="bg-orange text-white p-4 rounded-xl w-fit">
                <HiOutlineMail size={26} />
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                  Email
                </h3>

                <p className="text-sm sm:text-base text-slate-600 break-all">
                  dola.akter20320@gmail.com
                </p>
              </div>

            </div>

            {/* Phone */}
            <div className="flex flex-col md:flex-row items-center text-center md:text-start gap-4 bg-orange-50 p-4 md:p-5 rounded-2xl border border-orange-100 hover:shadow-lg duration-300">

              <div className="bg-orange text-white p-4 rounded-xl w-fit">
                <HiOutlinePhone size={26} />
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                  Phone
                </h3>

                <p className="text-sm sm:text-base text-slate-600">
                  +8801712977115
                </p>
              </div>

            </div>

            {/* Location */}
            <div className="flex flex-col md:flex-row items-center text-center md:text-start gap-4 bg-orange-50 p-4 md:p-5 rounded-2xl border border-orange-100 hover:shadow-lg duration-300">

              <div className="bg-orange text-white p-4 rounded-xl w-fit">
                <HiOutlineLocationMarker size={26} />
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                  Location
                </h3>

                <p className="text-sm sm:text-base text-slate-600">
                  Dhaka, Bangladesh
                </p>
              </div>

            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full border border-gray-300 rounded-lg px-5 py-3 outline-none focus:border-orange-500"
                />

                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full border border-gray-300 rounded-lg px-5 py-3 outline-none focus:border-orange-500"
                />

                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  className="w-full border border-gray-300 rounded-lg px-5 py-3 outline-none resize-none focus:border-orange-500"
                />

                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={sending}
                  className="bg-orange text-white px-6 py-3 rounded-lg hover:opacity-90 duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </div>

            </form>

          </div>

        </div>

      </Container>
    </section>
  );
};