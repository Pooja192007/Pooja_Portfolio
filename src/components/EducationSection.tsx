import { EDUCATION } from '../data/portfolio';

export function EducationSection() {
  return (
    <section id="education" className="border-b border-white/[0.08] bg-[#090C11] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#93C5FD]">
              Academics
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Education
            </h2>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              University degree and foundational schooling
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {EDUCATION.map((item) => (
                <article
                  key={item.id}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <p className="font-mono text-xs tabular-nums text-[#93C5FD]">
                      {item.period}
                    </p>
                    <p className="mt-1 text-xs text-[#9CA3AF]">{item.status}</p>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="text-lg font-semibold text-white">{item.degree}</h3>
                    <p className="mt-1 text-sm font-medium text-[#D1D5DB]">
                      {item.institution}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                      {item.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
