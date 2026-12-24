
import React, { useContext } from "react";

import {
  PythonOriginal,
  GoOriginalWordmark,
  JavascriptOriginal,
  JuliaOriginal,
  FramermotionOriginal,
  ReactOriginalWordmark,
  TailwindcssOriginal,
  VitejsOriginal,
  Css3Plain,
  Html5Plain,
  FastapiOriginal,
  NodejsOriginal,
  ExpressOriginal,
  AnsibleOriginal,
  TerraformOriginal,
  DockerOriginal,
  KubernetesOriginal,
  RedisOriginal,
  PostgresqlOriginal,
  MongodbOriginal,
  AmazonwebservicesOriginalWordmark,
} from "devicons-react";

import { motion } from "framer-motion";
import { CoverContext } from "../context/CoverContextProvider";
import { Download } from "lucide-react";

// Technology logo component
const TechIcon = ({ name, children }) => (
  <div
    title={name}
    aria-label={name}
    className="w-14 h-14 flex items-center justify-center rounded-lg
    hover:bg-white/10 hover:scale-110 transition-all duration-300
    cursor-pointer"
  >
    {children}
  </div>
);

// External logo component
const ExternalLogo = ({ name, src }) => (
  <TechIcon name={name}>
    <img
      src={src}
      alt={name}
      title={name}
      loading="lazy"
      className="w-8 h-8 object-contain"
    />
  </TechIcon>
);

