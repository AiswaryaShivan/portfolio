function About() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex justify-center items-center px-6 pt-24 overflow-hidden bg-gray-50"
    >

      <div className="absolute top-[-150px] left-[-100px] w-96 h-96 bg-indigo-300 rounded-full opacity-40 filter blur-3xl animate-floatSlow"></div>
      <div className="absolute bottom-[-100px] right-[-150px] w-[500px] h-[500px] bg-pink-300 rounded-full opacity-30 filter blur-3xl animate-floatSlow delay-2000"></div>
      <div className="absolute top-1/3 right-[-80px] w-80 h-80 bg-green-300 rounded-full opacity-25 filter blur-3xl animate-floatSlow delay-1000"></div>

      <div className="relative max-w-3xl mx-auto text-center z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
          Hi, I'm Aiswarya
        </h1>

        <p className="max-w-2xl text-lg text-gray-700 leading-relaxed mb-8 mx-auto">
          I'm a Frontend Developer with 10+ years of experience building high-performance web and mobile applications. I specialize in React.js, JavaScript, and Ionic, Typescript, creating clean, responsive, and user-friendly interfaces.

          I love turning complex requirements into intuitive experiences, optimizing performance, and collaborating with teams to deliver scalable, polished solutions. My goal is to build digital products that delight users and drive results.
        </p>

        <a
          href="/Aiswarya_CV.pdf"
          download
          className="px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
        >
          RESUME
        </a>
      </div>


      <style>
        {`
          @keyframes floatSlow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-30px); }
          }

          .animate-floatSlow {
            animation: floatSlow 12s ease-in-out infinite;
          }

          .delay-1000 {
            animation-delay: 1s;
          }

          .delay-2000 {
            animation-delay: 2s;
          }
        `}
      </style>
    </section>
  );
}

export default About;
