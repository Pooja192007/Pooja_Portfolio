import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, Eye, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  onOpenResumePreview: () => void;
}

export function ContactSection({ onOpenResumePreview }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setStatusMessage('Please fill in your name, email address, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Contact from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setStatusMessage('Opening your default email application with the drafted message.');
  };

  return (
    <section id="contact" className="bg-[#090C11] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-14 rounded-2xl border border-white/[0.08] bg-gradient-to-r from-[#0E131B] to-[#0B0F17] p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-medium text-[#93C5FD]">Resume</p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white">
                Download Curriculum Vitae
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#9CA3AF]">
                Access a downloadable PDF copy of my academic details, technical skills, projects, and campus activities.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/[0.14] bg-[#0D1117] px-4 py-2.5 text-sm font-medium text-[#E5E7EB] whitespace-nowrap transition-colors duration-150 hover:border-white/[0.24] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <Eye className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                <span>Preview Summary</span>
              </button>

              <a
                href={PROFILE.resume.path}
                download={PROFILE.resume.fileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Contact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
              Open to internship opportunities, collaborative web and AI/ML projects, and technical community initiatives.
            </p>

            <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <div className="flex items-center justify-between gap-4 py-4">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm font-medium text-[#E5E7EB] transition-colors duration-150 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                  <span className="truncate">{PROFILE.contact.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#0D1117] px-3 py-1.5 text-xs font-medium text-[#D1D5DB] whitespace-nowrap transition-colors duration-150 hover:border-white/[0.2] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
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

              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 py-4 text-sm font-medium text-[#E5E7EB] transition-colors duration-150 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <span className="text-xs text-[#9CA3AF]">Connect on LinkedIn</span>
              </a>

              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 py-4 text-sm font-medium text-[#E5E7EB] transition-colors duration-150 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <span className="text-xs text-[#9CA3AF]">View Repositories</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.08] bg-[#0D1117] p-6 sm:p-8"
              noValidate
            >
              <h3 className="text-lg font-semibold text-white">Send a Message</h3>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Compose a message below to open a pre-filled email directly to {PROFILE.contact.email}.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#D1D5DB]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#07090D] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#D1D5DB]">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-white/[0.1] bg-[#07090D] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#D1D5DB]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-white/[0.1] bg-[#07090D] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              {statusMessage && (
                <p role="status" className="mt-4 text-xs font-medium text-[#93C5FD]">
                  {statusMessage}
                </p>
              )}

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
