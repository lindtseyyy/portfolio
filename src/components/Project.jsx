import { FaGithub } from "react-icons/fa";
import { LuArrowUpRight } from "react-icons/lu";
import Skill from "./Skill";

const Project = ({ imgsrc, title, descriptions, techstack, viewCodeLink, liveDemoLink }) => (
  <article className="card-main grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-2 md:p-8">
    <div className="flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-3">
      <img src={imgsrc} alt="" className="size-full object-contain" />
    </div>
    <div className="flex min-w-0 flex-col gap-4">
      <h3 className="text-xl font-semibold text-white md:text-2xl">{title}</h3>
      {descriptions?.map((description) => (
        <p key={description} className="text-sm leading-relaxed text-neutral-300">{description}</p>
      ))}
      <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
        {techstack?.map((skill) => (
          <li key={skill}>
            <Skill skillTitle={skill} />
          </li>
        ))}
      </ul>
      {(viewCodeLink || liveDemoLink) && (
        <div className="flex flex-wrap items-center gap-4 pt-2">
          {viewCodeLink && (
            <a className="text-action" href={viewCodeLink} target="_blank" rel="noopener noreferrer">
              <FaGithub className="size-4" aria-hidden="true" />
              View Code
              <LuArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
          {liveDemoLink && (
            <a className="text-action" href={liveDemoLink} target="_blank" rel="noopener noreferrer">
              Live Demo
              <LuArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </div>
  </article>
);

export default Project;
