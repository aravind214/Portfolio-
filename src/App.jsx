import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import profileImage from "./assets/enhanced-image.png";
import pythonCert from "./assets/python-certification.png";
import aiCert from "./assets/ai-certification.png";

// Monthly Achievement PDFs & Credentials
import starPerfApr2024 from "./assets/Aravind Y (Star performance apr 2024).pdf";
import starPerfFeb2025 from "./assets/Aravind Y (Star performance feb 2025).pdf";
import sanfoundryCert from "./assets/SF20260331373_Aravind Yelle.pdf";
import oracleAiCert from "./assets/oracle_associate_ai_agent_Certificate.pdf";
import agenticAiCert from "./assets/certificate-understanding-agentic-ai-67432c58827e1409ba0ccf8a.pdf";
import aiValueGapCert from "./assets/certificate-closing-the-ai-value-gap-from-copilots-to-agentic-automation-69823d60cc511063af05178b.pdf";
import mcpCertJpg from "./assets/MCP_certification.jpg";
import fundMcpCertJpg from "./assets/Fundamental_MCP_Certification.jpg";
import fundAgentCertJpg from "./assets/fundament_agent_certification.jpg";

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(true);
  const [currentCertIndex, setCurrentCertIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const skills = [
    "Gen AI",
    "LLM",
    "RAG",
    "Python",
    "SQL (PostgreSQL, MS SQL)",
    "Azure (Vision, Blob Storage)",
    "OCR",
    "React.js",
    "Flask",
    "FastAPI",
    "ASP.NET Core",
    "Entity Framework",
    "Playwright",
    "Selenium",
    "YOLO",
    "Redis",
    "Git",
    "GitHub",
    "Unit Testing",
    "Debugging",
    "Socket.IO",
    "Java",
    "Langchain",
    "Langgraph",
    "Agents",
    "AgenticAI",
    "Streamlit",
    "MCP",
  ];

  const certifications = [
    {
      title: "Python Certification",
      image: pythonCert,
      desc: "Successfully completed professional certification training focused on Python software development, object-oriented programming, data structures, and backend automation.",
    },
    {
      title: "AI & Generative AI Certification",
      image: aiCert,
      desc: "Successfully completed professional certification training focused on AI models, Generative AI applications, LLMs, prompt engineering, and production workflows.",
    },
  ];

  const monthlyAchievements = [
    {
      title: "Star Performance Award - February 2025",
      month: "February 2025",
      category: "Star Performer",
      badge: "Star Performer",
      pdf: starPerfFeb2025,
      type: "pdf",
      desc: "Awarded Employee Star Performer for outstanding technical contribution to AI document processing pipelines, OCR accuracy, and high-throughput backend APIs.",
    },
    {
      title: "Star Performance Award - April 2024",
      month: "April 2024",
      category: "Star Performer",
      badge: "Star Performer",
      pdf: starPerfApr2024,
      type: "pdf",
      desc: "Recognized as Employee Star Performer for exceptional work on title document automation and workflow engine optimization.",
    },
    {
      title: "Oracle Associate AI Agent Certification",
      month: "2026",
      category: "AI Certification",
      badge: "Oracle Certified",
      pdf: oracleAiCert,
      type: "pdf",
      desc: "Official Oracle certification verifying proficiency in building multi-modal AI agents, vector databases, and enterprise AI architectures.",
    },
    {
      title: "Understanding Agentic AI",
      month: "2026",
      category: "AI Certification",
      badge: "Agentic AI",
      pdf: agenticAiCert,
      type: "pdf",
      desc: "Professional credential in agentic AI workflow design, function calling, tool use, and stateful agent execution.",
    },
    {
      title: "Closing the AI Value Gap: Agentic Automation",
      month: "2026",
      category: "AI Certification",
      badge: "Agentic Automation",
      pdf: aiValueGapCert,
      type: "pdf",
      desc: "Advanced certification focusing on deploying resilient AI automation systems from pilot prototypes to production environments.",
    },
    {
      title: "Python Certification Test Series (Grade A)",
      month: "March 2026",
      category: "Star Performer",
      badge: "Sanfoundry Grade A",
      pdf: sanfoundryCert,
      type: "pdf",
      desc: "Secured Grade A (85% Marks) in 10-level national Python Programming Certification Test Series.",
    },
    {
      title: "Model Context Protocol (MCP) Certification",
      month: "2026",
      category: "MCP Certification",
      badge: "MCP Certified",
      pdf: mcpCertJpg,
      type: "image",
      desc: "Mastery certification in Anthropic Model Context Protocol standard implementation for connecting LLMs with external tools.",
    },
    {
      title: "Fundamental MCP Certification",
      month: "2026",
      category: "MCP Certification",
      badge: "MCP Foundations",
      pdf: fundMcpCertJpg,
      type: "image",
      desc: "Foundational certification on Model Context Protocol specifications and server-side integration patterns.",
    },
    {
      title: "Fundamental Agent Certification",
      month: "2026",
      category: "AI Certification",
      badge: "Agent Systems",
      pdf: fundAgentCertJpg,
      type: "image",
      desc: "Foundational certification in AI Agent design patterns, planning loops, and memory architectures.",
    },
  ];

  const filteredAchievements = monthlyAchievements.filter((item) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Star Performer") return item.category === "Star Performer";
    if (activeFilter === "AI Certifications") return item.category === "AI Certification";
    if (activeFilter === "MCP Certifications") return item.category === "MCP Certification";
    return true;
  });

  const nextSlide = () => {
    setDirection(1);
    setCurrentCertIndex((prev) => (prev + 1) % certifications.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentCertIndex((prev) => (prev - 1 + certifications.length) % certifications.length);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentCertIndex, isAutoPlaying]);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 300 : dir < 0 ? -300 : 0,
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
    exit: (dir) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.96,
      transition: {
        duration: 0.4,
        ease: "easeIn",
      },
    }),
  };

  const projects = [
    {
      title: "Real ChatGPT - Autonomous AI Agent",
      badge: "LangGraph • Multi-Modal AI",
      liveUrl: "https://realchatgpt-ffnymdgxuuawlexuv8bem3.streamlit.app/",
      desc: "Production-grade autonomous AI assistant powered by LangGraph agent workflows, multi-model fallback resilience, voice interaction, vision understanding, and real-time tool execution.",
      techStack: [
        "LangGraph",
        "LangChain",
        "Streamlit",
        "Groq Llama 3.3",
        "DeepSeek-R1",
        "SQLite",
        "Speech-to-Text (STT)",
        "Text-to-Speech (TTS)",
        "Tavily Search"
      ],
      features: [
        "LangGraph StateGraph Agent: Built stateful graph workflows with tool-calling nodes and cyclic decision loops.",
        "Multi-Model Fallback Engine: Implemented automated failover across open-source models (Groq Llama 3.3 70B → DeepSeek-R1 → Mistral) to handle rate-limit (429) errors smoothly.",
        "Voice & Vision Multi-Modal: Added Speech-to-Text (STT) audio input, TTS streaming voice responses, and Vision LLM image understanding.",
        "AI Image Generation: Integrated DALL-E and FLUX AI image generation tools directly into the chat stream.",
        "Real-Time Autonomous Tools: Built live Web Search, Stock Market price tracking, Weather forecasting, and Math calculation tools.",
        "SQLite Database Persistence: Created persistent conversation history with token-trimmed context windows (~300 tokens) for low-latency responses."
      ]
    },
    {
      title: "Trailingdoc (Title Industry Documents) Automation",
      badge: "Gen AI • OCR • Computer Vision",
      desc: "Automated end-to-end title-order document ingestion, extraction, and entity parsing pipeline for title industry documents using Gen AI, Azure Vision, and YOLO.",
      techStack: [
        "Python",
        "GPT-4-mini",
        "Azure (Vision, Blob Storage)",
        "YOLO",
        "RAG",
        "OCR",
        "Redis Queue",
        "Playwright",
        "Selenium",
        "Regex Parsing"
      ],
      features: [
        "Achieved ~80% extraction accuracy for complex title document entity parsing and routing.",
        "Deployed a Redis-based task queue for scalable, parallel document processing.",
        "Integrated Retrieval-Augmented Generation (RAG) & YOLO for layout and regional document understanding.",
        "Built pipelines with Playwright & Selenium for stability; implemented rule-based validation and regex for entity parsing."
      ]
    },
    {
      title: "Typing Speed System",
      badge: "ASP.NET Core • Entity Framework",
      desc: "High-performance typing assessment APIs and database system built for interviewee evaluation and employee reporting.",
      techStack: [
        "ASP.NET Core",
        "Entity Framework",
        "REST API",
        "PostgreSQL / MS SQL",
        "C#"
      ],
      features: [
        "Designed and implemented RESTful assessment APIs and database models using ASP.NET Core and Entity Framework.",
        "Provided typing speed assessment APIs for interviewees and employees.",
        "Delivered reusable API endpoints for typing tests and persisted evaluation results for reporting."
      ]
    },
    {
      title: "Tile Project (Conversational Query Automation)",
      badge: "Typebot • Conversational AI",
      desc: "Automated user query handling platform using Typebot conversational workflows and backend API hooks to improve customer UX.",
      techStack: [
        "Typebot",
        "Conversational Flows",
        "Backend API Hooks",
        "REST API",
        "Automation"
      ],
      features: [
        "Integrated Typebot to orchestrate automated conversational flows and backend API integration hooks.",
        "Automated user query handling and standardized responses across multiple communication channels.",
        "Significantly reduced manual support query handling time and improved user experience."
      ]
    },
    {
      title: "OMT Tool (Order Assignment & Invoicing)",
      badge: "ASP.NET Core • Internal Operations",
      desc: "Centralized order assignment and automated invoice creation platform built for internal business operations.",
      techStack: [
        "ASP.NET Core",
        "Broadcast Module",
        "Notification Engine",
        "Messaging Service",
        "C#"
      ],
      features: [
        "Centralized order assignment workflows and automated invoice generation for internal team operations.",
        "Built specialized enterprise modules for Broadcast, Notification, and Messaging using ASP.NET Core.",
        "Streamlined order processing and automated invoice creation, improving operational consistency."
      ]
    }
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
            className="relative w-full h-full min-h-[450px] overflow-hidden flex"
          >
            <img
              src={profileImage}
              alt="Profile"
              className="w-full h-full object-cover object-top min-h-full"
            />

            <div className="absolute inset-0 bg-black/15"></div>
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
              Building stateful LangGraph AI agents, title document OCR automation pipelines,
              conversational bots, and scalable backend REST APIs using Python, ASP.NET Core,
              Azure Vision, YOLO, Redis, and multi-modal LLM models.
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
                  Gen AI • Agentic AI 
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
      <section id="projects" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-green-500/10 text-green-400 mb-4 border border-green-500/20">
              Featured Work
            </span>
            <h2 className="text-5xl font-bold text-center mb-6">
              Projects & Engineering Work
            </h2>
            <p
              className={`text-lg max-w-2xl mx-auto ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Key applications, autonomous AI agents, OCR automation pipelines, and scalable backend platforms I have built.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className={`rounded-[32px] p-8 md:p-10 shadow-2xl transition-all border flex flex-col justify-between ${
                  darkMode
                    ? "bg-[#111111] border-gray-800 hover:border-green-500/50"
                    : "bg-white border-gray-200 hover:border-green-500/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-green-500/10 text-green-400 border border-green-500/20">
                      {project.badge}
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-green-500/10 hover:bg-green-500 text-green-400 hover:text-black border border-green-500/30 font-bold px-3.5 py-1.5 rounded-full text-xs transition-all duration-300 cursor-pointer"
                      >
                        <span>Live Demo</span>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>

                  <h3 className="text-3xl font-bold mb-4 text-green-400">
                    {project.title}
                  </h3>

                  <p
                    className={`leading-8 text-lg mb-8 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {project.desc}
                  </p>

                  {/* Features Implemented List */}
                  {project.features && (
                    <div className="mb-8">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">
                        Key Implemented Features:
                      </h4>
                      <ul className="space-y-3">
                        {project.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3 text-sm">
                            <span className="mt-1 p-0.5 rounded-full bg-green-500/20 text-green-400 flex-shrink-0">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                              </svg>
                            </span>
                            <span className={darkMode ? "text-gray-300" : "text-gray-700"}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Tech Stack & Live App Link */}
                <div className="pt-6 border-t border-gray-800/60 mt-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {project.techStack && (
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 rounded-lg text-xs font-medium ${
                            darkMode
                              ? "bg-gray-900 text-gray-400 border border-gray-800"
                              : "bg-gray-100 text-gray-700 border border-gray-200"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold px-5 py-2.5 rounded-xl text-sm transition-all duration-300 shadow-lg shadow-green-500/20 hover:scale-105 cursor-pointer flex-shrink-0"
                    >
                      <span>Launch App</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Carousel */}
      <section id="certifications" className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-bold text-center mb-16"
          >
            Certifications
          </motion.h2>

          <div
            className="relative"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <div className="overflow-hidden rounded-[30px] shadow-2xl relative min-h-[460px]">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentCertIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className={`grid md:grid-cols-2 gap-8 items-center p-8 md:p-12 ${
                    darkMode
                      ? "bg-[#111111] border border-gray-800"
                      : "bg-white border border-gray-200"
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl h-[280px] md:h-[360px] bg-black/10 flex items-center justify-center border border-gray-800/30">
                    <img
                      src={certifications[currentCertIndex].image}
                      alt={certifications[currentCertIndex].title}
                      className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-green-500/10 text-green-400 mb-4 border border-green-500/20">
                        Certificate {currentCertIndex + 1} of {certifications.length}
                      </span>
                      <h3 className="text-3xl md:text-4xl font-bold text-green-400 mb-6">
                        {certifications[currentCertIndex].title}
                      </h3>
                      <p
                        className={`text-lg leading-8 ${
                          darkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        {certifications[currentCertIndex].desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-8 border-t border-gray-800/50 mt-8">
                      {/* Pagination Dots */}
                      <div className="flex gap-2">
                        {certifications.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              setDirection(idx > currentCertIndex ? 1 : -1);
                              setCurrentCertIndex(idx);
                            }}
                            className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
                              idx === currentCertIndex
                                ? "w-8 bg-green-400"
                                : "w-3 bg-gray-600 hover:bg-gray-400"
                            }`}
                            aria-label={`Go to certificate ${idx + 1}`}
                          />
                        ))}
                      </div>

                      {/* Navigation Arrows */}
                      <div className="flex gap-3">
                        <button
                          onClick={prevSlide}
                          className="p-3 rounded-full border border-gray-700 hover:border-green-400 hover:bg-green-400/10 text-green-400 transition-all active:scale-95 cursor-pointer"
                          aria-label="Previous Certificate"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={nextSlide}
                          className="p-3 rounded-full border border-gray-700 hover:border-green-400 hover:bg-green-400/10 text-green-400 transition-all active:scale-95 cursor-pointer"
                          aria-label="Next Certificate"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Monthly Employee Achievements & Credentials PDFs */}
      <section id="achievements" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-green-500/10 text-green-400 mb-4 border border-green-500/20">
              Recognitions & Documentation
            </span>
            <h2 className="text-5xl font-bold text-center mb-6">
              Employee Monthly Achievements & PDFs
            </h2>
            <p
              className={`text-lg max-w-2xl mx-auto ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Explore official employee monthly star performer awards, certificates, and credentials stored in assets. Preview or download the documents below.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mt-10">
              {["All", "Star Performer", "AI Certifications", "MCP Certifications"].map(
                (filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer ${
                      activeFilter === filter
                        ? "bg-green-500 text-black shadow-lg shadow-green-500/20"
                        : darkMode
                        ? "bg-[#1a1a1a] text-gray-400 hover:text-white border border-gray-800"
                        : "bg-white text-gray-600 hover:text-black border border-gray-300"
                    }`}
                  >
                    {filter}
                  </button>
                )
              )}
            </div>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAchievements.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className={`rounded-[28px] p-8 shadow-xl flex flex-col justify-between transition-all border ${
                  darkMode
                    ? "bg-[#111111] border-gray-800 hover:border-green-500/50"
                    : "bg-white border-gray-200 hover:border-green-500/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-green-500/10 text-green-400 border border-green-500/20">
                      {item.badge}
                    </span>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        darkMode ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {item.month}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 line-clamp-2">
                    {item.title}
                  </h3>

                  <p
                    className={`text-base leading-7 mb-6 ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-800/60 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setSelectedDoc(item)}
                    className="flex-1 bg-green-500/10 hover:bg-green-500 text-green-400 hover:text-black py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border border-green-500/30"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    Preview {item.type === "pdf" ? "PDF" : "View"}
                  </button>

                  <a
                    href={item.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className={`p-3 rounded-xl border transition-all cursor-pointer ${
                      darkMode
                        ? "border-gray-800 text-gray-400 hover:text-green-400 hover:border-green-400"
                        : "border-gray-300 text-gray-600 hover:text-green-500 hover:border-green-500"
                    }`}
                    title="Download document PDF"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PDF / Document Modal Viewer */}
      <AnimatePresence>
        {selectedDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedDoc(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-5xl rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] border ${
                darkMode ? "bg-[#141414] border-gray-800 text-white" : "bg-white border-gray-300 text-black"
              }`}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-6 border-b border-gray-800">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-green-500/10 text-green-400 border border-green-500/20 mb-2">
                    {selectedDoc.badge} • {selectedDoc.month}
                  </span>
                  <h3 className="text-2xl font-bold text-green-400">
                    {selectedDoc.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={selectedDoc.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="bg-green-500 hover:bg-green-400 text-black px-4 py-2 rounded-xl font-bold text-sm transition-all flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download
                  </a>

                  <button
                    onClick={() => setSelectedDoc(null)}
                    className="p-2.5 rounded-full hover:bg-gray-800 text-gray-400 hover:text-white transition-all cursor-pointer"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Modal Body / PDF Viewer */}
              <div className="py-6 flex-1 overflow-auto">
                {selectedDoc.type === "pdf" ? (
                  <iframe
                    src={selectedDoc.pdf}
                    title={selectedDoc.title}
                    className="w-full h-[650px] rounded-2xl border border-gray-800 bg-white"
                  />
                ) : (
                  <div className="flex items-center justify-center p-4">
                    <img
                      src={selectedDoc.pdf}
                      alt={selectedDoc.title}
                      className="max-h-[650px] w-auto object-contain rounded-2xl shadow-xl"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
            Passionate about building autonomous LangGraph AI agents, title document intelligence pipelines, scalable ASP.NET Core & Python APIs, and enterprise automation applications.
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