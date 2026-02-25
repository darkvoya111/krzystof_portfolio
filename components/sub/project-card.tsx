"use client";

type ProjectCardProps = {
  title: string;
  description: string;
  link?: string;
  image?: string;
};

export const ProjectCard = ({
  title,
  description,
  link,
  image,
}: ProjectCardProps) => {
  const content = (
    <div className="relative overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.06] hover:border-cyan-500/30 transition-colors duration-200 p-5 flex flex-col text-left">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  );

  if (link) {
    return (
      <a href={link} target="_blank" rel="noreferrer noopener" className="block">
        {content}
      </a>
    );
  }

  return content;
};