const About = () => {
  const { showCover, handleCoverAnimationComplete } =
    useContext(CoverContext);

  return (
    <article className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 mt-2">

      {/* Page transition */}
      <motion.div
        className="fixed inset-0 bg-black z-50"
        initial={{ x: "0%" }}
        animate={{ x: showCover ? "0%" : "100%" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        onAnimationComplete={handleCoverAnimationComplete}
      />

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-[#EEEEEE] text-4xl sm:text-5xl lg:text-6xl inline-flex py-2 underline underline-offset-4 decoration-1 decoration-[#C72C41]">
          About
        </h1>
      </div>

      {/* Professional Introduction */}
      <section className="mt-8 lg:mt-12 p-4 sm:p-6 text-[#EEEEEE]
        shadow-sm shadow-[#C72C41] rounded-lg">

        <h2 className="text-xl sm:text-2xl font-semibold mb-4">
          GenAI Engineer | AI/ML Engineer | Agentic AI & LLM Systems
        </h2>

        <p className="text-sm sm:text-base leading-relaxed tracking-wide text-justify">
          I'm a GenAI Engineer and Data Scientist with 4+ years of
          professional experience building AI and ML solutions across
          the Solutions Marketing and FinTech domains.

          <br /><br />

          My work focuses on designing and deploying Generative AI
          applications, agentic systems, LLM-powered workflows,
          recommendation systems, and enterprise AI solutions.
        </p>

        <div className="mt-6 space-y-3 text-sm sm:text-base">
          <p>🔭 Working on Agentic AI, LLM applications, and AI-driven automation.</p>
          <p>🌱 Currently learning Go and exploring agentic architectures, knowledge graphs, and ontology-driven reasoning.</p>
          <p>💡 Interested in building intelligent systems combining LLMs, machine learning, and structured knowledge.</p>
          <p>👯 Interested in collaborating on GenAI, Agentic AI, and open-source AI projects.</p>
          <p>📍 Based in India.</p>
          <p>📫 <a href="mailto:ashwinkrishnan54@gmail.com" className="hover:text-[#C72C41] transition-colors underline">ashwinkrishnan54@gmail.com</a></p>
          <p>⚡ Outside tech, I'm into dirt biking and chai!</p>
        </div>
      </section>
      {/* Resume Download */}
      <section className="mt-8 flex justify-center">
        <a
          href={`${import.meta.env.BASE_URL}resume.docx`}
          download="Ashwin_Krishnan_Resume.docx"
          className="inline-flex items-center gap-2 px-6 py-3
            bg-[#C72C41] text-white rounded-lg font-medium
            hover:bg-[#a92336] hover:scale-105
            transition-all duration-300 shadow-md"
        >
          <Download size={20} />
          Download Resume
        </a>
        </section>
      {/* Areas of Work */}
      <section className="mt-12">
        <h2 className="text-[#EEEEEE] text-2xl sm:text-3xl text-center mb-8">
          What I Work On
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {[
            {
              title: "Agentic AI & Multi-Agent Systems",
              description: "Designing multi-agent workflows, business intelligence agents, pricing simulations with tool-calling workflows, and RAG powered AI automation."
            },
            {
              title: "Knowledge Graphs & Ontologies",
              description: "Developing ontology-driven reasoning systems and root cause analysis solutions."
            },
            {
              title: "Machine Learning",
              description: "Building recommendation systems, predictive models, and data-driven solutions."
            },
            {
              title: "AI in FinTech ",
              description: "Worked on Video KYC, fraud detection, risk analytics, document intelligence, and churn prediction."
            }
          ].map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-lg shadow-sm shadow-[#C72C41]
              text-[#EEEEEE] hover:bg-white/5 transition-colors"
            >
              <h3 className="text-lg font-semibold mb-3">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-300">
                {item.description}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Technical Skills */}
      <section className="mt-16">

        <h2 className="text-[#EEEEEE] text-2xl sm:text-3xl text-center mb-3">
          Technical Skills
        </h2>

        <p className="text-gray-400 text-center text-sm mb-10">
          Technologies and tools I work with
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {/* Programming Languages */}
          <div className="skill-card">
            <h3 className="skill-heading">Programming Languages</h3>
            <div className="skill-grid">
              <TechIcon name="Python"><PythonOriginal size={32} /></TechIcon>
              <TechIcon name="JavaScript"><JavascriptOriginal size={32} /></TechIcon>
              <TechIcon name="Go"><GoOriginalWordmark size={38} /></TechIcon>
              <TechIcon name="Julia"><JuliaOriginal size={32} /></TechIcon>
            </div>
          </div>

          {/* AI / ML / GenAI */}
          <div className="skill-card">
            <h3 className="skill-heading">AI / ML & GenAI</h3>
            <div className="skill-grid">
              <ExternalLogo name="TensorFlow" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" />
              <ExternalLogo name="PyTorch" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" />
              <ExternalLogo name="LangChain" src="https://cdn.simpleicons.org/langchain/1C3C3C" />
              <ExternalLogo name="Ollama" src="https://ollama.com/public/ollama.png" />
              <ExternalLogo name="Gemini" src="https://cdn.simpleicons.org/googlegemini/8E75B2" />
              <ExternalLogo name="Vertex AI" src="https://cdn.simpleicons.org/googlecloud/4285F4" />
              <ExternalLogo name="Claude" src="https://cdn.simpleicons.org/claude/D97757" />
            </div>
          </div>

          {/* Frontend */}
          <div className="skill-card">
            <h3 className="skill-heading">Frontend Frameworks & Libraries</h3>
            <div className="skill-grid">
              <TechIcon name="React"><ReactOriginalWordmark size={38} /></TechIcon>
              <TechIcon name="Vite"><VitejsOriginal size={32} /></TechIcon>
              <TechIcon name="Tailwind CSS"><TailwindcssOriginal size={32} /></TechIcon>
              <TechIcon name="Framer Motion"><FramermotionOriginal size={32} /></TechIcon>
              <TechIcon name="CSS3"><Css3Plain size={32} /></TechIcon>
              <TechIcon name="HTML5"><Html5Plain size={32} /></TechIcon>
            </div>
          </div>

          {/* Backend */}
          <div className="skill-card">
            <h3 className="skill-heading">Backend Frameworks & Libraries</h3>
            <div className="skill-grid">
              <TechIcon name="Node.js"><NodejsOriginal size={32} /></TechIcon>
              <TechIcon name="Express"><ExpressOriginal size={40} /></TechIcon>
              <TechIcon name="FastAPI"><FastapiOriginal size={32} /></TechIcon>
              <ExternalLogo name="GraphQL" src="https://cdn.simpleicons.org/graphql/E10098" />
            </div>
          </div>

          {/* Databases */}
          <div className="skill-card">
            <h3 className="skill-heading">Databases & Knowledge Graphs</h3>
            <div className="skill-grid">
              <TechIcon name="PostgreSQL"><PostgresqlOriginal size={32} /></TechIcon>
              <TechIcon name="MongoDB"><MongodbOriginal size={32} /></TechIcon>
              <TechIcon name="Redis"><RedisOriginal size={32} /></TechIcon>
              <ExternalLogo name="Neo4j" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/neo4j/neo4j-original.svg" />
              <ExternalLogo name="MySQL" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" />
              <ExternalLogo name="Qdrant" src="https://cdn.simpleicons.org/qdrant/DC244C" />
            </div>
          </div>

          {/* Cloud & DevOps */}
          <div className="skill-card">
            <h3 className="skill-heading">Cloud & DevOps</h3>
            <div className="skill-grid">
              <TechIcon name="AWS"><AmazonwebservicesOriginalWordmark size={38} /></TechIcon>
              <ExternalLogo name="Google Cloud" src="https://cdn.simpleicons.org/googlecloud/4285F4" />
              <ExternalLogo name="Microsoft Azure" src="https://api.iconify.design/logos/microsoft-azure.svg" />
              <TechIcon name="Docker"><DockerOriginal size={32} /></TechIcon>
              <ExternalLogo name="Azure DevOps" src="https://api.iconify.design/devicon/azuredevops.svg" />
              <ExternalLogo name="Databricks" src="https://cdn.simpleicons.org/databricks/FF3621" />
              <ExternalLogo name="PySpark" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachespark/apachespark-original.svg" />
              <TechIcon name="Ansible"><AnsibleOriginal size={32} /></TechIcon>
              <TechIcon name="Terraform"><TerraformOriginal size={32} /></TechIcon>
              <TechIcon name="Kubernetes"><KubernetesOriginal size={32} /></TechIcon>
              <ExternalLogo name="Git" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" />
              <ExternalLogo name="Linux" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" />
              <ExternalLogo name="VS Code" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" />
              <ExternalLogo name="Bash" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg" />
              <ExternalLogo name="Supabase" src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" />
            </div>
          </div>

        </div>
      </section>

    </article>
  );
};

export default About;