import { FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className=" flex flex-col justify-between px-6 pt-24 pb-6"
    >
      <div className="max-w-3xl mx-auto text-center">

        {/* Heading */}
        <h1 className="text-4xl md:text-4xl font-bold mb-4">
          Get In Touch
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-700 mb-10">
          I’m open to new opportunities and collaborations. <br />
          Feel free to send me an email or connect on LinkedIn!
        </p>

        {/* Email */}
        <a
          href="mailto:aiswaryas05@gmail.com"
          className="text-xl text-gray-800 hover:text-indigo-600 transition block mb-4"
        >
          aiswaryas05@gmail.com
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/aiswaryas05/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xl text-gray-800 hover:text-indigo-600 transition"
        >
          <FaLinkedin className="w-6 h-6" /> Connect on LinkedIn
        </a>
      </div>

      {/* Footer at the bottom */}
      <p className="text-gray-500 text-center mt-6">
        © 2025 Aiswarya. All rights reserved.
      </p>
    </section>
  );
}

export default Contact;
