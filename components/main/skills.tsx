"use client";

import { SkillText } from "@/components/sub/skill-text";
import { SKILL_SECTIONS } from "@/constants";
import { SECTION_ICONS, getSkillIcon } from "@/lib/skill-icons";
import { motion } from "framer-motion";
import { slideInFromLeft } from "@/lib/motion";

export const Skills = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center py-20 px-6 relative overflow-hidden"
    >
      <SkillText />

      <div className="w-full max-w-5xl flex flex-col gap-8 mt-4">
        {SKILL_SECTIONS.map((section, sectionIndex) => {
          const SectionIcon = SECTION_ICONS[section.title] ?? SECTION_ICONS["Frontend"];
          return (
            <motion.div
              key={section.title}
              variants={slideInFromLeft(sectionIndex * 0.06 + 0.15)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              className="flex flex-col gap-3"
            >
              <h3 className="text-lg font-semibold text-white/95 flex items-center gap-2">
                <SectionIcon className="w-5 h-5 text-cyan-400 shrink-0" />
                {section.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {section.skills.map((skill, skillIndex) => {
                  const Icon = getSkillIcon(skill);
                  return (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: skillIndex * 0.02 }}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-gray-200 bg-white/[0.06] border border-white/[0.08] hover:border-cyan-500/40 hover:bg-white/[0.1] hover:text-white transition-colors duration-200"
                    >
                      <Icon className="w-4 h-4 text-cyan-400/90 shrink-0" />
                      {skill}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="w-full h-full absolute inset-0 pointer-events-none">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
          >
            <source src="/videos/skills-bg.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
};
