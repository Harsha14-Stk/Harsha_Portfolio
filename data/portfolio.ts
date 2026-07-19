import { desc, path } from "framer-motion/m"

export const data = {
  name: "Harsha R P",
  role: "Aspiring Software Engineer",
 about:
  "I'm Harsha R P, a fourth-year Computer Science and Engineering student at K V G College of Engineering with a strong interest in software development, full-stack web development, and cloud technologies. I enjoy building practical applications that solve real-world problems while continuously improving my programming and problem-solving skills. My experience includes developing applications using Python, JavaScript, React, Node.js, Express, MongoDB, HTML, CSS, and SQL, along with exploring cloud platforms and modern development tools. Through internships, hackathons, and personal projects, I've gained hands-on experience in software development, Git-based version control, and collaborative development. I'm passionate about learning new technologies, writing clean and maintainable code, and building software that creates real value. My goal is to begin my career as a Software Engineer, contribute to impactful products, and continuously grow by learning from real-world challenges and experienced professionals.",
  resumeUrl: "/HARSHA Resume.pdf",
  contact: {
    email: "harsharp532@gmail.com",
    phone: "+91 7892074124",
    location: "Mysuru, Karnataka, India",
    github: "https://github.com/Harsha14-Stk",
    linkedin: "www.linkedin.com/in/harsharp-stk14",
    resume: "/HARSHA Resume.pdf",
  },
  education: [
  {
    degree: "Bachelor of Engineering (B.E.) in Computer Science & Engineering",
    org: "K V G College of Engineering, Sullia, Karnataka",
    date: "2023 — 2027",
    desc: "Currently pursuing a Bachelor's degree with coursework in Data Structures, Algorithms, Database Management Systems, Operating Systems, Computer Networks, Cloud Computing, and Software Engineering. Actively involved in internships, hackathons, and software development projects.",
  },
  {
    degree: "Pre-University  (PCMCs)",
    org: "Gopalaswamy Shishuvihara Independent P.U.College (GSI), Mysuru, Karnataka",
    date: "2021 — 2023",
    desc: "Completed Pre-University education with a focus on Physics, Chemistry, Mathematics, and Computer Science, building a strong analytical and problem-solving foundation.",
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    org: "Govt Adarsha Vidyalaya, Nanjangud, Karnataka",
    date: "2016 — 2021",
    desc: "Completed secondary education with a strong academic foundation and active participation in extracurricular activities.",
  },
],
experience: [
  {
    role: "Full Stack Web Developer Intern",
    org: "WebQraft Solutions",
    date: "May 2025 — Present",
    desc: "Developing responsive full-stack web applications using React, Node.js, Express, and MongoDB. Building REST APIs, integrating databases, fixing bugs, and collaborating with mentors to deliver scalable and user-friendly solutions.",
  },
    {
  role: "Hackathon Coordinator",
  org: "Shristi 2026",
  desc: "Led event coordination by assisting participants, managing logistics, collaborating with volunteers, and ensuring the successful execution of the hackathon.",
  date: "2026",
  },
  {
    role: "Python Developer Intern",
    org: "Codec Technologies",
    date: "Aug 2025 — Sep 2025",
    desc: "Developed Python-based applications, optimized application logic through debugging and code refinement, and collaborated with mentors to build reliable software components while strengthening problem-solving skills.",
  },
  {
    role: "Web Development Intern",
    org: "CodeAlpha",
    date: "Aug 2025 — Nov 2025",
    desc: "Designed and developed responsive web applications using HTML, CSS, JavaScript, and modern web technologies. Focused on creating interactive user interfaces and improving overall application performance.",
  },
],
projects: [
  {
    name: "Community SafeZone App",
    path: "~/projects/community-safezone",
    desc: "A community safety application that enables users to report incidents, receive emergency alerts, view nearby safe locations, and access emergency contacts through an interactive map.",
    tags: ["Flutter", "Node.js", "MongoDB"],
    demo: null as string | null,
  },
  {
    name: "AI Document Chatbot",
    path: "~/projects/ai-document-chatbot",
    desc: "An AI-powered document assistant that answers questions from uploaded PDF files using Retrieval-Augmented Generation (RAG), semantic search, and vector embeddings.",
    tags: ["Python", "Flask", "LangChain", "OpenAI API"],
    repo: "https://github.com/Harsha14-Stk/Smart-AI-Document-Chatbot.git",
    demo: null as string | null,
  },
    {
  name: "P M Brothers Food Point Website",
  path: "~/projects/pm-brothers-food-point",
  desc: "A responsive restaurant website developed for P M Brothers Food Point. Customers can browse the menu, explore featured dishes, and place orders instantly through WhatsApp. The website focuses on a simple user experience, mobile responsiveness, and seamless WhatsApp ordering for quick customer interactions.",
  tags: ["React", "JavaScript", "HTML", "CSS", "WhatsApp API"],
  repo: "https://github.com/Harsha14-Stk/pmbrothersfoodpoint.git",
  demo: null as string | null,
},
 {
  name: "AI Sentiment Analyzer",
  path: "~/projects/ai-sentiment-analyzer",
  desc: "An AI-powered sentiment analysis application that predicts the emotional tone of user-entered text. Users can type sentences such as 'I am very happy today' or 'This service is terrible,' and the model classifies the sentiment as Positive, Negative, or Neutral using Natural Language Processing and machine learning techniques.",
  tags: ["Python", "NLP", "Scikit-learn", "Flask","OpenAI API"],
  repo: "https://github.com/Harsha14-Stk/AI-Sentiment-Analyzer.git",
  demo: null as string | null,
},
{
    name: "Sudoku Game",
    path: "~/projects/sudoku-game",
    desc: "An interactive Sudoku puzzle game featuring dynamic puzzle generation, solving algorithms, multiple difficulty levels, and a responsive user interface.",
    tags: ["JavaScript", "HTML", "CSS"],
    repo: "https://github.com/Harsha14-Stk/Sudoku.git",
    demo: null as string | null,
  },
  {
    name: "Age Calculator",
    path: "~/projects/age-calculator",
    desc: "A responsive web application that calculates a user's exact age in years, months, and days based on their date of birth using JavaScript date operations.",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Harsha14-Stk/Age-Calculator.git",
    demo: null as string | null,
  },
],
 certifications: [
  {
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services (AWS)",
    date: "",
  },
  {
    name: "AWS  – Solutions Architecture Job Simulation",
    issuer: "Forage",
    date: "",
  },
  {
    name: "Accenture Nordics – Software Engineering Job Simulation",
    issuer: "Forage",
    date: "",
  },
  {
    name: "Deloitte Australia – Technology Job Simulation",
    issuer: "Forage",
    date: "",
  },
  {
    name: "Python Developer Internship Certificate",
    issuer: "Codec Technologies",
    date: "",
  },
  {
    name: "Web Development Internship",
    issuer: "CodeAlpha",
    date: "",
  },
  {
    name: "Event Volunteer – Savishkar National Workshop",
    issuer: "Savishkar karnataka south zone",
    type: "Volunteer",
    date: "",
  },
  {
    name: "Git in Action Workshop",
    issuer: "KVGOSC (KVG Open Source Community)",
    type: "Certificate of Participation",
    date: "",
  },
  {
    name: "IBM Dev Day: AI Demystified",
    issuer: "IBM",
    type: "Certificate of Participation",
    date: "",
  },
],
skills: {
  Languages: [
    ["C", ""],
    ["Python", ""],
    ["JavaScript", ""],
    ["TypeScript", ""],
    ["Java", ""],
    ["SQL", ""],
  ],
  "Web Development": [
    ["HTML5", ""],
    ["CSS3", ""],
    ["React", ""],
    ["Tailwind CSS", ""],
    ["Node.js", ""],
    ["Flask", ""],
    ["REST APIs", ""],
  ],
  Databases: [
    ["MongoDB", ""],
    ["MySQL", ""],
    ["SQLite", ""],
  ],
  "Cloud & Tools": [
    ["AWS", ""],
    ["Git", ""],
    ["GitHub", ""],
    ["VS Code", ""],
    ["Postman", ""],
  ],
  "AI & ML": [
    ["Machine Learning", ""],
    ["Natural Language Processing", ""],
    ["OpenAI API", ""],
  ],
  Concepts: [
    ["Data Structures", ""],
    ["Algorithms", ""],
    ["OOP", ""],
    ["DBMS", ""],
    ["Operating Systems", ""],
    ["Computer Networks", ""],
  ],
} as Record<string, [string, string][]>,
}

export default data;
export type PortfolioData = typeof data;