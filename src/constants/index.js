import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  freshbite,
  inventra,
  wizquill,
  regx,
} from "../assets";

export const navLinks = [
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

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Full Stack Developer",
    icon: mobile,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "git",
    icon: git,
  },
];

const experiences = [
  {
    title: "B.Tech in Computer Science & Engineering",
    company_name: "Graphic Era Hill University, Dehradun",
    icon: starbucks,
    iconBg: "#383E56",
    date: "2023 - Present",
    points: [
      "Pursuing B.Tech in Computer Science & Engineering with a CGPA of 7.3.",
      "Building strong foundations in computer science fundamentals, data structures, and algorithms.",
      "Gaining hands-on experience in MERN stack web development and machine learning.",
      "Completed certifications in Joy of Computing using Python (SWAYAM), Google Cyber Security, and Google Cloud Cybersecurity (Coursera).",
    ],
  },
];

const testimonials = [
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

const projects = [
  {
    name: "Inventra",
    description:
      "Web-based inventory management system for managing products, suppliers, and stock levels with CRUD operations, authentication, and reporting.",
    tags: [
      {
        name: "django",
        color: "blue-text-gradient",
      },
      {
        name: "mysql",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: inventra,
    source_code_link: "https://github.com/",
  },
  {
    name: "WizQuill",
    description:
      "Real-time collaborative whiteboard and blogging platform with live drawing, chat, room management, user presence, and persistent stroke history.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "socket.io",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: wizquill,
    source_code_link: "https://github.com/",
  },
  {
    name: "Reg-X",
    description:
      "Interactive compiler theory visualizer implementing DFA Minimization, LL(1) Parsing, NFA→DFA Pipeline, FIRST/FOLLOW Sets, Parse Tree Visualization, and Regex Matching.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "d3.js",
        color: "green-text-gradient",
      },
      {
        name: "express",
        color: "pink-text-gradient",
      },
    ],
    image: regx,
    source_code_link: "https://github.com/aaaaaaaditya3435",
  },
  {
    name: "FreshBite",
    description:
      "A fresh food ordering and restaurant showcase website with a clean UI, menu display, and smooth user experience.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "html/css",
        color: "green-text-gradient",
      },
      {
        name: "vercel",
        color: "pink-text-gradient",
      },
    ],
    image: freshbite,
    source_code_link: "https://github.com/aaaaaaaditya3435/Freshbite",
  },
];

export { services, technologies, experiences, testimonials, projects };
