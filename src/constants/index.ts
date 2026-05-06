import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  jpmorgan,
  deloitte,
  sap,
  citi,
  langchain,
  langgraph,
  aurixa,
  qiskitsage,
  hirelens,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Full Stack Developer",
    icon: web,
  },
  {
    title: "AI/ML Developer",
    icon: mobile,
  },
  {
    title: "Agentic AI Systems",
    icon: backend,
  },
  {
    title: "Backend Developer",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS 3",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Java",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "C",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
  },
  {
    name: "React JS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Express.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "Redis",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  },
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "GitHub",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  {
    name: "AWS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  },
  {
    name: "Jenkins",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg",
  },
  {
    name: "Oracle SQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/oracle/oracle-original.svg",
  },
{
    name: "FastAPI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },
  {
    name: "LangChain",
    icon: langchain,
  },
  {
    name: "LangGraph",
    icon: langgraph,
  },
];

const experiences: TExperience[] = [
  {
    title: "Software Engineering Virtual Experience",
    companyName: "JPMorgan Chase & Co.",
    icon: jpmorgan,
    iconBg: "#383E56",
    date: "July 2025",
    points: [
      "Completed hands-on software engineering tasks simulating real-world SDE challenges",
      "Integrated Apache Kafka for real-time data streaming and configured H2 database",
      "Developed and tested REST APIs and implemented a REST API Controller",
    ],
  },
  {
    title: "Technology Virtual Experience",
    companyName: "Deloitte",
    icon: deloitte,
    iconBg: "#E6DEDD",
    date: "2025",
    points: ["Completed Deloitte Technology virtual experience program on Forage"],
  },
  {
    title: "Finalist - Citi India Hackathon 2025",
    companyName: "Citi",
    icon: citi,
    iconBg: "#383E56",
    date: "2025",
    points: [
      "4th place in final round - Tech and Innovation",
      "Key learnings: Better communication, faster decision-making, teamwork",
    ],
  },
  {
    title: "Hackfest - SAP x Great Lakes (Top 42 of 900+)",
    companyName: "Great Lakes Institute of Management",
    icon: sap,
    iconBg: "#E6DEDD",
    date: "Feb - Mar 2026",
    points: [
      "Built AURIXA - ERP solution for procurement planning",
      "Reached Chennai Regional Round (Top 42 of 900+ teams)",
      "Multi-agent system using LangGraph + CrewAI",
    ],
  },
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects: TProject[] = [
  {
    name: "HireLens",
    description:
      "AI-Powered Smart Recruiting System - End-to-end recruiting platform that parses resumes, extracts skills, and generates adaptive MCQs using LLM with anti-cheat proctoring.",
    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "FastAPI",
        color: "green-text-gradient",
      },
      {
        name: "MongoDB",
        color: "green-text-gradient",
      },
      {
        name: "MediaPipe",
        color: "pink-text-gradient",
      },
      {
        name: "LLM",
        color: "blue-text-gradient",
      },
    ],
    image: hirelens,
    sourceCodeLink: "https://github.com/Prahalya05/cih",
  },
  {
    name: "AURIXA",
    description:
      "Autonomous ERP Demand Spike Detection & Planning System - Multi-agent system using LangGraph + CrewAI for autonomous supply-chain crisis response with 91.1% AI accuracy.",
    tags: [
      {
        name: "LangGraph",
        color: "blue-text-gradient",
      },
      {
        name: "CrewAI",
        color: "green-text-gradient",
      },
      {
        name: "Redis",
        color: "green-text-gradient",
      },
      {
        name: "Vector Search",
        color: "pink-text-gradient",
      },
    ],
    image: aurixa,
    sourceCodeLink: "https://github.com/",
  },
  {
    name: "QiskitSage",
    description:
      "AI-Powered Code Review System for Quantum Computing - Multi-agent automated code review system for IBM's Qiskit SDK with syntax, performance, semantics, and FFI safety analysis.",
    tags: [
      {
        name: "Ollama",
        color: "blue-text-gradient",
      },
      {
        name: "LLM",
        color: "green-text-gradient",
      },
      {
        name: "AST Parsing",
        color: "green-text-gradient",
      },
      {
        name: "Python",
        color: "pink-text-gradient",
      },
      {
        name: "Rust",
        color: "blue-text-gradient",
      },
    ],
    image: qiskitsage,
    sourceCodeLink: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
