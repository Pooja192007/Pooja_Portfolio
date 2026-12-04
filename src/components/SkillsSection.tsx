import { SKILL_CATEGORIES } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Technical Skills
            </h2>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              Core languages, web technologies, databases, and workflow tools
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-xl border border-white/[0.08] bg-[#0D1117] p-6 transition-colors duration-150 hover:border-white/[0.16]"
            >
              <h3 className="text-base font-semibold text-white">{category.title}</h3>

              <ul className="mt-4 divide-y divide-white/[0.06]">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="py-2 text-sm text-[#D1D5DB] first:pt-0 last:pb-0"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
