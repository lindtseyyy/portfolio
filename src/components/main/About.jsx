import { FaJava } from "react-icons/fa";
import { LuBanknote, LuFileCheck2, LuHeartPulse, LuNetwork } from "react-icons/lu";
import {
  SiAndroid, SiClaude, SiDocker, SiExpress, SiFastapi, SiFlask, SiFlutter, SiGit,
  SiGithub, SiJavascript, SiLinux, SiMysql, SiNextdotjs, SiNodedotjs, SiNumpy,
  SiOllama, SiOpenai, SiOpencv, SiPandas, SiPostgresql, SiPython, SiPytorch,
  SiReact, SiScikitlearn, SiSpringboot, SiSqlite, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import Skill from "../Skill";
import Education from "../Education";
import Project from "../Project";
import Certification from "../Certification";
import PortfolioImage from "../PortfolioImage";

import { ProfileLinks } from "./Profile";

const skillGroups = [
  { title: "Languages & Databases", skills: [
    ["Python", SiPython], ["Java", FaJava], ["JavaScript", SiJavascript], ["TypeScript", SiTypescript],
    ["PostgreSQL", SiPostgresql], ["MySQL", SiMysql], ["SQLite", SiSqlite],
  ] },
  { title: "Web & Mobile", skills: [
    ["React", SiReact], ["Next.js", SiNextdotjs], ["Tailwind CSS", SiTailwindcss],
    ["Spring Boot", SiSpringboot], ["Express.js", SiExpress], ["Node.js", SiNodedotjs],
    ["Flask", SiFlask], ["FastAPI", SiFastapi], ["REST APIs", LuNetwork],
    ["Flutter", SiFlutter], ["React Native", SiReact],
  ] },
  { title: "AI/ML & Data", skills: [
    ["PyTorch", SiPytorch], ["OpenCV", SiOpencv], ["YOLO"], ["Tesseract"],
    ["Scikit-learn", SiScikitlearn], ["Pandas", SiPandas], ["NumPy", SiNumpy],
    ["Matplotlib"], ["Seaborn"],
  ] },
  { title: "Tools & Platforms", skills: [
    ["Docker", SiDocker], ["Git", SiGit], ["GitHub", SiGithub], ["Linux", SiLinux],
    ["VS Code", VscVscode], ["Android", SiAndroid], ["Ollama", SiOllama],
    ["Codex", SiOpenai], ["Claude Code", SiClaude], ["Antigravity"],
  ] },
];

const leadershipActivities = [
  {
    title: "Build-Off Hackathon: Business Edition",
    role: "Final Round Participant",
    organizer: "Internet of Things Conference Philippines & 1st AI Philippine Expo — Mandaluyong City",
    date: "November 2026",
    logo: "/iot-conference-ai-expo.webp",
    wideLogo: true,
  },
  {
    title: "CodeKada: The Online Hackathon",
    role: "Participant",
    organizer: "DevKada Philippines — Online",
    date: "May 2026",
    logo: "/devkada-logo.webp",
  },
  {
    title: "Computer Science Study Group",
    role: "Tutor",
    organizer: "Technological Institute of the Philippines–Quezon City",
    date: "August 2025 – November 2025",
    logo: "/tiplogo.png",
  },
];

const projects = [
  {
    title: "Optical Clinic Management System (Client Project)",
    imgsrc: "/mm-torres-optical-logo.webp",
    viewCodeLink: "https://github.com/lindtseyyy/mmtorresoptical",
    descriptions: [
      "A full-stack system in development for patient records, inventory, and point-of-sale operations. Its patient and inventory modules digitize clinic workflows, with features based on client requirements.",
    ],
    techstack: ["React", "TypeScript", "Spring Boot", "PostgreSQL"],
  },
  {
    title: "CardioSentry — AI ECG Screening System (Thesis Project)",
    visualIcon: LuHeartPulse,
    viewCodeLink: "https://github.com/lindtseyyy/cardiosentry-application",
    descriptions: [
      "A screening prototype that analyzes smartphone photos of 12-lead ECGs. It uses OpenCV to detect the sheet, correct perspective, and check image quality, and includes scan history and Grad-CAM visualizations. The thesis reports 93.0% mAP and 0.989 macro AUROC across 12 labels on held-out data.",
    ],
    techstack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "PyTorch", "OpenCV"],
  },
  {
    title: "SuriQ AI — AI Procurement Verification System",
    visualIcon: LuFileCheck2,
    viewCodeLink: "https://github.com/solarkinn/suriq-ai",
    descriptions: [
      "Verifies construction procurement documents by parsing PDF, Excel, and Word files and applying OCR where needed. It flags discrepancies in specifications, quantities, and prices with references to the source documents.",
    ],
    techstack: ["Next.js", "TypeScript", "Python", "FastAPI", "SQLite", "Tesseract", "Ollama"],
  },
  {
    title: "Philippine Currency Detector Application",
    visualIcon: LuBanknote,
    viewCodeLink: "https://github.com/DrPixels/currency-recognition-app",
    descriptions: [
      "Recognizes Philippine bills and coins in real time with YOLO, with spoken feedback and Android TalkBack support for visually impaired users.",
    ],
    techstack: ["Flutter", "YOLO", "Android"],
  },
  {
    title: "Fake News Detector",
    imgsrc: "fake_news_detector_logo.png",
    viewCodeLink: "https://github.com/lindtseyyy/fake-news-detector-gemini-grounding.git",
    descriptions: [
      "Built a Vertex AI–powered web app that verifies news by comparing claims with real-time sources and providing confidence scores with supporting evidence, going beyond typical binary classification.",
    ],
    techstack: ["React", "Flask", "Vertex AI", "Docker", "Git"],
  },
];

