import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CalendarCheck,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ContactProps {
  onOpenBooking: (optionId?: string) => void;
}

export function Contact({ onOpenBooking }: ContactProps) {
  const { contact, hero } = portfolioData;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [readyWhatsappUrl, setReadyWhatsappUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(contact.managementPhone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please include a message (at least 10 characters).');
      return;
    }

    const formatted = `Hello Management (${hero.fullName} / ${hero.knownAs}),\nName: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    setReadyWhatsappUrl(`${contact.managementWhatsapp}?text=${encodeURIComponent(formatted)}`);
  };

  return (
    <section
      id="contact"
      className="bg-[#F3EEE2] dark:bg-[#0E1713] py-16 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#0D5C3E] dark:text-[#3ECF8E]">
              Get in Touch
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1A2420] dark:text-[#F4F1EA]">
              {contact.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#485952] dark:text-[#B9C4BE]">
              {contact.subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0D5C3E] dark:bg-[#3ECF8E] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap shrink-0 transition-colors hover:bg-[#09452E] dark:hover:bg-[#5AD9A1]"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Quick Booking Flow</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Management Bookings & Reservations Card with Call + Copy */}
          <div className="rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6">
            <div className="flex items-center justify-between">
              <Phone className="h-5 w-5 text-[#0D5C3E] dark:text-[#3ECF8E]" />
              <button
                type="button"
                onClick={handleCopyNumber}
                aria-label="Copy management phone number"
                className="inline-flex items-center gap-1 rounded-md border border-[#E3DDD0] dark:border-[#1E3328] px-2.5 py-1 text-xs font-medium text-[#485952] dark:text-[#B9C4BE] hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0D5C3E] dark:text-[#3ECF8E]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <p className="mt-4 font-display text-lg font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
              Bookings &amp; Reservations
            </p>
            <p className="mt-1 text-xs text-[#5F7169] dark:text-[#8FA197]">Management Line</p>
            <a
              href={`tel:${contact.managementPhone}`}
              className="mt-1.5 inline-block font-mono text-sm font-semibold text-[#0D5C3E] dark:text-[#3ECF8E] tabular-nums hover:underline"
            >
              {contact.managementPhone}
            </a>
          </div>

          <a
            href={`mailto:${contact.emailPlaceholder}`}
            className="block rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6 transition-colors hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E]"
          >
            <div className="flex items-center justify-between">
              <Mail className="h-5 w-5 text-[#0D5C3E] dark:text-[#3ECF8E]" />
              <ArrowUpRight className="h-4 w-4 text-[#5F7169] dark:text-[#8FA197]" />
            </div>
            <p className="mt-4 font-display text-lg font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
              Email Address
            </p>
            <p className="mt-1.5 font-mono text-xs text-[#A66E1B] dark:text-[#E5B869] break-all">
              {contact.emailPlaceholder}
            </p>
          </a>

          <div className="rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6">
            <MapPin className="h-5 w-5 text-[#0D5C3E] dark:text-[#3ECF8E]" />
            <p className="mt-4 font-display text-lg font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
              Location
            </p>
            <p className="mt-1.5 text-sm text-[#485952] dark:text-[#B9C4BE]">
              {contact.location}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {contact.socials.map((social) => {
              const isExternal = social.urlPlaceholder.startsWith('http');
              return (
                <a
                  key={social.platform}
                  href={social.urlPlaceholder}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="flex min-h-[60px] items-center justify-between rounded-xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] px-5 py-3.5 transition-colors hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E]"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
                      {social.platform}
                    </p>
                    <p className="font-mono text-xs text-[#A66E1B] dark:text-[#E5B869]">
                      {social.handlePlaceholder}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#0D5C3E] dark:text-[#3ECF8E]" />
                </a>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ifa-contact-name"
                    className="block text-sm font-medium text-[#1A2420] dark:text-[#F4F1EA]"
                  >
                    Your Name
                  </label>
                  <input
                    id="ifa-contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setReadyWhatsappUrl(null);
                    }}
                    placeholder="e.g. Samuel Adeyemi"
                    className="mt-2 w-full rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] px-4 py-3 text-sm text-[#1A2420] dark:text-[#F4F1EA] placeholder:text-[#5F7169] dark:placeholder:text-[#8FA197] focus:border-[#0D5C3E] dark:focus:border-[#3ECF8E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ifa-contact-email"
                    className="block text-sm font-medium text-[#1A2420] dark:text-[#F4F1EA]"
                  >
                    Your Email
                  </label>
                  <input
                    id="ifa-contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setReadyWhatsappUrl(null);
                    }}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] px-4 py-3 text-sm text-[#1A2420] dark:text-[#F4F1EA] placeholder:text-[#5F7169] dark:placeholder:text-[#8FA197] focus:border-[#0D5C3E] dark:focus:border-[#3ECF8E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ifa-contact-message"
                  className="block text-sm font-medium text-[#1A2420] dark:text-[#F4F1EA]"
                >
                  Message
                </label>
                <textarea
                  id="ifa-contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setReadyWhatsappUrl(null);
                  }}
                  placeholder="Share inquiries about Amsterdam Lounge, Olokun Mass Carnival, CIA outreach, or student advocacy..."
                  className="mt-2 w-full rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] px-4 py-3 text-sm text-[#1A2420] dark:text-[#F4F1EA] placeholder:text-[#5F7169] dark:placeholder:text-[#8FA197] focus:border-[#0D5C3E] dark:focus:border-[#3ECF8E] focus:outline-none"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-amber-600/30 bg-amber-500/10 p-3.5 text-sm text-amber-800 dark:text-amber-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {readyWhatsappUrl && (
                <div
                  role="status"
                  className="flex flex-col gap-3 rounded-xl border border-[#0D5C3E]/30 dark:border-[#3ECF8E]/30 bg-[#0D5C3E]/8 dark:bg-[#3ECF8E]/10 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <p className="text-sm text-[#1A2420] dark:text-[#F4F1EA]">
                    Your message is ready to send directly to management ({contact.managementPhone}).
                  </p>
                  <a
                    href={readyWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0D5C3E] dark:bg-[#3ECF8E] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open WhatsApp</span>
                  </a>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0D5C3E] dark:bg-[#3ECF8E] px-6 py-3 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap shrink-0 transition-colors hover:bg-[#09452E] dark:hover:bg-[#5AD9A1]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Prepare WhatsApp Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
