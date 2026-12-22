import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Phone, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface BookingModalProps {
  isOpen: boolean;
  initialOptionId?: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, initialOptionId, onClose }: BookingModalProps) {
  const { bookingOptions, contact } = portfolioData;
  const [selectedId, setSelectedId] = useState<string>(
    initialOptionId ?? bookingOptions[0].id
  );
  const [guestName, setGuestName] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialOptionId) {
      setSelectedId(initialOptionId);
    }
  }, [initialOptionId]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedOption =
    bookingOptions.find((option) => option.id === selectedId) ?? bookingOptions[0];

  const messageLines = [
    `Hello Management (Ifa Olokun),`,
    `Inquiry Type: ${selectedOption.label}`,
    guestName.trim() ? `Name: ${guestName.trim()}` : null,
    preferredDate.trim() ? `Preferred Date: ${preferredDate.trim()}` : null,
    notes.trim() ? `Details: ${notes.trim()}` : null,
  ].filter(Boolean);

  const whatsappUrl = `${contact.managementWhatsapp}?text=${encodeURIComponent(
    messageLines.join('\n')
  )}`;

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(contact.managementPhone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A110E]/82 p-4 sm:p-6 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FFFDF8] dark:bg-[#111B16] p-6 sm:p-8 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E3DDD0] dark:border-[#1E3328] pb-5">
          <div>
            <p className="font-mono text-xs font-medium text-[#A66E1B] dark:text-[#E5B869]">
              Management Desk · {contact.managementPhone}
            </p>
            <h3
              id="booking-modal-title"
              className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#1A2420] dark:text-[#F4F1EA]"
            >
              Bookings &amp; Reservations
            </h3>
            <p className="mt-1 text-sm text-[#485952] dark:text-[#B9C4BE]">
              Select your inquiry below to send a pre-filled WhatsApp message directly to management.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] text-[#1A2420] dark:text-[#F4F1EA] hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Service Selection */}
        <div className="mt-6">
          <p className="text-sm font-semibold text-[#1A2420] dark:text-[#F4F1EA]">
            What are you booking or inquiring about?
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {bookingOptions.map((option) => {
              const isSelected = option.id === selectedId;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedId(option.id)}
                  aria-pressed={isSelected}
                  className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? 'border-[#0D5C3E] dark:border-[#3ECF8E] bg-[#0D5C3E]/8 dark:bg-[#3ECF8E]/12'
                      : 'border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] hover:border-[#0D5C3E]/50 dark:hover:border-[#3ECF8E]/50'
                  }`}
                >
                  <p
                    className={`text-sm font-semibold ${
                      isSelected
                        ? 'text-[#0D5C3E] dark:text-[#3ECF8E]'
                        : 'text-[#1A2420] dark:text-[#F4F1EA]'
                    }`}
                  >
                    {option.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5F7169] dark:text-[#8FA197] leading-snug">
                    {option.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Details */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="booking-name"
              className="block text-xs font-medium text-[#485952] dark:text-[#B9C4BE]"
            >
              Your Name (optional)
            </label>
            <input
              id="booking-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Tunde Adebayo"
              className="mt-1.5 w-full rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] px-3.5 py-2.5 text-sm text-[#1A2420] dark:text-[#F4F1EA] placeholder:text-[#5F7169] dark:placeholder:text-[#8FA197] focus:border-[#0D5C3E] dark:focus:border-[#3ECF8E] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="booking-date"
              className="block text-xs font-medium text-[#485952] dark:text-[#B9C4BE]"
            >
              Preferred Date (optional)
            </label>
            <input
              id="booking-date"
              type="text"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              placeholder="e.g. Friday evening / Dec 28"
              className="mt-1.5 w-full rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] px-3.5 py-2.5 text-sm text-[#1A2420] dark:text-[#F4F1EA] placeholder:text-[#5F7169] dark:placeholder:text-[#8FA197] focus:border-[#0D5C3E] dark:focus:border-[#3ECF8E] focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="booking-notes"
            className="block text-xs font-medium text-[#485952] dark:text-[#B9C4BE]"
          >
            Additional Notes (optional)
          </label>
          <textarea
            id="booking-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Number of guests, event location, or partnership brief..."
            className="mt-1.5 w-full rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] px-3.5 py-2.5 text-sm text-[#1A2420] dark:text-[#F4F1EA] placeholder:text-[#5F7169] dark:placeholder:text-[#8FA197] focus:border-[#0D5C3E] dark:focus:border-[#3ECF8E] focus:outline-none"
          />
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 border-t border-[#E3DDD0] dark:border-[#1E3328] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`tel:${contact.managementPhone}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-[#FAF7F0] dark:bg-[#0A110E] px-4 py-2 text-xs sm:text-sm font-medium text-[#1A2420] dark:text-[#F4F1EA] hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E]"
            >
              <Phone className="h-4 w-4 text-[#0D5C3E] dark:text-[#3ECF8E]" />
              <span className="tabular-nums">Call {contact.managementPhone}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyNumber}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#E3DDD0] dark:border-[#1E3328] bg-transparent px-3.5 py-2 text-xs font-medium text-[#485952] dark:text-[#B9C4BE] hover:border-[#0D5C3E] dark:hover:border-[#3ECF8E]"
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

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0D5C3E] dark:bg-[#3ECF8E] px-5 py-2.5 text-sm font-semibold text-[#FFFDF8] dark:text-[#0A110E] whitespace-nowrap shrink-0 transition-colors hover:bg-[#09452E] dark:hover:bg-[#5AD9A1]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
