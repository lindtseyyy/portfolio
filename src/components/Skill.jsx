const Skill = ({ skillTitle, icon: Icon }) => (
  <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-700/50 bg-neutral-800/60 px-3 py-1 text-xs font-medium text-neutral-300 transition-colors hover:border-emerald-400/50 hover:text-emerald-300 motion-reduce:transition-none">
    {Icon && <Icon aria-hidden="true" focusable="false" className="size-3.5 shrink-0" />}
    {skillTitle}
  </span>
);

export default Skill;
