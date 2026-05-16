import { useState } from "react";
import { motion } from "framer-motion";

import profileImage from "./assets/profile.jpeg";
import pythonCert from "./assets/python-certification.png";
import aiCert from "./assets/ai-certification.png";

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);

  const skills = [
    "Python",
    "FastAPI",
    "Flask",
    "PostgreSQL",
    "Azure",
    "Gen AI",
    "LLM",
    "RAG",
    "YOLO",
    "OCR",
    "React.js",
    "ASP.NET Core",
    "Redis",
    "Playwright",
    "Selenium",
  ];

  const certifications = [
    {
      title: "Python Certification",
      image: pythonCert,
    },
    {
      title: "AI & Generative AI Certification",
      image: aiCert,
    },
  ];

  const projects = [
    {
      title: "AI Document Automation",
      desc: "Built intelligent OCR and title document automation systems using GPT, Azure Vision, YOLO, Selenium, Playwright, and Redis queue architecture.",
    },
    {
      title: "Backend API Systems",
      desc: "Designed scalable backend APIs and workflow automation using FastAPI, ASP.NET Core, PostgreSQL, and MS SQL Server.",
    },
    {
      title: "Workflow Automation",
      desc: "Automated production-grade business workflows with AI pipelines and OCR processing.",
    },
  ];

  return (
    <div
      className={`min-h-screen transition-all duration-500 overflow-x-hidden ${
        darkMode
          ? "bg-black text-white"
          : "bg-[#f4f4f4] text-black"
      }`}
    >
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-10 pt-5">
        <div
          className={`max-w-7xl mx-auto rounded-2xl px-8 py-5 flex justify-between items-center backdrop-blur-xl border ${
            darkMode
              ? "bg-[#111111]/90 border-gray-800"
              : "bg-white/90 border-gray-300"
          }`}
        >
          <h1 className="text-2xl font-bold text-green-400">
            Aravind Yelle
          </h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-green-500 hover:bg-green-400 text-black px-5 py-2 rounded-full font-semibold transition-all duration-300"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-4 md:px-10 py-28">
        <div className="max-w-7xl w-full grid lg:grid-cols-2 overflow-hidden rounded-[40px] shadow-2xl">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative h-[500px] lg:h-[720px]"
          >
            <img
              src={profileImage}
              alt="Profile"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/20"></div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className={`flex flex-col justify-center px-8 md:px-20 py-20 ${
              darkMode ? "bg-[#111111]" : "bg-white"
            }`}
          >
            <p className="uppercase tracking-[6px] text-green-400 text-sm font-semibold mb-6">
              Software Engineer • AI Developer
            </p>

            <div className="flex items-center gap-6 mb-10">
              <h1 className="text-6xl md:text-8xl font-extrabold leading-none">
                My
                <br />
                Portfolio
              </h1>

              <div
                className={`hidden md:block h-[2px] flex-1 ${
                  darkMode ? "bg-gray-700" : "bg-gray-300"
                }`}
              ></div>
            </div>

            <p
              className={`text-lg leading-9 max-w-2xl mb-12 ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Building scalable AI automation systems, OCR pipelines,
              backend APIs, and production-ready Generative AI workflows
              using Python, Azure, FastAPI, GPT models, and cloud technologies.
            </p>

            <div className="flex flex-wrap gap-5 mb-16">
              <a
                href="mailto:aravindyelle6@gmail.com"
                className="bg-green-500 hover:bg-green-400 text-black px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105 shadow-2xl"
              >
                Contact Me
              </a>

              <a
                href="#projects"
                className={`px-8 py-4 rounded-xl font-bold transition-all duration-300 border ${
                  darkMode
                    ? "border-gray-600 hover:border-green-400 hover:text-green-400"
                    : "border-gray-300 hover:border-green-500 hover:text-green-500"
                }`}
              >
                View Projects
              </a>
            </div>

            <div
              className={`grid grid-cols-2 gap-8 pt-8 border-t ${
                darkMode ? "border-gray-800" : "border-gray-300"
              }`}
            >
              <div>
                <p
                  className={`text-sm mb-2 ${
                    darkMode ? "text-gray-500" : "text-gray-600"
                  }`}
                >
                  Location
                </p>

                <h3 className="text-2xl font-bold">
                  Hyderabad, India
                </h3>
              </div>

              <div>
                <p
                  className={`text-sm mb-2 ${
                    darkMode ? "text-gray-500" : "text-gray-600"
                  }`}
                >
                  Specialization
                </p>

                <h3 className="text-2xl font-bold text-green-400">
                  Gen AI • OCR
                </h3>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-center mb-16"
          >
            Technical Skills
          </motion.h2>

          <div className="flex flex-wrap justify-center gap-5">

            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.08 }}
                className={`px-8 py-4 rounded-2xl shadow-2xl font-semibold text-lg ${
                  darkMode
                    ? "bg-[#111111] border border-gray-800"
                    : "bg-white border border-gray-200"
                }`}
              >
                {skill}
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-center mb-16"
          >
            Featured Projects
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-10">

            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className={`rounded-[30px] p-10 shadow-2xl transition-all ${
                  darkMode
                    ? "bg-[#111111] border border-gray-800 hover:border-green-500"
                    : "bg-white border border-gray-200 hover:border-green-500"
                }`}
              >
                <h3 className="text-3xl font-bold mb-6 text-green-400">
                  {project.title}
                </h3>

                <p
                  className={`leading-9 text-lg ${
                    darkMode ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  {project.desc}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-center mb-16"
          >
            Certifications
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-10">

            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.03 }}
                className={`overflow-hidden rounded-[30px] shadow-2xl ${
                  darkMode
                    ? "bg-[#111111] border border-gray-800"
                    : "bg-white border border-gray-200"
                }`}
              >

                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-[320px] object-cover"
                />

                <div className="p-8">

                  <h3 className="text-3xl font-bold text-green-400 mb-4">
                    {cert.title}
                  </h3>

                  <p
                    className={`text-lg leading-8 ${
                      darkMode
                        ? "text-gray-300"
                        : "text-gray-700"
                    }`}
                  >
                    Successfully completed professional certification
                    training focused on software development,
                    AI systems, automation workflows,
                    and backend technologies.
                  </p>

                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-28 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center"
        >

          <h2 className="text-6xl font-extrabold mb-8">
            Let’s Build Something Amazing
          </h2>

          <p
            className={`text-xl leading-10 mb-12 ${
              darkMode ? "text-gray-400" : "text-gray-700"
            }`}
          >
            Passionate about AI automation, scalable backend systems,
            document intelligence, and production-grade applications.
          </p>

          <div className="flex flex-wrap justify-center gap-6">

            <a
              href="mailto:aravindyelle6@gmail.com"
              className="bg-green-500 hover:bg-green-400 text-black px-10 py-5 rounded-2xl font-bold text-lg transition-all hover:scale-105 shadow-2xl"
            >
              Email Me
            </a>

            <a
              href="tel:+918099880828"
              className="border border-green-500 text-green-400 hover:bg-green-500 hover:text-black px-10 py-5 rounded-2xl font-bold text-lg transition-all"
            >
              Call Me
            </a>

          </div>
        </motion.div>
      </section>
    </div>
  );
}