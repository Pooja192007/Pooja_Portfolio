import { ACHIEVEMENTS } from '../data/portfolio';

export function AchievementsSection() {
  return (
    <section id="achievements" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Achievements &amp; Activities
          </h2>
          <p className="mt-2 text-sm text-[#9CA3AF]">
            Athletics, student sports leadership, and technical community coordination
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0D1117] p-6"
            >
              <div>
                <p className="text-xs font-medium text-[#93C5FD]">{item.category}</p>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#D1D5DB]">
                  {item.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
