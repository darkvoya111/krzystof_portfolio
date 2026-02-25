import type { Metadata } from "next";

export const siteConfig: Metadata = {
  title: "Krzysztof Bednarczuk | Full Stack Developer | Python Expert",
  description:
    "Dynamic Full Stack Developer with over 7 years of experience specializing in Python and modern web technologies. Proven expertise in Django, Flask, React, and Vue.js. Delivering scalable applications and seamless user experiences.",
  keywords: [
    "Full Stack",
    "Python",
    "Django",
    "Flask",
    "React",
    "Vue.js",
    "Next.js",
    "TypeScript",
    "Kubernetes",
    "Docker",
    "portfolio",
  ] as Array<string>,
  authors: {
    name: "Krzysztof Bednarczuk",
    url: "https://www.linkedin.com/in/kbeds/",
  },
} as const;
