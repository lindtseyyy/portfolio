import { FaGithub } from "react-icons/fa";
import { LuArrowUpRight } from "react-icons/lu";
import PortfolioImage from "./PortfolioImage";
import Skill from "./Skill";

const projectVisualClass = "flex aspect-[2/1] max-w-64 items-center justify-center overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 p-2";

const Project = ({ imgsrc, visualIcon: VisualIcon, title, descriptions, techstack, viewCodeLink, liveDemoLink }) => (
  <article className={`card-main grid max-w-3xl grid-cols-1 items-center gap-4 p-4 md:p-5${imgsrc || VisualIcon ? " md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)]" : ""}`}>
    {imgsrc ? (
      <PortfolioImage src={imgsrc} alt="" className={projectVisualClass} />
    ) : VisualIcon ? (
      <div className={projectVisualClass}>
        <VisualIcon className="size-12 text-neutral-400" aria-hidden="true" />
      </div>
    ) : null}
    <div className="flex min-w-0 flex-col gap-2.5">
      <h3 className="text-xl leading-tight font-semibold text-white">{title}</h3>
      {descriptions?.map((description) => (
        <p key={description} className="text-sm leading-normal text-neutral-300">{description}</p>
      ))}
      <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
        {techstack?.map((skill) => (
          <li key={skill}>
            <Skill skillTitle={skill} compact />
          </li>
        ))}
      </ul>
      {(viewCodeLink || liveDemoLink) && (
        <div className="flex flex-wrap items-center gap-3">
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
