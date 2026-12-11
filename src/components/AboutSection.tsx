import { PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-wider text-[#93C5FD]">
              Introduction
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              About Me
            </h2>
            <p className="mt-2 text-sm text-[#9CA3AF]">
              Academic background, technical direction, and campus involvement
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="max-w-2xl space-y-5 text-base leading-relaxed text-[#D1D5DB]">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium text-[#9CA3AF]">Academic Track</p>
                <p className="mt-1.5 text-sm font-medium text-white">
                  B.Tech CSE (AI &amp; ML)
                </p>
                <p className="mt-0.5 text-sm text-[#9CA3AF]">
                  {PROFILE.university} · {PROFILE.currentYear}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#9CA3AF]">Technical Focus</p>
                <p className="mt-1.5 text-sm font-medium text-white">
                  AI &amp; ML · Full-Stack Dev
                </p>
                <p className="mt-0.5 text-sm text-[#9CA3AF]">
                  React · TypeScript · Python · Supabase
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#9CA3AF]">Campus Roles</p>
                <p className="mt-1.5 text-sm font-medium text-white">
                  Leadership &amp; Community
                </p>
                <p className="mt-0.5 text-sm text-[#9CA3AF]">
                  Orion Sports Co-Lead · AiFi Coordinator
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
