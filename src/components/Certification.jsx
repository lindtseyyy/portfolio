import React from "react";
import Skill from "./Skill";

const Certification = ({ logo, title, description, duration, addtlClass, credentialUrl }) => {
  return (
    <>
      <div className="border-l-2 border-neutral-600 pl-6 py-1">
        {/** Role */}
        <div className="flex gap-x-4 mb-2 items-center">
          <div>
            <img
              src={logo}
              alt=""
              className={`${
                addtlClass ? addtlClass : "rounded-full min-w-24 h-24 w-24"
              }`}
            />
          </div>
          <div>
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="text-sm">{description}</p>
            {duration && <p className="text-sm text-neutral-400">{duration}</p>}
            {credentialUrl && (
              <a
                className="inline-flex min-h-6 items-center text-sm text-neutral-300 underline hover:text-neutral-50"
                href={credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View on Credly: ${title}`}
              >
                View on Credly
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Certification;
