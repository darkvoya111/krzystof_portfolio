import { FaEnvelope, FaPhone } from "react-icons/fa";
import { RxLinkedinLogo } from "react-icons/rx";

// Skill sections (category title + list of skills)
export const SKILL_SECTIONS = [
  {
    title: "Frontend",
    skills: [
      "HTML/CSS/jQuery", "TailwindCSS", "JavaScript", "TypeScript",
      "React", "Next.js", "Vue", "Angular", "Flutter", "Dart",
    ],
  },
  {
    title: "DevOps",
    skills: [
      "AWS", "Azure", "GCP", "GitHub Actions", "GitLab", "Terraform",
      "Docker", "Kubernetes", "Jenkins", "TDD", "BDD",
    ],
  },
  {
    title: "Backend",
    skills: [
      "Python", "Django", "Flask", "FastAPI", "Golang", "Java", "Spring Boot",
      "Scala", "C#", ".NET", "Node.js", "PHP", "Laravel", "CodeIgniter",
      "GraphQL", "C/C++", "Selenium", "OAuth", "Celery",
    ],
  },
  {
    title: "Databases",
    skills: [
      "PostgreSQL", "MongoDB", "MySQL", "Oracle", "Cassandra",
      "Microsoft SQL Server", "MariaDB", "Redis",
    ],
  },
  {
    title: "Game Development",
    skills: [
      "Godot Engine", "GDScript", "2D/3D", "Scene composition",
      "Signals & nodes", "TileMap", "AnimationPlayer", "Particles",
    ],
  },
] as const;

export const SOCIALS = [
  {
    name: "Email",
    icon: FaEnvelope,
    link: "mailto:bednarhczukk1@gmail.com",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/kbeds/",
  },
] as const;

export const FRONTEND_SKILL = [
  { skill_name: "React", image: "react.svg", width: 80, height: 80 },
  { skill_name: "Next.js", image: "next.svg", width: 80, height: 80 },
  { skill_name: "TypeScript", image: "ts.svg", width: 80, height: 80 },
  { skill_name: "JavaScript", image: "js.svg", width: 65, height: 65 },
  { skill_name: "Tailwind CSS", image: "tailwind.svg", width: 80, height: 80 },
  { skill_name: "Redux", image: "redux.svg", width: 80, height: 80 },
  { skill_name: "Material UI", image: "mui.svg", width: 80, height: 80 },
  { skill_name: "Vue", image: "vue.svg", width: 70, height: 70 },
  { skill_name: "GraphQL", image: "graphql.svg", width: 80, height: 80 },
] as const;

export const BACKEND_SKILL = [
  { skill_name: "Python", image: "python.svg", width: 80, height: 80 },
  { skill_name: "FastAPI", image: "fastapi.svg", width: 70, height: 70 },
  { skill_name: "Flask", image: "flask.svg", width: 70, height: 70 },
  { skill_name: "Django", image: "django.svg", width: 70, height: 70 },
  { skill_name: "Node.js", image: "node.svg", width: 80, height: 80 },
  { skill_name: "Express.js", image: "express.svg", width: 80, height: 80 },
  { skill_name: "PostgreSQL", image: "postgresql.svg", width: 70, height: 70 },
  { skill_name: "MongoDB", image: "mongodb.svg", width: 40, height: 40 },
  { skill_name: "Apache Spark", image: "spark.svg", width: 70, height: 70 },
] as const;

export const FULLSTACK_SKILL = [
  { skill_name: "Docker", image: "docker.svg", width: 70, height: 70 },
  { skill_name: "Kubernetes", image: "kubernetes.svg", width: 70, height: 70 },
  { skill_name: "Terraform", image: "terraform.svg", width: 70, height: 70 },
  { skill_name: "GitHub Actions", image: "github.svg", width: 70, height: 70 },
  { skill_name: "Jenkins", image: "jenkins.svg", width: 70, height: 70 },
  { skill_name: "Kubeflow", image: "kubeflow.svg", width: 70, height: 70 },
  { skill_name: "Airflow", image: "airflow.svg", width: 70, height: 70 },
  { skill_name: "Prometheus", image: "prometheus.svg", width: 70, height: 70 },
  { skill_name: "Grafana", image: "grafana.svg", width: 70, height: 70 },
] as const;

export const OTHER_SKILL = [
  { skill_name: "Go", image: "go.svg", width: 60, height: 60 },
  { skill_name: "C++", image: "cpp.svg", width: 60, height: 60 },
  { skill_name: "C#", image: "csharp.svg", width: 60, height: 60 },
] as const;

