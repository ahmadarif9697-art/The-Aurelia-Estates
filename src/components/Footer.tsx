import { AdvisoryDeskKey, PageRoute, ResidenceType, SA_CROWN_DETAILS } from '../data/estatesData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProperty: (propertyId: string) => void;
  onFilterProperties: (type?: ResidenceType | 'all') => void;
  onSelectServiceDesk: (desk: AdvisoryDeskKey) => void;
}

export function Footer({
  onNavigate,
  onSelectProperty,
  onFilterProperties,
  onSelectServiceDesk,
}: FooterProps) {
  return (
    <footer className="bg-deep-forest-green text-warm-ivory border-t border-muted-gold/30">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-section-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-2.5 h-2.5 rotate-45 bg-muted-gold inline-block shrink-0" aria-hidden="true" />
            <span className="font-headline text-title-lg tracking-wider uppercase text-warm-ivory">
              The Aurelia Estates
            </span>
          </div>
          <p className="font-body text-body-sm text-ivory-muted text-pretty">
            Discover Spaces. Experience Exceptional Living. International residential real estate advisory across London, Zurich, and Milan.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-label text-label-md text-warm-ivory uppercase mb-gutter-xs">Portfolio</h3>
          <button
            type="button"
            onClick={() => onFilterProperties('all')}
            className="font-body text-body-sm text-ivory-muted hover:text-warm-ivory transition-colors cursor-pointer"
          >
            All Residences
          </button>
          <button
            type="button"
            onClick={() => onFilterProperties('villa')}
            className="font-body text-body-sm text-ivory-muted hover:text-warm-ivory transition-colors cursor-pointer"
          >
            Architectural Villas
          </button>
          <button
            type="button"
            onClick={() => onFilterProperties('penthouse')}
            className="font-body text-body-sm text-ivory-muted hover:text-warm-ivory transition-colors cursor-pointer"
          >
            Luxury Penthouses
          </button>
          <button
            type="button"
            onClick={() => onSelectProperty('villa-torno')}
            className="font-body text-body-sm text-ivory-muted hover:text-warm-ivory transition-colors cursor-pointer"
          >
            Featured: Villa Torno
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-label text-label-md text-warm-ivory uppercase mb-gutter-xs">Advisory</h3>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="font-body text-body-sm text-ivory-muted hover:text-warm-ivory transition-colors cursor-pointer"
          >
            About the Agency
          </button>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="font-body text-body-sm text-ivory-muted hover:text-warm-ivory transition-colors cursor-pointer"
          >
            Private Services
          </button>
          <button
            type="button"
            onClick={() => onSelectServiceDesk('investment')}
            className="font-body text-body-sm text-ivory-muted hover:text-warm-ivory transition-colors cursor-pointer"
          >
            Investment Guidance
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="font-body text-body-sm text-ivory-muted hover:text-warm-ivory transition-colors cursor-pointer"
          >
            Offices &amp; Contact
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm items-start">
          <h3 className="font-label text-label-md text-warm-ivory uppercase mb-gutter-xs">Private Desk</h3>
          <p className="font-mono text-mono-md text-warm-ivory tabular-nums">
            {SA_CROWN_DETAILS.whatsappDisplay}
          </p>
          <a
            href={`mailto:${SA_CROWN_DETAILS.email}`}
            className="font-body text-body-sm text-ivory-muted hover:text-warm-ivory transition-colors"
          >
            {SA_CROWN_DETAILS.email}
          </a>
          <a
            href={SA_CROWN_DETAILS.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-md text-warm-ivory hover:text-ivory-muted mt-gutter-xs transition-colors"
          >
            <span className="material-symbols-outlined text-muted-gold text-[18px]" aria-hidden="true">
              chat
            </span>
            <span>WhatsApp Private Line</span>
          </a>
        </div>
      </div>

      {/* SA Crown Web Design Credit & Contact Band */}
      <div className="border-t border-muted-gold/20 bg-deep-forest-green">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-body text-body-sm text-warm-ivory font-medium">
              {SA_CROWN_DETAILS.credit}
            </p>
            <p className="font-body text-body-sm text-ivory-muted">
              {SA_CROWN_DETAILS.tagline} · {SA_CROWN_DETAILS.serviceArea}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm">
            <a
              href={SA_CROWN_DETAILS.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-mono text-mono-md text-warm-ivory hover:text-muted-gold transition-colors"
            >
              <span className="material-symbols-outlined text-muted-gold text-[16px]" aria-hidden="true">
                language
              </span>
              <span>{SA_CROWN_DETAILS.websiteUrl}</span>
            </a>
            <a
              href={`mailto:${SA_CROWN_DETAILS.email}`}
              className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-ivory-muted hover:text-warm-ivory transition-colors"
            >
              <span className="material-symbols-outlined text-muted-gold text-[16px]" aria-hidden="true">
                mail
              </span>
              <span>{SA_CROWN_DETAILS.email}</span>
            </a>
            <a
              href={SA_CROWN_DETAILS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-mono text-mono-md text-warm-ivory hover:text-muted-gold transition-colors tabular-nums"
            >
              <span className="material-symbols-outlined text-muted-gold text-[16px]" aria-hidden="true">
                chat
              </span>
              <span>{SA_CROWN_DETAILS.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-muted-gold/20">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-body text-body-sm text-ivory-muted">© 2026 The Aurelia Estates. All rights reserved.</span>
          <span className="font-body text-body-sm text-ivory-muted">London · Zurich · Milan</span>
        </div>
      </div>
    </footer>
  );
}
