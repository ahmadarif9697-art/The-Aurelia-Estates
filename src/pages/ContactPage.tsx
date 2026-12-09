import { FormEvent, useEffect, useState } from 'react';
import { AdvisoryDeskKey, OFFICES, SA_CROWN_DETAILS } from '../data/estatesData';

interface ContactPageProps {
  initialDesk: AdvisoryDeskKey;
}

export function ContactPage({ initialDesk }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [desk, setDesk] = useState<AdvisoryDeskKey>(initialDesk);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setDesk(initialDesk);
  }, [initialDesk]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setTelephone('');
    setMessage('');
  };

  return (
    <>
      {/* Editorial Page Header */}
      <section className="bg-deep-forest-green text-warm-ivory py-section-sm border-b border-muted-gold/25">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-ivory-muted uppercase">
            Private Client Desk
          </span>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-warm-ivory text-balance">
            Arrange a Confidential Consultation
          </h1>
          <p className="font-body text-body-lg text-ivory-muted max-w-2xl text-pretty">
            Connect directly with our senior partners in London, Zurich, or Milan for private viewings, appraisals, and off-market briefs.
          </p>
        </div>
      </section>

      {/* Enquiry Form + Contact & WhatsApp Section */}
      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Elegant Enquiry Form */}
          <div className="lg:col-span-7 bg-surface-container-low rounded-lg p-gutter-xl border border-outline shadow-sm flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs border-b border-outline pb-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface">Private Enquiry</h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                All correspondence is handled directly by a senior partner.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Full name</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded bg-surface border border-outline px-gutter-md py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-deep-forest-green focus:ring-1 focus:ring-deep-forest-green focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Email address</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    required
                    inputMode="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@privateoffice.com"
                    className="w-full rounded bg-surface border border-outline pl-10 pr-gutter-md py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-deep-forest-green focus:ring-1 focus:ring-deep-forest-green focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Telephone</span>
                <input
                  type="tel"
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                  placeholder="+91 98200 00000"
                  className="w-full rounded bg-surface border border-outline px-gutter-md py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-deep-forest-green focus:ring-1 focus:ring-deep-forest-green focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">Advisory Desk</span>
                <select
                  value={desk}
                  onChange={(e) => setDesk(e.target.value as AdvisoryDeskKey)}
                  className="w-full rounded bg-surface border border-outline px-gutter-md py-3 font-body text-body-md text-on-surface focus:border-deep-forest-green focus:ring-1 focus:ring-deep-forest-green focus:outline-none"
                >
                  <option value="acquisition">Property Acquisition</option>
                  <option value="sale">Private Sale &amp; Valuation</option>
                  <option value="consultation">Architectural Consultation</option>
                  <option value="investment">Investment Guidance</option>
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface">
                  Message &amp; Residence Reference
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your preferred regions, timeline, or specific residence of interest..."
                  className="w-full rounded bg-surface border border-outline px-gutter-md py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-deep-forest-green focus:ring-1 focus:ring-deep-forest-green focus:outline-none"
                />
              </label>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-deep-forest-green text-warm-ivory font-label text-label-lg hover:bg-muted-gold hover:text-deep-forest-green transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Send Private Enquiry</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </form>

            {submitted && (
              <div
                role="status"
                className="rounded estate-card-surface p-gutter-md font-body text-body-sm"
              >
                Thank you. Your enquiry has been assigned to a senior advisor and will receive a personal response within two hours.
              </div>
            )}
          </div>

          {/* Right: WhatsApp & Direct Contact Cards */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <article className="estate-card-surface rounded-lg p-gutter-xl shadow-lg border border-muted-gold/30 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-ivory-muted uppercase">
                  Instant Concierge
                </span>
                <span
                  className="material-symbols-outlined text-muted-gold text-[26px]"
                  aria-hidden="true"
                >
                  chat
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-warm-ivory">
                WhatsApp Private Line
              </h2>
              <p className="font-body text-body-md text-ivory-muted text-pretty">
                For immediate viewing availability, floor plans, or international travel coordination with our advisors.
              </p>
              <div className="font-mono text-mono-md text-warm-ivory tabular-nums">
                {SA_CROWN_DETAILS.whatsappDisplay}
              </div>
              <a
                href={SA_CROWN_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-muted-gold text-deep-forest-green font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change ease-state-change"
              >
                <span>Message on WhatsApp</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </article>

            <article className="estate-card-surface rounded-lg p-gutter-xl shadow-lg border border-muted-gold/25 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm text-ivory-muted uppercase">Direct Desk</span>
              <h2 className="font-headline text-headline-sm text-warm-ivory">
                Private Client Telephone &amp; Email
              </h2>
              <div className="flex flex-col gap-gutter-sm pt-gutter-xs border-t border-muted-gold/20">
                <a
                  href={SA_CROWN_DETAILS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-gutter-sm hover:text-muted-gold transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-muted-gold text-[18px]"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span className="font-mono text-mono-md text-warm-ivory tabular-nums">
                    {SA_CROWN_DETAILS.whatsappDisplay}
                  </span>
                </a>
                <a
                  href={`mailto:${SA_CROWN_DETAILS.email}`}
                  className="flex items-center gap-gutter-sm hover:text-muted-gold transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-muted-gold text-[18px]"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <span className="font-body text-body-md text-warm-ivory">
                    {SA_CROWN_DETAILS.email}
                  </span>
                </a>
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-muted-gold text-[18px]"
                    aria-hidden="true"
                  >
                    public
                  </span>
                  <span className="font-body text-body-sm text-ivory-muted">
                    {SA_CROWN_DETAILS.serviceArea}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SA Crown Web Design — Digital Partner & Agency Contact */}
      <section className="bg-surface-container-low py-section-md border-t border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl">
          <div className="estate-card-surface rounded-lg p-gutter-xl shadow-lg border border-muted-gold/30 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-muted-gold uppercase">
                Digital Architecture &amp; Development
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-warm-ivory">
                {SA_CROWN_DETAILS.businessName}
              </h2>
              <p className="font-headline text-headline-sm text-ivory-muted italic">
                {SA_CROWN_DETAILS.tagline}
              </p>
              <p className="font-body text-body-md text-ivory-muted">
                {SA_CROWN_DETAILS.serviceArea}
              </p>
              <p className="font-body text-body-sm text-warm-ivory/90 pt-gutter-xs border-t border-muted-gold/20">
                {SA_CROWN_DETAILS.credit}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-gutter-md bg-deep-forest-green rounded-lg p-gutter-lg border border-muted-gold/30">
              <a
                href={SA_CROWN_DETAILS.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-gutter-sm px-gutter-md py-3 rounded bg-deep-forest-green border border-muted-gold/30 hover:border-muted-gold transition-colors"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="material-symbols-outlined text-muted-gold text-[18px]" aria-hidden="true">
                    language
                  </span>
                  <span className="font-mono text-mono-md text-warm-ivory truncate">
                    {SA_CROWN_DETAILS.websiteUrl}
                  </span>
                </div>
                <span className="material-symbols-outlined text-muted-gold text-[16px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>

              <a
                href={`mailto:${SA_CROWN_DETAILS.email}`}
                className="flex items-center justify-between gap-gutter-sm px-gutter-md py-3 rounded bg-deep-forest-green border border-muted-gold/30 hover:border-muted-gold transition-colors"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span className="material-symbols-outlined text-muted-gold text-[18px]" aria-hidden="true">
                    mail
                  </span>
                  <span className="font-body text-body-md text-warm-ivory truncate">
                    {SA_CROWN_DETAILS.email}
                  </span>
                </div>
                <span className="material-symbols-outlined text-muted-gold text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <a
                href={SA_CROWN_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-gutter-sm px-gutter-md py-3 rounded bg-muted-gold text-deep-forest-green hover:bg-accent-hover transition-colors font-label text-label-lg"
              >
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    chat
                  </span>
                  <span className="tabular-nums">WhatsApp: {SA_CROWN_DETAILS.whatsappDisplay}</span>
                </div>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Office Information Cards */}
      <section className="bg-surface-container py-section-lg border-t border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-deep-forest-green uppercase">
              International Salons
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Our European Offices
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {OFFICES.map((office) => (
              <article
                key={office.cityTitle}
                className="rounded-lg p-gutter-xl shadow-lg border border-muted-gold/25 flex flex-col justify-between gap-gutter-md h-full estate-card-surface"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-ivory-muted uppercase">
                    {office.country}
                  </span>
                  <h3 className="font-headline text-headline-sm text-warm-ivory">
                    {office.cityTitle}
                  </h3>
                  <p className="font-body text-body-md text-ivory-muted mt-gutter-xs text-balance">
                    {office.address}
                  </p>
                </div>
                <span className="font-mono text-mono-md text-warm-ivory pt-gutter-md border-t border-muted-gold/20 tabular-nums">
                  {office.phone}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
