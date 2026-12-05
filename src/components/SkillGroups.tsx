import type { SkillGroup } from '../data/skills'

interface SkillGroupsProps {
  groups: SkillGroup[]
}

function SkillGroups({ groups }: SkillGroupsProps) {
  return (
    <div className="space-y-4">
      {groups.map((group) => (
        <section
          key={group.category}
          aria-label={`${group.category} skills`}
          className="rounded-2xl border border-line bg-surface p-5 sm:p-6"
        >
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            {group.category}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line px-3 py-1.5 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default SkillGroups
