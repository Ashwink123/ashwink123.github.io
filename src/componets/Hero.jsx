
import React from "react";
import { Github, Linkedin, Globe } from "lucide-react";
import { ReactTyped } from "react-typed";
import profile from "../assets/imgs/profile.jpg";

const Hero = () => {
  return (
    <section className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16">

        {/* Profile information */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">

          <div className="flex flex-col items-center sm:items-start gap-6 min-w-0">
            <h1 className="font-elianto-regular text-4xl sm:text-5xl lg:text-6xl text-white underline underline-offset-4 decoration-1 decoration-[#C72C41] text-center sm:text-left">
              Ashwin Krishnan
            </h1>

            <div className="text-white text-base sm:text-lg text-center sm:text-left min-h-12">
              <ReactTyped
                strings={[
                  "ML OPS and AI - LLM OPS Engineer",
                  "Full Stack Web Developer",
                  "Your Solution To Data Science Driven Systems",
                ]}
                typeSpeed={60}
                backSpeed={60}
                loop
              />
            </div>
          </div>

          {/* Social links */}
          <div className="flex flex-row sm:flex-col gap-5 items-center justify-center">
            <a
              href="https://www.linkedin.com/in/ashwin-krishnan-04b072183/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={30} className="text-sky-600" />
            </a>

            <a
              href="https://github.com/Ashwink123"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={30} className="text-white" />
            </a>

            <a
              href="https://ashwink123backend.onrender.com"
              aria-label="Website"
            >
              <Globe size={30} className="text-[#C72C41]" />
            </a>
          </div>
        </div>

        {/* Profile image */}
        <div className="w-48 h-48 sm:w-60 sm:h-60 lg:w-64 lg:h-64
          p-2 rounded-lg shadow-[#C72C41] shadow-md shrink-0
          overflow-hidden">

          <img
            src={profile}
            alt="Ashwin Krishnan"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;