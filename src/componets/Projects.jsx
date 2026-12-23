
import React from "react";
import Tiles from "./ProjectTiles";

import gene from "../assets/imgs/gene.jpg";
import blockchain from "../assets/imgs/BlockChain.jpg";
import news from "../assets/imgs/news.jpg";
import github from "../assets/imgs/github.jpg";

const Projects = () => {
  const tiles = [
    {
      image: gene,
      title: "Genetic Algorithm",
      description:
        "This Julia project implements a Genetic Algorithm (GA) for optimization tasks, mimicking natural selection processes like mutation and selection to find optimal solutions efficiently.",
      link: "https://github.com/Ashwink123/Genetic-Algorithim/blob/main/Population_Methods_GA.ipynb",
    },
    {
      image: news,
      title: "Ontology Reasoning Agent",
      description:
        "Analytics agent that combines Large Language Models (LLMs), Knowledge Graphs, Ontologies, and deterministic Python calculations to understand business metrics",
      link: "https://github.com/Ashwink123/Ontology-Reasoning-Agent/tree/main",
    },
    {
      image: blockchain,
      title: "Blockchain Fraud Classifier",
      description:
        "This Project uses Redis streams as a primary database to store Ethereum transactions after fraud flagging and integrates a custom CICD pipeline",
      link: "https://github.com/Ashwink123/Etherium-Fraud-Detection/tree/main/API",
    },
    {
      image: github,
      title: "Explore More",
      description:
        "Checkout my github for more projects, also connect with me to collaborate on projects",
      link: "https://github.com/Ashwink123",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div className="text-center">
        <h1 className="text-[#EEEEEE] text-4xl sm:text-5xl lg:text-6xl inline-flex py-2 underline underline-offset-4 decoration-1 decoration-[#C72C41] font-embed font-audrey-title">
          Projects
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-12 px-2 sm:px-4">
          {tiles.map((item) => (
            <Tiles
              key={item.title}
              image={item.image}
              title={item.title}
              description={item.description}
              link={item.link}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;