export const EXPERIENCE = [
  {
    role: "Senior Software Engineer",
    company: "SkyWest Airlines",
    location: "",
    period: "Sep 2024 – Present",
    summary:
      "Merged roles as Senior Python Developer and Scrum Master for a team of 10. Delivers enterprise web applications and internal tools; also develops game prototypes and tooling with Godot Engine.",
    highlights: [
      "Mentored 5 junior Python developers, fostering independence and enhancing team productivity.",
      "Developed interactive prototypes and internal training simulations using Godot Engine and GDScript, improving onboarding engagement.",
      "Built 2D game mechanics and UI systems in Godot for cross-platform proof-of-concepts; authored reusable scenes and scripts for team use.",
      "Performed data analysis with Scikit-learn, enhancing marketing strategies and boosting engagement by 20%.",
      "Implemented Firebase Authentication for secure email verification, achieving a 50% reduction in unauthorized access attempts.",
      "Engineered multiple enterprise-level applications using C#/.NET, resulting in a 20% increase in system efficiency.",
      "Designed a scalable microservice infrastructure using .NET Core, Kubernetes, and Docker.",
      "Created APIs, database models, and views using Python; developed responsive web applications with React and Next.js (90% responsiveness rate).",
      "Executed 10+ test cases for frontend (React, Vue) and backend (Django) using Jest, Unittest, and Pytest.",
      "Developed in-house pip packages with >75% test coverage; facilitated code reviews, reducing technical debt by 15%.",
      "Managed CI/CD pipelines; optimized back-end microservices and lowered request time from 700ms to 150ms.",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "Prolifix Nutrition",
    location: "",
    period: "Dec 2023 – Sep 2024",
    summary:
      "Led a team of 4 developers building robust web applications with Ruby on Rails, Django Channels, React, and PHP. Side projects included game prototypes using Godot Engine.",
    highlights: [
      "Led team of 4 in building web application using Ruby on Rails; 99.8% uptime, 500,000+ monthly active users.",
      "Collaborated with backend engineers to optimize API calls, resulting in 27% improvement in system performance.",
      "Built real-time chat application using Django Channels, supporting 10,000+ concurrent users with under 100ms average response time.",
      "Developed web applications with React, Redux, TypeScript, and Apollo/GraphQL; 30% increase in user engagement, 20% improvement in performance.",
      "Prototyped 2D game concepts in Godot Engine with GDScript; implemented scene composition and basic game loops for demos.",
      "Implemented RESTful API in PHP, integrating third-party services and reducing API call latency by 25%.",
      "Architected PHP-based e-commerce platform serving 1M+ users monthly; 99.9% uptime, 15% boost in sales conversion.",
      "Resolved 300 unique bug issues, enhancing software quality and user satisfaction.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Oracle Textura Corporation",
    location: "",
    period: "Jan 2016 – Jun 2022",
    summary:
      "Translated Figma designs into responsive web pages. Built frontends with Tailwind CSS and React; optimized performance and worked with UX/UI designers and project managers to deliver high customer satisfaction.",
    highlights: [
      "Formulated and enforced a Boot Menu for 2 Line Display in 3 weeks.",
      "Translated Figma designs into responsive, pixel-perfect web pages.",
      "Worked with back-end developers to integrate APIs and created reusable code and libraries, increasing development efficiency by 40%.",
      "Constructed frontends with Tailwind CSS from Figma designs; 35% increase in user retention and satisfaction.",
      "Enhanced UI of a SaaS product using React, increasing user engagement by 35%.",
      "Optimized website performance: 50% decrease in load times, 30% increase in page speed scores.",
      "Delivered products aligned with client expectations; 90% customer satisfaction rate.",
      "Designed specialized tool using JavaScript and Node.js for real-time data analysis; 25% improvement in operational efficiency.",
      "Advised team on Cypress unit test framework; 50% improvement in code coverage and faster bug identification.",
    ],
  },
] as const;

export const EDUCATION = [
  {
    degree: "Bachelor's Degree of Cyber Security",
    school: "ITT Technical Institute",
    location: "",
    year: "2006 – 2008",
  },
  {
    degree: "Associate's Degree of Computer Networking Systems",
    school: "ITT Technical Institute",
    location: "",
    year: "2004 – 2006",
  },
] as const;

export const PROJECTS = [
  {
    title: "B2B E-commerce Platform",
    description:
      "High-traffic B2B e-commerce platform built with Angular and Golang; increased client transaction volume by 35% within the first year. Scalable APIs, order management, and reporting.",
  },
  {
    title: "Real-time Chat Application",
    description:
      "Real-time chat using Django Channels with WebSockets; supported 10,000+ concurrent users and under 100ms average response time. React frontend with Redux and TypeScript.",
  },
  {
    title: "Godot 2D Game Prototypes",
    description:
      "Interactive 2D game prototypes and training simulations in Godot Engine with GDScript. Scene composition, signals, TileMap, and AnimationPlayer for demos and internal tools.",
  },
  {
    title: "Microservices & APIs",
    description:
      "Enterprise microservices with .NET Core, Kubernetes, and Docker; Java/Spring Boot services for high-traffic web apps. Python REST APIs with Django and Flask; 90%+ test coverage.",
  },
  {
    title: "Full Stack Web Applications",
    description:
      "Responsive web applications with React, Next.js, Vue, and Tailwind CSS. Backend with Python (Django/Flask), Node.js, and GraphQL; PostgreSQL and MongoDB.",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Contact",
    data: [
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/kbeds/",
      },
      {
        name: "Email",
        icon: FaEnvelope,
        link: "mailto:bednarhczukk1@gmail.com",
      },
      {
        name: "Phone",
        icon: FaPhone,
        link: "tel:+13125363767",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  { title: "About me", link: "#about-me" },
  { title: "Experience", link: "#experience" },
  { title: "Skills", link: "#skills" },
  { title: "Projects", link: "#projects" },
] as const;

export const LINKS = {
  sourceCode: "https://github.com/sanidhyy/space-portfolio",
};
