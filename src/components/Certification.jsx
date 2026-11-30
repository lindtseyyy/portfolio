import { LuArrowUpRight } from "react-icons/lu";

const Certification = ({ logo, title, description, duration, credentialUrl }) => {
  const Card = credentialUrl ? "a" : "article";
  const linkProps = credentialUrl
    ? { href: credentialUrl, target: "_blank", rel: "noopener noreferrer" }
    : undefined;

  return (
    <Card
      {...linkProps}
      className={`card-sub group relative flex items-start gap-4 p-4 md:p-5${credentialUrl ? " interactive-card" : ""}`}
    >
      <div className="logo-frame">
        <img src={logo} alt="" className="h-full w-full object-contain" />
      </div>
      <div className="min-w-0">
        <h3
          className={`line-clamp-2 text-sm font-semibold text-white md:text-base${credentialUrl ? " pr-5" : ""}`}
          title={title}
        >
          {title}
        </h3>
        <p className="mt-0.5 text-xs text-neutral-400 md:text-sm">{description}</p>
        <p className="mt-1 font-mono text-xs text-neutral-500">{duration}</p>
      </div>
      {credentialUrl && (
        <LuArrowUpRight
          aria-hidden="true"
          className="absolute top-4 right-4 size-4 text-neutral-400 transition-colors group-hover:text-white group-focus-visible:text-white motion-reduce:transition-none md:top-5 md:right-5"
        />
      )}
    </Card>
  );
};

export default Certification;
