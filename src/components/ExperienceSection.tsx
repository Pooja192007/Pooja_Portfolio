import { EXPERIENCE_AND_ACTIVITIES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#93C5FD]">
              Leadership &amp; Community
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Experience &amp; Activities
            </h2>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              Student sports leadership and technical community coordination at REVA University
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {EXPERIENCE_AND_ACTIVITIES.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-white/[0.08] bg-[#0D1117] p-6 transition-colors duration-150 hover:border-white/[0.18]"
              >
                <p className="text-xs font-medium text-[#93C5FD]">{item.category}</p>
                <h3 className="mt-2.5 text-lg font-semibold text-white">{item.role}</h3>
                <p className="mt-1 text-sm font-medium text-[#D1D5DB]">{item.organization}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

