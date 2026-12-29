export default function Skills() {
  const skillGroups = [
    {
      title: "AI Engineering & Generative AI",
      skills: [
        "Generative AI",
        "Large Language Models (LLMs)",
        "Agentic AI",
        "Retrieval-Augmented Generation (RAG)",
        "Multimodal AI",
        "Natural Language Processing (NLP)",
        "Knowledge Graphs",
        "Embeddings & Vector Representations",
        "Explainable AI (XAI)",
      ],
    },

    {
      title: "Machine Learning & Data Science",
      skills: [
        "Machine Learning",
        "Deep Learning",
        "Model Evaluation",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Scikit-learn",
      ],
    },

    {
      title: "AI Frameworks & Libraries",
      skills: [
        "PyTorch",
        "LangChain",
        "Transformers",
        "Milvus",
      ],
    },

    {
      title: "Programming Languages",
      skills: [
        "Python",
        "Java",
        "C++",
        "SQL",
        "Bash / Shell Scripting",
      ],
    },

    {
      title: "Cloud & DevOps",
      skills: [
        "Google Cloud Platform (GCP)",
        "Cloud Monitoring",
        "Cloud Logging",
        "Cloud Migration",
        "IAM",
        "AWS (Basics)",
        "Docker",
        "Kubernetes",
        "Terraform",
        "BigQuery",
        "Linux",
        "Git",
      ],
    },

    {
      title: "Backend Development",
      skills: [
        "Spring Boot",
        "Node.js",
        "Flask",
        "REST APIs",
        "Microservices",
      ],
    },

    {
      title: "Frontend Development",
      skills: [
        "React.js",
        "Next.js",
        "JavaScript",
        "HTML",
        "CSS",
        "Bootstrap",
      ],
    },

    {
      title: "Databases",
      skills: [
        "MySQL",
        "MongoDB",
        "Cloud Firestore",
        "Cloud Bigtable",
      ],
    },
  ];

  return (
    <section id="skills" className="py-32">

      <h2 className="text-3xl font-bold mb-12">
        Skills
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="border border-slate-800 rounded-xl p-6"
          >

            <h3 className="text-xl font-semibold text-[#64ffda] mb-4">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-2">

              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-slate-800 text-sm"
                >
                  {skill}
                </span>
              ))}

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}