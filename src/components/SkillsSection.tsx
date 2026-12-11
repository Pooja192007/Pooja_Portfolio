import { SKILL_CATEGORIES } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#93C5FD]">
            Capabilities
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Technical Skills
          </h2>
          <p className="mt-2 text-sm text-[#9CA3AF]">
            Languages, web technologies, databases, developer tools, and AI/ML foundations used across projects and coursework
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-xl border border-white/[0.08] bg-[#0D1117] p-6 transition-colors duration-150 hover:border-white/[0.18]"
            >
              <h3 className="text-base font-semibold text-white">{category.title}</h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-md border border-white/[0.09] bg-[#131922] px-2.5 py-1 text-xs font-medium text-[#D1D5DB]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
