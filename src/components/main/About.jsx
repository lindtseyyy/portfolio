import { FaJava } from "react-icons/fa";
import { LuDatabase, LuNetwork, LuOrbit, LuTerminal } from "react-icons/lu";
import {
  SiClaude, SiDocker, SiFlask, SiFlutter, SiGit, SiJavascript, SiLinux,
  SiMongodb, SiNodedotjs, SiOpenai, SiPython, SiReact, SiSpringboot, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import Skill from "../Skill";
import Education from "../Education";
import Project from "../Project";
import Certification from "../Certification";

import { ProfileLinks } from "./Profile";

const skillGroups = [
  { title: "Languages", skills: [
    ["JavaScript", SiJavascript], ["TypeScript", SiTypescript], ["Python", SiPython], ["Java", FaJava],
  ] },
  { title: "Frontend & UI", skills: [
    ["React", SiReact], ["React Native", SiReact], ["Flutter", SiFlutter], ["Tailwind CSS", SiTailwindcss],
  ] },
  { title: "Backend & Data", skills: [
    ["Node.js", SiNodedotjs], ["Spring Boot", SiSpringboot], ["Flask", SiFlask],
    ["REST APIs", LuNetwork], ["SQL", LuDatabase], ["MongoDB", SiMongodb],
  ] },
  { title: "DevOps & Tools", skills: [
    ["Docker", SiDocker], ["Git", SiGit], ["Linux", SiLinux],
    ["VS Code", VscVscode], ["Claude Code", SiClaude], ["Codex", SiOpenai], ["omp", LuTerminal],
    ["Antigravity", LuOrbit],
  ] },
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

      <section aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="section-heading section-heading-compact">Projects</h2>
        <Project
          imgsrc="fake_news_detector_logo.png"
          viewCodeLink="https://github.com/lindtseyyy/fake-news-detector-gemini-grounding.git"
          title="Fake News Detector"
          descriptions={[
            "Built a Vertex AI–powered web app that verifies news by comparing claims with real-time sources and providing confidence scores with supporting evidence, going beyond typical binary classification.",
          ]}
          techstack={["React", "Flask", "Vertex AI", "Docker", "Git"]}
        />
      </section>

    </div>
  );
};

export default About;
