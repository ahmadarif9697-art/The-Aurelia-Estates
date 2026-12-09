import { FormEvent, useEffect, useState } from 'react';
import { PROPERTIES, TEAM_PARTNERS } from '../data/estatesData';
import { EstateImage } from '../components/EstateImage';
import { PropertyCard } from '../components/PropertyCard';

interface PropertyDetailsPageProps {
  propertyId: string;
  onBackToPortfolio: () => void;
  onSelectProperty: (propertyId: string) => void;
}

export function PropertyDetailsPage({
  propertyId,
  onBackToPortfolio,
  onSelectProperty,
}: PropertyDetailsPageProps) {
  const property = PROPERTIES.find((item) => item.id === propertyId) ?? PROPERTIES[0];
  const advisor =
    TEAM_PARTNERS.find((partner) => partner.id === property.advisorId) ?? TEAM_PARTNERS[0];
  const relatedProperties = PROPERTIES.filter((item) => item.id !== property.id)
    .sort((a, b) => {
      const aScore = (a.type === property.type ? 2 : 0) + (a.region === property.region ? 1 : 0);
      const bScore = (b.type === property.type ? 2 : 0) + (b.region === property.region ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 3);

  const allImages = [property.heroImage, ...property.gallery];
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [preference, setPreference] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedIndex(0);
    setSubmitted(false);
  }, [property.id]);

  const activeImage = allImages[selectedIndex] ?? property.heroImage;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFullName('');
    setEmail('');
    setTelephone('');
    setPreference('');
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-surface-container-low border-b border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-deep-forest-green hover:text-accent-hover transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Portfolio</span>
          </button>
          <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
            REF: {property.refCode}
          </span>
        </div>
      </div>

      {/* Large Property Gallery */}
      <section className="bg-surface pt-gutter-xl pb-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
          <div className="lg:col-span-8 rounded-lg overflow-hidden shadow-lg border border-outline aspect-[16/10] bg-deep-forest-green relative">
            <EstateImage
              src={activeImage.src}
              alt={activeImage.alt}
              className="w-full h-full object-cover transition-opacity duration-state-change"
            />
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-gutter-md">
            {allImages.map((img, index) => {
              const isSelected = selectedIndex === index;
              return (
                <button
                  key={`${property.id}-img-${index}`}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View ${img.alt}`}
                  className={`rounded-lg overflow-hidden border-2 aspect-[16/9] lg:aspect-[16/4.2] bg-deep-forest-green transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? 'border-muted-gold ring-1 ring-muted-gold'
                      : 'border-transparent hover:border-deep-forest-green'
                  }`}
                >
                  <EstateImage src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Details & Enquiry Split */}
      <section className="bg-surface pb-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Column: Specifications, Description, Amenities */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            <header className="flex flex-col gap-gutter-sm border-b border-outline pb-gutter-lg">
              <span className="font-label text-label-md text-deep-forest-green uppercase">
                {property.fullLocationLabel}
              </span>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
                <h1 className="font-headline text-display-md-mobile md:text-display-md text-on-surface">
                  {property.title}
                </h1>
                <span className="font-mono text-headline-sm text-deep-forest-green tabular-nums">
                  {property.priceDisplay}
                </span>
              </div>
            </header>

            {/* Key Specifications Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-md">
              {property.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-md p-gutter-md border border-muted-gold/25 estate-card-surface"
                >
                  <span className="font-label text-label-sm text-ivory-muted uppercase">
                    {spec.label}
                  </span>
                  <div
                    className={`font-headline text-headline-sm text-warm-ivory mt-gutter-xs ${
                      spec.tabular ? 'tabular-nums' : ''
                    }`}
                  >
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Architectural Description */}
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface">
                Architectural Narrative
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {property.narrativeLead}
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {property.narrativeBody}
              </p>
            </div>

            {/* Amenities */}
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-on-surface">Notable Amenities</h2>
              <div className="estate-card-surface rounded-lg p-gutter-xl border border-muted-gold/25 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {property.amenities.map((amenity) => (
                  <div key={amenity.label} className="flex items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-muted-gold text-[20px] shrink-0"
                      aria-hidden="true"
                    >
                      {amenity.icon}
                    </span>
                    <span className="font-body text-body-md text-warm-ivory">{amenity.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Private Enquiry Card */}
          <aside className="lg:col-span-5">
            <div className="estate-card-surface rounded-lg p-gutter-xl shadow-xl border border-muted-gold/30 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-md border-b border-muted-gold/20 pb-gutter-md">
                <EstateImage
                  src={advisor.imageSrc}
                  alt={advisor.imageAlt}
                  className="w-14 h-14 rounded-full object-cover border border-muted-gold/50 shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-ivory-muted uppercase">
                    Lead Advisor
                  </span>
                  <span className="font-headline text-headline-sm text-warm-ivory">
                    {advisor.name}
                  </span>
                  <span className="font-body text-body-sm text-ivory-muted">
                    {advisor.role} · {advisor.offices}
                  </span>
                </div>
              </div>

              <h2 className="font-headline text-headline-md text-warm-ivory">
                Request Private Dossier
              </h2>

              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-ivory-muted">Full name</span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded bg-deep-forest-green border border-muted-gold/40 px-gutter-md py-3 font-body text-body-md text-warm-ivory placeholder:text-ivory-muted/60 focus:border-muted-gold focus:ring-1 focus:ring-muted-gold focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-ivory-muted">Email address</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@privateoffice.com"
                    className="w-full rounded bg-deep-forest-green border border-muted-gold/40 px-gutter-md py-3 font-body text-body-md text-warm-ivory placeholder:text-ivory-muted/60 focus:border-muted-gold focus:ring-1 focus:ring-muted-gold focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-ivory-muted">Telephone</span>
                  <input
                    type="tel"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="w-full rounded bg-deep-forest-green border border-muted-gold/40 px-gutter-md py-3 font-body text-body-md text-warm-ivory placeholder:text-ivory-muted/60 focus:border-muted-gold focus:ring-1 focus:ring-muted-gold focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-ivory-muted">
                    Viewing preference
                  </span>
                  <textarea
                    rows={3}
                    value={preference}
                    onChange={(e) => setPreference(e.target.value)}
                    placeholder="Preferred dates for a private architectural tour or video walkthrough..."
                    className="w-full rounded bg-deep-forest-green border border-muted-gold/40 px-gutter-md py-3 font-body text-body-md text-warm-ivory placeholder:text-ivory-muted/60 focus:border-muted-gold focus:ring-1 focus:ring-muted-gold focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-muted-gold text-deep-forest-green font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <span>Schedule Private Viewing</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>

              {submitted && (
                <div
                  role="status"
                  className="rounded bg-deep-forest-green border border-muted-gold/45 p-gutter-md font-body text-body-sm text-warm-ivory"
                >
                  Thank you. {advisor.name}&apos;s private desk will send the architectural dossier for {property.title} ({property.refCode}) within two hours.
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* Related Properties */}
      <section className="bg-surface-container py-section-lg border-t border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-outline pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-deep-forest-green uppercase">
                Comparable Portfolio
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Related Residences
              </h2>
            </div>
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-deep-forest-green hover:text-accent-hover transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>View Full Portfolio</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl items-stretch">
            {relatedProperties.map((related) => (
              <PropertyCard
                key={related.id}
                property={related}
                useShortSummary
                onSelect={onSelectProperty}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
