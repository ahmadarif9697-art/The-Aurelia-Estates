import { PropertyItem } from '../data/estatesData';
import { EstateImage } from './EstateImage';

interface PropertyCardProps {
  property: PropertyItem;
  useShortSummary?: boolean;
  onSelect: (propertyId: string) => void;
}

export function PropertyCard({ property, useShortSummary = false, onSelect }: PropertyCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(property.id)}
      className="group h-full w-full text-left rounded-lg overflow-hidden shadow-lg border border-muted-gold/25 flex flex-col hover:-translate-y-0.5 hover:border-muted-gold/60 transition-all duration-card-hover ease-card-hover cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold estate-card-surface"
    >
      <div className="relative overflow-hidden aspect-[4/3] w-full shrink-0 bg-deep-forest-green">
        <EstateImage
          src={property.heroImage.src}
          alt={property.heroImage.alt}
          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-card-hover ease-card-hover"
        />
        <span className="absolute top-gutter-md left-gutter-md bg-muted-gold text-deep-forest-green px-3 py-1 rounded-full font-label text-label-sm uppercase">
          {property.badge}
        </span>
      </div>

      <div className="p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between w-full">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-ivory-muted uppercase">
            {property.locationLabel}
          </span>
          <h3 className="font-headline text-headline-sm text-warm-ivory">{property.title}</h3>
          <p className="font-body text-body-sm text-ivory-muted text-pretty">
            {useShortSummary ? property.summary : property.cardSummary}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-gutter-sm gap-y-gutter-xs pt-gutter-md border-t border-muted-gold/20 w-full">
          <span className="font-mono text-mono-md text-warm-ivory tabular-nums">
            {property.priceDisplay}
          </span>
          <span className="font-body text-body-sm text-ivory-muted tabular-nums">
            {property.bedsBathsSummary}
          </span>
        </div>
      </div>
    </button>
  );
}
