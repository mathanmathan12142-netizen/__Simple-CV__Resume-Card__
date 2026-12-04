import { useState } from 'react';
import { ArrowUpRight, Mail, User } from 'lucide-react';
import { KEY_HIGHLIGHTS, PROFILE } from '../data/cvData';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="overview" className="border-b border-zinc-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#2563EB]">
                {PROFILE.educationShort} · {PROFILE.experienceDuration} Experience
              </p>

              <h1
                className="mt-4 font-display text-[clamp(2.5rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-zinc-950"
                style={{ textWrap: 'balance' }}
              >
                {PROFILE.name}
              </h1>

              <p className="mt-3 text-lg font-medium text-zinc-700">
                {PROFILE.experienceHeadline}
              </p>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600">
                {PROFILE.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Get in Touch</span>
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:border-zinc-950 hover:bg-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>View Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-5 pl-1 text-sm font-medium text-zinc-600">
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-zinc-950 whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span className="text-zinc-300" aria-hidden="true">
                  /
                </span>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors duration-150 hover:text-zinc-950 whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100">
              {!imageFailed ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Formal portrait of Madhanraj D"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full max-h-[440px] lg:max-h-none object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 p-8 text-center">
                  <User className="h-12 w-12 text-zinc-400" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-semibold text-zinc-700">
                    {PROFILE.name}
                  </p>
                  <p className="text-xs text-zinc-500">{PROFILE.educationShort}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-zinc-200 border-t border-zinc-200 pt-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {KEY_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-4 sm:py-3 ${
                idx === 0 ? 'lg:pr-6' : idx === KEY_HIGHLIGHTS.length - 1 ? 'lg:pl-6' : 'lg:px-6'
              }`}
            >
              <p className="font-display text-xl font-bold tracking-tight text-zinc-950 tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-800">{item.label}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
