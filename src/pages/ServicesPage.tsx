import { AdvisoryDeskKey, SERVICES } from '../data/estatesData';

interface ServicesPageProps {
  onSelectServiceDesk: (desk: AdvisoryDeskKey) => void;
}

export function ServicesPage({ onSelectServiceDesk }: ServicesPageProps) {
  return (
    <>
      {/* Editorial Page Header */}
      <section className="bg-deep-forest-green text-warm-ivory py-section-sm border-b border-muted-gold/25">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-ivory-muted uppercase">
            Private Client Services
          </span>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-warm-ivory text-balance">
            Bespoke Residential Advisory
          </h1>
          <p className="font-body text-body-lg text-ivory-muted max-w-2xl text-pretty">
            Four dedicated advisory disciplines tailored for private buyers, sellers, and international residential investors.
          </p>
        </div>
      </section>

      {/* Four Premium Service Cards */}
      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="rounded-lg p-gutter-xl shadow-lg border border-muted-gold/30 flex flex-col justify-between gap-gutter-lg h-full estate-card-surface"
            >
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-center justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-ivory-muted uppercase">
                        {service.indexLabel}
                      </span>
                      <h2 className="font-headline text-headline-md text-warm-ivory">
                        {service.title}
                      </h2>
                    </div>
                    <span
                      className="material-symbols-outlined text-muted-gold text-[32px]"
                      aria-hidden="true"
                    >
                      {service.icon}
                    </span>
                  </header>

                  <p className="font-body text-body-md text-ivory-muted text-pretty">
                    {service.fullDescription}
                  </p>

                  <ul className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-muted-gold/20 font-body text-body-sm text-warm-ivory">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-gutter-sm">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-muted-gold shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="pt-gutter-md border-t border-muted-gold/20">
                  <button
                    type="button"
                    onClick={() => onSelectServiceDesk(service.id)}
                    className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-warm-ivory hover:text-ivory-muted transition-colors cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <span
                      className="material-symbols-outlined text-muted-gold text-[18px]"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
          ))}
        </div>
      </section>
    </>
  );
}
