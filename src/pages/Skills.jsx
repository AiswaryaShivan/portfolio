import React from "react";
import {
  FaFlask,
  FaServer,
  FaLaptopCode,
  FaDatabase,
  FaTools,
  FaTasks,
} from "react-icons/fa";

function Skills() {
  const skills = [
    {
      title: "Frontend",
      icon: <FaLaptopCode className="text-blue-500 w-8 h-8" />,
      items:
        "HTML5, CSS3, JavaScript (ES6+), TypeScript, React.js, Ionic, Tailwind CSS, Material UI",
    },
    {
      title: "Backend",
      icon: <FaServer className="text-green-500 w-8 h-8" />,
      items: "Node.js, Express.js, CakePHP, REST APIs",
    },
    {
      title: "Database",
      icon: <FaDatabase className="text-yellow-600 w-8 h-8" />,
      items: "MongoDB, MySQL",
    },
    {
      title: "Testing",
      icon: <FaFlask className="text-purple-500 w-8 h-8" />,
      items: "Jasmine, Karma, Jest, Appium (mobile automation)",
    },
    {
      title: "Tools",
      icon: <FaTools className="text-gray-700 w-8 h-8" />,
      items:
        "VS Code, Postman, Git, JIRA, Confluence, Docker (basic), AWS (EC2, S3)",
    },
    {
      title: "Methodologies",
      icon: <FaTasks className="text-red-500 w-8 h-8" />,
      items: "Agile Scrum, CI/CD Pipelines",
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex justify-center items-center px-6 pt-24"
    >
      <div className="max-w-3xl mx-auto text-center">

      
        <h2 className="text-4xl font-bold mb-6">Skills</h2>

        
        <p className="max-w-2xl mx-auto text-lg text-gray-700 leading-relaxed mb-10">
          Here are the technologies, tools, and skills I use to build
          high-quality, scalable, and responsive applications.
        </p>

        
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 flex flex-col items-center shadow transition hover:shadow-lg"
            >
              <div className="mb-4">{skill.icon}</div>
              <h3 className="text-2xl font-semibold mb-2">{skill.title}</h3>
              <p className="text-gray-600 text-center">{skill.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
