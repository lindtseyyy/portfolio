import Skill from "./Skill";

const Experience = ({ role, location, duration, contributions, skills }) => (
  <article className="card-main flex flex-col gap-4 p-6 md:p-8">
    <div className="flex items-start gap-3">
      <div className="logo-frame">
        <img src="tiplogo.png" alt="" className="h-full w-full object-contain" />
      </div>
      <div className="min-w-0">
        <h3 className="text-base font-semibold text-white md:text-lg">{role}</h3>
        <p className="text-xs text-neutral-400 md:text-sm">{location}</p>
        <p className="mt-1 font-mono text-xs text-neutral-500">{duration}</p>
      </div>
    </div>
    {contributions?.length > 0 && (
      <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed text-neutral-300">
        {contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
      </ul>
    )}
    {skills?.length > 0 && (
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => <Skill key={skill} skillTitle={skill} />)}
      </div>
    )}
  </article>
);

export default Experience;
