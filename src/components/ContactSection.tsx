import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/cvData';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'mobile' | 'message' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'mobile' | 'message') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setFormNotice('Clipboard access was unavailable; please copy the contact details directly.');
    }
  };

  const handleComposeMailto = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = messageBody.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormNotice('Please enter your name, email address, and message before continuing.');
      return;
    }

    const subject = encodeURIComponent(`CV Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nReply Email: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    setFormNotice('Opening your default email client with your pre-filled message.');
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
              05. Direct Contact
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl">
              Contact Details &amp; Profiles
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-600">
              Available for software engineering roles, B.Tech CSBS project collaborations, and technical interviews across Java, Python, and C++ systems.
            </p>

            <div className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
              <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500">Email Address</p>
                  <a
                    href={`mailto:${PROFILE.contact.email}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 hover:text-[#2563EB] break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                    <span>{PROFILE.contact.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.contact.email, 'email')}
                  className="no-print inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-zinc-400 hover:text-zinc-950 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-xs font-medium text-zinc-500">Mobile Number</p>
                  <a
                    href={`tel:${PROFILE.contact.mobile}`}
                    className="mt-1 inline-flex items-center gap-2 font-mono text-sm font-semibold text-zinc-950 hover:text-[#2563EB] tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                    <span>{PROFILE.contact.mobile}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.contact.mobile, 'mobile')}
                  className="no-print inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-zinc-400 hover:text-zinc-950 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'mobile' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500">GitHub</p>
                  <a
                    href={PROFILE.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-[#2563EB] break-all"
                  >
                    <span>github.com/mathanmathan12142-netizen</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-500">LinkedIn</p>
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 hover:text-[#2563EB] break-all"
                  >
                    <span>linkedin.com/in/madhanraj-d-937a0943a</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="no-print lg:col-span-6">
            <div className="rounded-2xl border border-zinc-200 bg-[#F8F9FA] p-7 sm:p-8">
              <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-zinc-600">
                Draft an email inquiry addressed directly to {PROFILE.contact.email}.
              </p>

              <form onSubmit={handleComposeMailto} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-zinc-800"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter or hiring manager name"
                    className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-zinc-800"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-zinc-800"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Role details, project collaboration, or interview availability..."
                    className="mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none"
                    required
                  />
                </div>

                {formNotice && (
                  <p className="text-xs font-medium text-[#2563EB]" role="status">
                    {formNotice}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `To: ${PROFILE.contact.email}\nFrom: ${senderName || 'Sender'} (${senderEmail || 'N/A'})\n\n${messageBody}`,
                        'message'
                      )
                    }
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-colors duration-150 hover:border-zinc-500 cursor-pointer"
                  >
                    {copiedField === 'message' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Draft</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
