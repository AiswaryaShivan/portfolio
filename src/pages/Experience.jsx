

function Experience() {
  const experiences = [
    {
      company: "IBM, Bengaluru",
      role: "Application Developer",
      period: "Jan 2022 – Feb 2025",
      responsibilities: [
        "Developed core features for Siemens Sifinity Go mobile app (Android & iOS).",
        "Implemented automated mobile testing using Appium to improve reliability.",
        "Migrated from Ionic to React Native ensuring consistent performance.",
        "Worked in Agile sprints collaborating with QA and product teams.",
      ],
    },
    {
      company: "Noa Infosolutions LLP, Kochi",
      role: "Technology Analyst",
      period: "Mar 2017 – Dec 2021",
      responsibilities: [
        "Built hybrid mobile apps with Ionic for Android and iOS.",
        "Migrated production app from Ionic 3 to Ionic 4, improving performance.",
        "Developed backend APIs using Express.js and CakePHP.",
        "Integrated Firebase Cloud Messaging for push notifications.",
      ],
    },
    {
      company: "WDS Technologies, Kochi",
      role: "Software Engineer",
      period: "Oct 2015 – Mar 2017",
      responsibilities: [
        "Developed dynamic websites and CMS-based web applications.",
        "Built custom plugins, widgets, and reusable UI components.",
        "Worked closely with clients for requirement gathering and delivery.",
      ],
    },
    {
      company: "Medibiz Solutions Pvt. Ltd., Kochi",
      role: "Junior Software Engineer",
      period: "May 2014 – Aug 2015",
      responsibilities: [
        "Developed database-driven applications using CakePHP.",
        "Implemented new features and performed unit/integration testing.",
      ],
    },
    {
      company: "Kites Software Pvt. Ltd., Kochi",
      role: "PHP Intern",
      period: "Aug 2013 – Jan 2014",
      responsibilities: [
        "Hands-on training in PHP, MySQL, JavaScript, jQuery, and Ajax.",
        "Worked on small-scale web applications and UI improvements.",
      ],
    },
  ];

  return (
     <section
      id="experience"
      className="min-h-screen flex justify-center items-center px-6 pt-24"
    >
  {/* <div
  id="experience"
 className="max-w-5xl mx-auto text-center pt-24 mt-10 mb-20 px-4" > */}

     
    <div className="max-w-3xl mx-auto text-center">
        
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Experience
        </h1>

      <div className="space-y-10">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 text-left shadow transition hover:shadow-lg"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-semibold">{exp.role}</h2>
              <span className="text-gray-500 text-sm">{exp.period}</span>
            </div>

            <h3 className="text-lg font-medium text-indigo-600 mb-3">
              {exp.company}
            </h3>

            <ul className="list-disc list-inside text-gray-700">
              {exp.responsibilities.map((item, idx) => (
                <li key={idx} className="mb-1">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      </div>
   </section>
  );
}

export default Experience;
