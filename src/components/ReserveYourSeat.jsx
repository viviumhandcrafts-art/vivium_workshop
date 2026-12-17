import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Minus, Plus, CheckCircle2, ArrowLeft, Copy, Check } from 'lucide-react';
import { BOOKING_CHOICES } from '../data/workshopData';

export function ReserveYourSeat({ selectedChoice, onChoiceChange }) {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [tickets, setTickets] = useState(1);
  const [error, setError] = useState('');
  const [step, setStep] = useState('form'); // 'form' | 'payment' | 'confirmed'
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const choiceButton = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeChoice = BOOKING_CHOICES.find((c) => c.value === selectedChoice) || null;
  const totalAmount = (activeChoice ? activeChoice.price : 999) * tickets;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const digits = whatsapp.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    if (!activeChoice) {
      setError('Please choose your workshop.');
      return;
    }
    setError('');
    setStep('payment');
  };

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText('vivium.workshops@upi');
      setCopyError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  return (
    <section
      id="reserve"
      className="relative overflow-hidden bg-[#343c3b] text-white py-16 sm:py-20 lg:min-h-[822px] lg:py-[102px]"
    >
      {/* Constrained decorative canvas so floral stays anchored under contact info on zoom */}
      <div
        className="pointer-events-none select-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-[1520px]"
        aria-hidden="true"
      >
        <img
          src="/images/choose-floral-bottomright.png"
          alt=""
          className="hidden lg:block absolute left-[6.6%] top-[310px] w-[58%] max-w-none opacity-35"
        />
      </div>

      <div className="workshop-container relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[550fr_723fr] lg:items-start">
          {/* Left Copy & Contact */}
          <div className="min-w-0">
            <h2 className="font-serif text-[42px] sm:text-[52px] leading-[1.08] font-normal text-[#fbf8f0]">
              Reserve your seat
            </h2>
            <p className="mt-4 max-w-[480px] text-[15.5px] leading-[1.65] text-[#d6dce5]">
              Fill in your details, pay by UPI right here, and we’ll confirm your seat on WhatsApp.
            </p>

            <div className="mt-8 lg:mt-11 space-y-1.5 text-[15px] lg:text-base text-[#e9e2d4]">
              <p>
                <a
                  href="mailto:viviumhandcrafts@gmail.com"
                  className="hover:text-[#f4d98d] transition-colors"
                >
                  viviumhandcrafts@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:8778345901" className="hover:text-[#f4d98d] transition-colors">
                  8778345901
                </a>
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="min-w-0">
            <div className="rounded-[24px] bg-[#fbf8f0] p-5 sm:p-7 lg:px-[25px] lg:min-h-[618px] text-[#1a1a1a]">
              {step === 'form' && (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Your name */}
                  <div>
                    <label htmlFor="reserve-name" className="block text-sm lg:text-base font-medium text-[#4a4a4a]">
                      Your name <span className="text-[#4a4a4a]">*</span>
                    </label>
                    <input
                      id="reserve-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-full bg-[#e9e2d4] px-5 py-3.5 text-base text-[#1a1a1a] placeholder:text-[#6e685f] focus:outline-none focus:ring-2 focus:ring-[#43644a]"
                    />
                  </div>

                  {/* WhatsApp number */}
                  <div>
                    <label
                      htmlFor="reserve-whatsapp"
                      className="block text-sm lg:text-base font-medium text-[#4a4a4a]"
                    >
                      WhatsApp number <span className="text-[#4a4a4a]">*</span>
                    </label>
                    <input
                      id="reserve-whatsapp"
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="e.g. 98765 43210"
                      className="mt-2 w-full rounded-full bg-[#e9e2d4] px-5 py-3.5 text-base text-[#1a1a1a] placeholder:text-[#6e685f] focus:outline-none focus:ring-2 focus:ring-[#43644a]"
                    />
                  </div>

                  {/* Custom Styled Workshop Dropdown matching Frame 29 & Frame 397 */}
                  <div
                    ref={dropdownRef}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape' && dropdownOpen) {
                        setDropdownOpen(false);
                        choiceButton.current?.focus();
                      }
                    }}
                  >
                    <span className="block text-sm lg:text-base font-medium text-[#4a4a4a]">
                      Your choice
                    </span>
                    <div className="relative mt-2 lg:mt-10">
                      <button
                        type="button"
                        ref={choiceButton}
                        onClick={() => setDropdownOpen((open) => !open)}
                        aria-expanded={dropdownOpen}
                        aria-controls={dropdownOpen ? 'workshop-choices' : undefined}
                        className="flex w-full items-center justify-between gap-2 rounded-full bg-[#e9e2d4] px-5 py-3.5 text-left text-base shadow-xs transition-shadow hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#43644a] cursor-pointer"
                      >
                        <span className={activeChoice ? 'text-[#1a1a1a]' : 'text-[#6e685f]'}>
                          {activeChoice ? activeChoice.label : 'Choose your workshop'}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#c65b83] stroke-[2.5] transition-transform duration-200 ${
                            dropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {dropdownOpen && (
                        <ul
                          id="workshop-choices"
                          className="mt-1.5 w-full overflow-hidden rounded-2xl bg-[#e9e2d4] py-1.5 shadow-md border border-black/5"
                        >
                          {BOOKING_CHOICES.map((option) => {
                            const isSelected = selectedChoice === option.value;
                            return (
                              <li key={option.value}>
                                <button
                                  type="button"
                                  aria-pressed={isSelected}
                                  onClick={() => {
                                    onChoiceChange(option.value);
                                    setDropdownOpen(false);
                                    setError('');
                                    choiceButton.current?.focus();
                                  }}
                                  className={`min-h-11 w-full px-5 py-2.5 text-left text-base transition-colors cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-vivium-green ${
                                    isSelected
                                      ? 'bg-[#dcd3c1] font-semibold text-[#1a1a1a]'
                                      : 'text-[#2b2e2d] hover:bg-[#dfd7c6]'
                                  }`}
                                >
                                  {option.label}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>

                  {/* Number of tickets unified pill stepper */}
                  <div>
                    <span className="block text-sm lg:text-base font-medium text-[#4a4a4a]">
                      Number of tickets
                    </span>
                    <div className="mt-2 inline-flex items-center gap-4 rounded-full bg-[#e9e2d4] px-2 py-1 lg:min-w-[178px] lg:justify-between">
                      <button
                        type="button"
                        onClick={() => setTickets((t) => Math.max(1, t - 1))}
                        aria-label="Decrease tickets"
                        className="flex size-11 items-center justify-center rounded-full text-[#6e685f] hover:bg-black/5 hover:text-[#1a1a1a] transition-colors cursor-pointer"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-[20px] text-center text-[15px] font-medium text-[#5c574f]">
                        {tickets}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTickets((t) => Math.min(10, t + 1))}
                        aria-label="Increase tickets"
                        className="flex size-11 items-center justify-center rounded-full text-[#6e685f] hover:bg-black/5 hover:text-[#1a1a1a] transition-colors cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="rounded-xl bg-[#c65b83]/10 px-4 py-2.5 text-[13px] font-medium text-[#9e335c]">
                      {error}
                    </p>
                  )}

                  {/* Divider & Submit CTA */}
                  <div className="border-t border-[#e9e2d4] pt-5">
                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#c65b83] py-4 lg:min-h-[60px] text-base lg:text-lg font-medium text-[#1a1a1a] shadow-sm hover:bg-[#b24b72] hover:text-white active:scale-[0.995] transition cursor-pointer"
                    >
                      Continue to payment
                    </button>
                    <p className="mt-3 text-center text-[12px] text-[#6e685f]">
                      Next you’ll see your total and a UPI QR code.
                    </p>
                  </div>
                </form>
              )}

              {step === 'payment' && activeChoice && (
                <div className="space-y-6">
                  <button
                    type="button"
                    onClick={() => setStep('form')}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#555] hover:text-[#1a1a1a] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Edit booking details
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#e9e2d4]/70 p-4">
                    <div className="min-w-0 wrap-anywhere">
                      <p className="text-[12px] font-medium text-[#555]">Booking summary</p>
                      <p className="mt-0.5 text-[15px] font-semibold text-[#1a1a1a]">
                        {activeChoice.label} × {tickets}
                      </p>
                      <p className="text-[12.5px] text-[#555]">
                        {name} · WhatsApp: {whatsapp}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[12px] text-[#555]">Total payable</p>
                      <p className="text-[26px] font-bold text-[#43644a]">
                        ₹{totalAmount.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>

                  {/* UPI QR Box */}
                  <div className="flex flex-col items-center rounded-2xl border border-[#1a1a1a]/12 bg-white p-6 text-center">
                    <div className="grid h-40 w-40 grid-cols-7 grid-rows-7 gap-1 rounded-xl border-2 border-[#1a1a1a] p-2.5">
                      {[
                        1,1,1,0,1,1,1,
                        1,0,1,1,1,0,1,
                        1,1,1,0,1,1,1,
                        0,1,0,1,0,1,0,
                        1,1,1,1,0,1,1,
                        1,0,1,0,1,0,1,
                        1,1,1,0,1,1,0,
                      ].map((filled, idx) => (
                        <span
                          key={idx}
                          className={`rounded-[2px] ${filled ? 'bg-[#1a1a1a]' : 'bg-transparent'}`}
                        />
                      ))}
                    </div>
                    <p className="mt-3 text-[13px] text-[#555]">
                      Scan with GPay, PhonePe, Paytm or any UPI app
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyUpi}
                      className="mt-2 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#fbf1d5] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#1a1a1a] hover:bg-[#f4d98d] transition-colors cursor-pointer"
                    >
                      <span>vivium.workshops@upi</span>
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-[#43644a]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 opacity-70" />
                      )}
                    </button>
                    <span role="status" className={copyError ? 'mt-2 text-sm text-[#914032]' : 'sr-only'}>
                      {copyError ? 'Copy is unavailable. You can select and copy the UPI ID.' : copied ? 'UPI ID copied.' : ''}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('confirmed')}
                    className="w-full rounded-full bg-[#43644a] py-3.5 text-[15px] font-semibold text-white hover:bg-[#35513b] transition-colors cursor-pointer"
                  >
                    I’ve completed UPI payment
                  </button>
                </div>
              )}

              {step === 'confirmed' && (
                <div className="py-6 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#43644a]/15 text-[#43644a]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-serif text-[34px] leading-tight text-[#1a1a1a]">
                    Seat request received!
                  </h3>
                  <p className="mx-auto max-w-[400px] wrap-anywhere text-[14.5px] leading-relaxed text-[#4a4a4a]">
                    Thank you, <span className="font-semibold text-[#1a1a1a]">{name}</span>. Once
                    we verify your UPI payment of{' '}
                    <span className="font-semibold text-[#1a1a1a]">
                      ₹{totalAmount.toLocaleString('en-IN')}
                    </span>
                    , we’ll send your Pondicherry workshop confirmation and studio location pin to{' '}
                    <span className="font-semibold text-[#1a1a1a]">{whatsapp}</span> on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStep('form');
                      setName('');
                      setWhatsapp('');
                      setTickets(1);
                    }}
                    className="mt-2 inline-flex items-center justify-center rounded-full border border-[#1a1a1a]/20 px-6 py-2.5 text-[13.5px] font-semibold text-[#1a1a1a] hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    Book another seat
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
