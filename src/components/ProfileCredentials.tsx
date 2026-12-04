import { EDUCATION_ITEMS, EXPERIENCE_ITEMS, SKILLS } from '../data/cvData';

export function ProfileCredentials() {
  return (
    <>
      <section id="education" className="border-b border-zinc-200 bg-[#F8F9FA]">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                01. Academic Background
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Education
              </h2>

              <div className="mt-8 space-y-8">
                {EDUCATION_ITEMS.map((edu) => (
                  <article
                    key={edu.degree}
                    className="print-break-inside-avoid rounded-2xl border border-zinc-200 bg-white p-7"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-medium text-zinc-500">
                      <span>Undergraduate Engineering Degree</span>
                      <span aria-hidden="true">·</span>
                      <span>CSBS</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-zinc-950">
                      {edu.degree}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      {edu.description}
                    </p>

                    <div className="mt-6 border-t border-zinc-100 pt-5">
                      <p className="text-xs font-semibold text-zinc-900">
                        Core Curriculum Focus
                      </p>
                      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {edu.coursework.map((course) => (
                          <li
                            key={course}
                            className="text-sm text-zinc-600"
                          >
                            — {course}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                02. Practical Background
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Experience
              </h2>

              <div className="mt-8 space-y-8">
                {EXPERIENCE_ITEMS.map((exp) => (
                  <article
                    key={exp.title}
                    className="print-break-inside-avoid rounded-2xl border border-zinc-200 bg-white p-7"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-medium text-zinc-500">
                      <span>{exp.organization}</span>
                      <span className="font-mono font-semibold text-zinc-900 tabular-nums">
                        {exp.period}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-zinc-950">
                      {exp.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      {exp.description}
                    </p>

                    <div className="mt-6 border-t border-zinc-100 pt-5">
                      <p className="text-xs font-semibold text-zinc-900">
                        Engineering Deliverables
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {exp.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="text-sm leading-relaxed text-zinc-600"
                          >
                            — {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                03. Core Technical Stack
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
                Programming Languages &amp; Competencies
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-600">
              Three primary systems and application languages paired with HTML, CSS, and JavaScript web implementation.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SKILLS.map((skill) => (
              <div
                key={skill.language}
                className="print-break-inside-avoid flex flex-col justify-between rounded-2xl border border-zinc-200 bg-[#F8F9FA] p-7 transition-colors duration-150 hover:border-zinc-300"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                      {skill.language}
                    </h3>
                    <span className="font-mono text-xs font-medium text-zinc-400 tabular-nums">
                      {skill.index}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-[#2563EB]">
                    {skill.focus}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {skill.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-zinc-200/80 pt-5">
                  {skill.capabilities.map((cap) => (
                    <li key={cap} className="text-sm text-zinc-700">
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-zinc-200 pt-6 text-sm text-zinc-600">
            <span className="font-semibold text-zinc-900">Additional Foundations:</span>
            <span>HTML5</span>
            <span aria-hidden="true" className="text-zinc-300">·</span>
            <span>CSS3</span>
            <span aria-hidden="true" className="text-zinc-300">·</span>
            <span>JavaScript</span>
            <span aria-hidden="true" className="text-zinc-300">·</span>
            <span>Machine Learning</span>
            <span aria-hidden="true" className="text-zinc-300">·</span>
            <span>Network Security</span>
            <span aria-hidden="true" className="text-zinc-300">·</span>
            <span>Git &amp; GitHub</span>
          </div>
        </div>
      </section>
    </>
  );
}
