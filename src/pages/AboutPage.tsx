import { ASSETS, TEAM_PARTNERS } from '../data/estatesData';
import { EstateImage } from '../components/EstateImage';

export function AboutPage() {
  return (
    <>
      {/* Editorial Hero */}
      <section className="relative bg-deep-forest-green text-warm-ivory overflow-hidden">
        <div className="relative min-h-[400px] flex items-center">
          <EstateImage
            src={ASSETS.aboutAtelier}
            alt="The Aurelia Estates architectural library and advisory salon"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-deep-forest-green/80" aria-hidden="true" />
          <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section-lg w-full">
            <div className="max-w-3xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-ivory-muted uppercase">Our Heritage</span>
              <h1 className="font-headline text-display-md-mobile md:text-display-md text-warm-ivory text-balance">
                Stewards of Enduring Residential Architecture
              </h1>
              <p className="font-body text-body-lg text-ivory-muted text-pretty">
                Since 2014, The Aurelia Estates has advised private families and architectural patrons across Europe&apos;s most distinguished residential markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Agency Story */}
      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-deep-forest-green uppercase">
              Agency Story
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Founded on Architectural Conviction
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              The Aurelia Estates began as a boutique private office in Zurich, created for buyers who valued structural provenance, natural light, and landscape integration above fleeting trends.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Today, with partner desks in Mayfair, Zurich, and Milan, our team conducts the majority of its mandates privately—introducing landmark villas, lateral townhouses, and alpine estates to a vetted international clientele.
            </p>
          </div>

          <div className="lg:col-span-5 estate-card-surface rounded-lg p-gutter-xl shadow-lg border border-muted-gold/30 flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-ivory-muted uppercase">
              Editorial Standard
            </span>
            <blockquote className="font-headline text-headline-md text-warm-ivory italic text-pretty">
              “A great residence is not merely acquired; it is entrusted to a custodian who understands its craft.”
            </blockquote>
            <span className="font-body text-body-sm text-ivory-muted">
              — Elena Vance, Managing Partner
            </span>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="bg-surface-container py-section-lg border-y border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-deep-forest-green uppercase">
              Guiding Principles
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Mission, Vision &amp; Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            <article className="estate-card-surface rounded-lg p-gutter-xl shadow-lg border border-muted-gold/25 flex flex-col gap-gutter-md h-full">
              <span
                className="material-symbols-outlined text-muted-gold text-[28px]"
                aria-hidden="true"
              >
                compass_calibration
              </span>
              <h3 className="font-headline text-headline-sm text-warm-ivory">Our Mission</h3>
              <p className="font-body text-body-md text-ivory-muted text-pretty">
                To deliver transparent, architecturally informed residential representation that protects both capital and privacy for every client.
              </p>
            </article>

            <article className="estate-card-surface rounded-lg p-gutter-xl shadow-lg border border-muted-gold/25 flex flex-col gap-gutter-md h-full">
              <span
                className="material-symbols-outlined text-muted-gold text-[28px]"
                aria-hidden="true"
              >
                visibility
              </span>
              <h3 className="font-headline text-headline-sm text-warm-ivory">Our Vision</h3>
              <p className="font-body text-body-md text-ivory-muted text-pretty">
                To remain Europe&apos;s most trusted independent residential advisory, defined by the calibre of our portfolio rather than volume.
              </p>
            </article>

            <article className="estate-card-surface rounded-lg p-gutter-xl shadow-lg border border-muted-gold/25 flex flex-col gap-gutter-md h-full">
              <span
                className="material-symbols-outlined text-muted-gold text-[28px]"
                aria-hidden="true"
              >
                shield
              </span>
              <h3 className="font-headline text-headline-sm text-warm-ivory">Core Values</h3>
              <p className="font-body text-body-md text-ivory-muted text-pretty">
                Strict confidentiality, architectural literacy, long-term stewardship, and unhurried personal counsel across borders.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Team Profiles */}
      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-deep-forest-green uppercase">
              Leadership
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Senior Advisory Partners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {TEAM_PARTNERS.map((partner) => (
              <article
                key={partner.id}
                className="rounded-lg overflow-hidden shadow-lg border border-muted-gold/25 flex flex-col h-full estate-card-surface"
              >
                <div className="aspect-[3/4] overflow-hidden bg-deep-forest-green">
                  <EstateImage
                    src={partner.imageSrc}
                    alt={partner.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-ivory-muted uppercase">
                      {partner.role}
                    </span>
                    <h3 className="font-headline text-headline-sm text-warm-ivory">
                      {partner.name}
                    </h3>
                    <p className="font-body text-body-sm text-ivory-muted text-pretty">
                      {partner.summary}
                    </p>
                  </div>
                  <span className="font-mono text-mono-md text-warm-ivory pt-gutter-sm border-t border-muted-gold/20">
                    {partner.offices}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
