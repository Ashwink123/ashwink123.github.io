
import React from "react";
import { motion } from "framer-motion";

const Tiles = ({ image, title, description, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${title}`}
      className="relative block w-full aspect-square max-w-[320px] mx-auto overflow-hidden rounded-lg"
    >
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover opacity-75 grayscale"
        />
      </div>

      <motion.div
        className="absolute inset-0 bg-gray-950 bg-opacity-0 hover:bg-opacity-70 text-white flex items-center justify-center opacity-0 transition-opacity duration-300 hover:cursor-pointer"
        whileHover={{ opacity: 1 }}
      >
        <div className="text-center p-4">
          <h2 className="text-lg font-semibold">{title}</h2>

          <p className="mt-2 text-left text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        </div>
      </motion.div>
    </a>
  );
};

export default Tiles;