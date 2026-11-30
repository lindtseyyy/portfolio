const Education = ({ logo, degree, location, duration }) => (
  <div className="card-main flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between md:p-8">
    <div className="flex min-w-0 items-center gap-3">
      <div className="logo-frame">
        <img src={logo} alt="" className="h-full w-full object-contain" />
      </div>
      <div className="min-w-0">
        <h3 className="text-base font-semibold text-white md:text-lg">{degree}</h3>
        <p className="text-xs text-neutral-400 md:text-sm">{location}</p>
      </div>
    </div>
    <span className="self-start whitespace-nowrap rounded-full border border-neutral-700/50 px-3 py-1 font-mono text-xs text-neutral-500 md:ml-auto md:self-center">
      {duration}
    </span>
  </div>
);

export default Education;