const About = () => {
  return (
    <div className="grid gap-16">
      <section aria-labelledby="about-heading">
        <h2 id="about-heading" className="section-heading">About Me</h2>
        <div className="about-intro card-main grid grid-cols-1 md:grid-cols-3">
          <div className="min-w-0 p-6 md:col-span-2">
            <p className="text-sm leading-relaxed text-neutral-300">
              I'm a 4th-year Computer Science student with a passion for building
              impactful AI-powered solutions. I bridge machine learning and
              software development to design intelligent systems that go beyond
              theory — from ideation and model training to integration and
              deployment.
            </p>
            <h3>Interests</h3>
            <div className="flex flex-wrap gap-2">
              <Skill skillTitle="Artificial Intelligence" />
              <Skill skillTitle="Machine Learning" />
              <Skill skillTitle="NLP" />
              <Skill skillTitle="Computer Vision" />
              <Skill skillTitle="Generative AI" />
              <Skill skillTitle="Full-Stack Development" />
              <Skill skillTitle="Mobile App Development" />
              <Skill skillTitle="Cloud Computing" />
            </div>
          </div>
          <ProfileLinks />
        </div>
      </section>

      <section aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="section-heading">Skills</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {skillGroups.map(({ title, skills }) => (
            <div key={title} className="card-sub flex flex-col justify-start p-5">
              <h3 className="mb-3 text-xs font-semibold tracking-wider text-neutral-400 uppercase md:text-sm">{title}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map(([name, icon]) => <Skill key={name} skillTitle={name} icon={icon} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="education-heading">
        <h2 id="education-heading" className="section-heading">Education</h2>
        <Education
          logo="tiplogo.png"
          degree="Bachelor of Science in Computer Science"
          location="Technological Institute of the Philippines - Quezon City"
          duration="Aug 2021 – Present"
        />
      </section>

      <section aria-labelledby="certifications-heading">
        <h2 id="certifications-heading" className="section-heading">Certifications</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Certification
            logo="sap-logo.svg"
            title="SAP Certified - SAP Generative AI Developer"
            description="SAP"
            duration="Nov 2026 – Nov 2027"
            credentialUrl="https://www.credly.com/badges/e2ee3576-1800-4da7-b849-4f8a6846e74b/public_url"
          />
          <Certification
            logo="sap-logo.svg"
            title="SAP Certified - Back-End Developer - ABAP Cloud"
            description="SAP"
            duration="Nov 2026 – Nov 2027"
            credentialUrl="https://www.credly.com/badges/a6043e4b-f171-41f7-b93d-622d3964a42a/public_url"
          />
          <Certification
            logo="topcitlogo.png"
            title="Level 4 (Proficient) - 799 Points"
            description="TOPCIT (Test of Practical Competency in IT)"
            duration="Dec 2025 – Present"
          />
          <Certification
            logo="oraclecloud.png"
            title="OCI 2025 Certified AI Data Science Professional"
            description="Oracle · 1Z0-1110-25"
            duration="Aug 2025 – Aug 2027"
          />
          <Certification
            logo="oraclecloud.png"
            title="OCI 2025 Certified AI Foundations Associate"
            description="Oracle · 1Z0-1122-25"
            duration="Jul 2025 – Jul 2027"
          />
        </div>
      </section>

      <section aria-labelledby="leadership-heading">
        <h2 id="leadership-heading" className="section-heading">Leadership &amp; Activities</h2>
        <ul role="list" className="grid grid-cols-1 gap-4">
          {leadershipActivities.map(({ title, role, organizer, date, logo, wideLogo }) => (
            <li
              key={title}
              className="card-sub flex items-center gap-4 p-4 md:p-5"
            >
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-white md:text-base">{title}</h3>
                <p className="mt-0.5 text-sm text-neutral-300">{role}</p>
                <p className="text-sm text-neutral-400">{organizer}</p>
                <p className="mt-1 font-mono text-xs text-neutral-400">{date}</p>
              </div>
              <PortfolioImage
                src={logo}
                alt=""
                className={`logo-frame h-18! p-1! ${wideLogo ? "w-[42%]! max-w-36 sm:w-48! sm:max-w-full" : "w-18! max-w-full"}`}
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="section-heading section-heading-compact">Projects</h2>
        <div className="grid grid-cols-1 gap-4">
          {projects.map((project) => <Project key={project.title} {...project} />)}
        </div>
      </section>

    </div>
  );
};

export default About;
