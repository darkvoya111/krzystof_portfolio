"use client";

import { motion } from "framer-motion";
import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";
import { slideInFromTop, slideInFromLeft } from "@/lib/motion";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="relative flex flex-col items-center justify-center w-full py-20 overflow-hidden"
    >
      <div className="absolute inset-0 w-full h-full z-0">
        <video
          loop
          muted
          autoPlay
          playsInline
          preload="false"
          className="w-full h-full object-cover opacity-30"
        >
          <source src="/videos/encryption-bg.webm" type="video/webm" />
        </video>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-4xl px-6">
        <motion.h1
          variants={slideInFromTop}
          initial="hidden"
          animate="visible"
          className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20"
        >
          My Projects
        </motion.h1>
        <div className="w-full flex flex-col gap-4">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              variants={slideInFromLeft(index * 0.06 + 0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-20px" }}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
