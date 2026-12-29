"use client";

import { motion } from "framer-motion";

interface Project {
  title: string;
  paperLink?: string;
  liveUrl?: string;
  description: string[];
  tech: string[];
  impact: string[];
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Multimodal RAG-Based Conversational AI",

      paperLink: "https://aclanthology.org/2025.clicit-1.36/",
      liveUrl: "https://cityapp-sooty.vercel.app/",

      description: [
        "Developed a multimodal generative AI conversational application with a React frontend and Python Flask backend, enabling users to interact through text and speech. Implemented intent classification, speech-to-text, text-to-speech, and LLM-based response generation.",

        "Built an end-to-end Retrieval-Augmented Generation (RAG) pipeline combining document retrieval, embeddings, semantic vector search using Milvus, and graph-based diffusion reranking, improving retrieval performance from 90% to 99%. Exposed the system functionality through REST APIs.",
      ],

      tech: [
        "Python",
        "Flask",
        "React",
        "JavaScript",
        "REST APIs",
        "LLMs",
        "RAG",
        "Milvus",
        "LangChain",
        "NLP",
        "Knowledge Graphs",
        "STT/TTS",
      ],

      impact: [
        "99% retrieval accuracy",
        "Graph-based diffusion reranking",
        "Multimodal conversational AI",
        "End-to-end RAG pipeline",
      ],
    },

    {
      title: "Offline AI-Powered Technical Documentation Compliance System",

      liveUrl: "https://aicompliance-alpha.vercel.app/",

      description: [
        "Developed an offline generative AI system for automated technical documentation compliance using agentic workflows to plan and execute document analysis, information retrieval, rule validation, and explainable reasoning.",

        "Built a modular processing pipeline combining PDF/OCR extraction, transformer-based NLP, embeddings, vector retrieval, and LLM-based compliance validation to generate evidence-based audit reports and actionable recommendations.",

        "Containerized the application using Docker and iteratively evaluated system outputs to improve reliability, enhance evidence-based reasoning, and reduce hallucinations.",
      ],

      tech: [
        "Python",
        "React",
        "Next.js",
        "LLMs",
        "Agentic AI",
        "RAG",
        "NLP",
        "OCR",
        "Embeddings",
        "Vector Databases",
        "XAI",
        "Docker",
      ],

      impact: [
        "Automated compliance validation",
        "Explainable AI workflows",
        "Evidence-based audit reports",
        "Privacy-oriented AI processing",
        "Modular document processing",
      ],
    },

    {
      title: "Explainable Deep Learning for Image Classification",

      description: [
        "Developed a generative AI deep learning application using open-source Variational Autoencoders to generate and reconstruct geometric objects. Implemented data preprocessing, model training, configuration experiments, and automated evaluation across more than 1,000 test images.",

        "Designed and evaluated multiple training configurations by varying epochs, training-data composition, and latent-vector dimensions to analyze model performance and reconstruction quality.",

        "Integrated Explainable AI techniques, including Grad-CAM, heatmap visualization, and latent-space analysis, to investigate model behavior and interpret learned representations. Achieved 100% classification accuracy in the reported evaluation.",
      ],

      tech: [
        "Python",
        "PyTorch",
        "CNN",
        "Variational Autoencoders",
        "Deep Learning",
        "XAI",
        "Grad-CAM",
        "Matplotlib",
        "Docker",
      ],

      impact: [
        "1,000+ test images evaluated",
        "100% classification accuracy",
        "Latent-space analysis",
        "Explainable model predictions",
        "Dockerized training",
      ],
    },

    {
      title: "Community Interaction Platform (Full-Stack Web Application)",

      description: [
        "Developed a full-stack community platform featuring user authentication, user management, content sharing, data retrieval, and responsive interfaces.",

        "Built reusable React components and integrated RESTful APIs with a Node.js backend and MongoDB database to support modular client-server communication.",

        "Applied TypeScript, clean coding principles, Git-based workflows, and modular software architecture to improve application maintainability and scalability.",
      ],

      tech: [
        "React",
        "TypeScript",
        "JavaScript",
        "Node.js",
        "MongoDB",
        "REST APIs",
        "Git",
      ],

      impact: [
        "Responsive UI",
        "User authentication",
        "Reusable components",
        "Modular client-server architecture",
      ],
    },

    {
      title: "Full-Stack Ticket Booking Application (Infosys Project)",

      description: [
        "Developed a full-stack ticket booking application with a React and TypeScript frontend integrated with Java Spring Boot RESTful APIs.",

        "Implemented backend services for authentication, user management, booking management, transaction processing, and data retrieval while designing a relational SQL database.",

        "Designed a modular client-server architecture with reusable React components and REST APIs, applying clean coding principles, Git-based workflows, and software engineering practices for maintainable development.",
      ],

      tech: [
        "React",
        "TypeScript",
        "Java",
        "Spring Boot",
        "REST APIs",
        "SQL",
        "Maven",
        "Git",
      ],

      impact: [
        "Full-stack booking workflow",
        "Backend service integration",
        "Relational database design",
        "Modular application architecture",
        "Maintainable software development",
      ],
    },

    /*
    {
      title: "Traffic Management System",

      description: [
        "Developed a modular C++ traffic management system using object-oriented design with TrafficLight and TrafficController classes.",

        "Implemented traffic-control logic, state transitions, and emergency overrides to simulate dynamic traffic flow and density-based behavior.",
      ],

      tech: [
        "C++",
        "Object-Oriented Programming",
        "Data Structures",
        "Algorithms",
        "Standard C++ Libraries",
      ],

      impact: [
        "Modular traffic-control architecture",
        "State-based traffic flow simulation",
        "Emergency and density-based control",
      ],
    },
    */

    {
      title: "Persistent Memory Systems Analysis",

      description: [
        "Analyzed 261 research papers to identify performance trends in persistent memory systems and investigate developments in memory architectures.",

        "Built a structured benchmarking framework and data visualization pipeline for comparative analysis, enabling the identification of research trends and performance patterns.",
      ],

      tech: [
        "Python",
        "Pandas",
        "Matplotlib",
        "Research",
        "Data Analysis",
      ],

      impact: [
        "261 research papers analyzed",
        "Structured benchmarking framework",
        "Comparative performance analysis",
        "Research trend discovery",
      ],
    },
  ];

  return (
    <section id="projects" className="py-32">

      <h2 className="text-3xl font-bold mb-12">
        Featured Projects
      </h2>

      <div className="space-y-10">

        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
            viewport={{ once: true }}
            className="group border border-slate-800 p-6 rounded-xl transition-all duration-300 hover:border-[#64ffda] hover:shadow-[0_0_25px_rgba(100,255,218,0.15)]"
          >

            {/* Project title and links */}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

              <h3 className="text-xl font-semibold text-[#64ffda]">
                {project.title}
              </h3>

              <div className="flex items-center flex-wrap gap-3 shrink-0">

                {/* Research Paper Link */}

                {project.paperLink && (
                  <a
                    href={project.paperLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-live-link"
                  >
                    Paper ↗
                  </a>
                )}

                {/* Live Demo Link */}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-live-link"
                  >
                    Live Demo ↗
                  </a>
                )}

              </div>

            </div>

            {/* Project Description */}

            <div className="mt-4 space-y-3">

              {project.description.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-slate-400 leading-7"
                >
                  {paragraph}
                </p>
              ))}

            </div>

            {/* Impact Badges */}

            <div className="mt-5 flex flex-wrap gap-2">

              {project.impact.map((item) => (
                <span
                  key={item}
                  className="text-xs px-3 py-1 rounded-full bg-[#64ffda]/10 text-[#64ffda] border border-[#64ffda]/20"
                >
                  {item}
                </span>
              ))}

            </div>

            {/* Technology Stack */}

            <div className="mt-4 flex flex-wrap gap-2">

              {project.tech.map((technology) => (
                <span
                  key={technology}
                  className="text-xs px-3 py-1 bg-slate-800 rounded-full"
                >
                  {technology}
                </span>
              ))}

            </div>

          </motion.div>
        ))}

      </div>

    </section>
  );
}