import { useState } from 'react';
import {
  PROPERTIES,
  PriceRangeKey,
  RegionKey,
  ResidenceType,
  SortOrderKey,
} from '../data/estatesData';
import { PropertyCard } from '../components/PropertyCard';

interface PropertiesPageProps {
  activeType: ResidenceType | 'all';
  activeRegion: RegionKey | 'all';
  activeEnclave: string;
  activePriceRange: PriceRangeKey;
  onChangeType: (type: ResidenceType | 'all') => void;
  onChangeRegion: (region: RegionKey | 'all') => void;
  onChangePriceRange: (priceRange: PriceRangeKey) => void;
  onResetFilters: () => void;
  onSelectProperty: (propertyId: string) => void;
}

const TYPE_OPTIONS: { value: ResidenceType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Residences' },
  { value: 'villa', label: 'Villas' },
  { value: 'penthouse', label: 'Penthouses' },
  { value: 'townhouse', label: 'Townhouses' },
  { value: 'chalet', label: 'Alpine Chalets' },
];

export function PropertiesPage({
  activeType,
  activeRegion,
  activeEnclave,
  activePriceRange,
  onChangeType,
  onChangeRegion,
  onChangePriceRange,
  onResetFilters,
  onSelectProperty,
}: PropertiesPageProps) {
  const [sortOrder, setSortOrder] = useState<SortOrderKey>('featured');

  const filteredProperties = PROPERTIES.filter((property) => {
    const matchType = activeType === 'all' || property.type === activeType;
    const matchRegion = activeRegion === 'all' || property.region === activeRegion;
    const matchEnclave = !activeEnclave || property.enclaveKey === activeEnclave;

    let matchPrice = true;
    if (activePriceRange === 'under-1cr') {
      matchPrice = property.priceLakhs < 100;
    } else if (activePriceRange === '1cr-2cr') {
      matchPrice = property.priceLakhs >= 100 && property.priceLakhs <= 200;
    } else if (activePriceRange === '2cr-3.5cr') {
      matchPrice = property.priceLakhs > 200 && property.priceLakhs <= 350;
    } else if (activePriceRange === '3.5cr+') {
      matchPrice = property.priceLakhs > 350;
    }

    return matchType && matchRegion && matchEnclave && matchPrice;
  });

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    if (sortOrder === 'price-asc') {
      return a.priceLakhs - b.priceLakhs;
    }
    if (sortOrder === 'price-desc') {
      return b.priceLakhs - a.priceLakhs;
    }
    return Number(b.featured) - Number(a.featured);
  });

  const hasActiveFilters =
    activeType !== 'all' ||
    activeRegion !== 'all' ||
    Boolean(activeEnclave) ||
    Boolean(activePriceRange);

  return (
    <>
      {/* Editorial Page Header */}
      <section className="bg-deep-forest-green text-warm-ivory py-section-sm border-b border-muted-gold/25">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-ivory-muted uppercase">
            Residential Collection
          </span>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-warm-ivory text-balance">
            Curated Luxury Residences
          </h1>
          <p className="font-body text-body-lg text-ivory-muted max-w-2xl text-pretty">
            Six architecturally distinct homes currently represented by our London, Zurich, and Milan private desks.
          </p>
        </div>
      </section>

      {/* Property Filters */}
      <section className="bg-surface-container-low border-b border-outline py-gutter-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter by residence type">
            {TYPE_OPTIONS.map((option) => {
              const isSelected = activeType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onChangeType(option.value)}
                  className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-deep-forest-green text-warm-ivory'
                      : 'bg-surface-container text-on-surface hover:bg-deep-forest-green hover:text-warm-ivory'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <label className="flex items-center gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">Region</span>
              <select
                value={activeRegion}
                onChange={(e) => onChangeRegion(e.target.value as RegionKey | 'all')}
                className="rounded bg-surface border border-outline px-3 py-2 font-body text-body-sm text-on-surface focus:border-deep-forest-green focus:ring-1 focus:ring-deep-forest-green focus:outline-none"
              >
                <option value="all">All Regions</option>
                <option value="italy">Italy</option>
                <option value="uk">United Kingdom</option>
                <option value="spain">Spain</option>
                <option value="switzerland">Switzerland</option>
              </select>
            </label>

            <label className="flex items-center gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">Price</span>
              <select
                value={activePriceRange}
                onChange={(e) => onChangePriceRange(e.target.value as PriceRangeKey)}
                className="rounded bg-surface border border-outline px-3 py-2 font-body text-body-sm text-on-surface focus:border-deep-forest-green focus:ring-1 focus:ring-deep-forest-green focus:outline-none"
              >
                <option value="">All Valuations</option>
                <option value="under-1cr">₹45 lakh – ₹1 crore</option>
                <option value="1cr-2cr">₹1 crore – ₹2 crore</option>
                <option value="2cr-3.5cr">₹2 crore – ₹3.50 crore</option>
                <option value="3.5cr+">₹3.50 crore+</option>
              </select>
            </label>

            <label className="flex items-center gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface-variant">Sort</span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOrderKey)}
                className="rounded bg-surface border border-outline px-3 py-2 font-body text-body-sm text-on-surface focus:border-deep-forest-green focus:ring-1 focus:ring-deep-forest-green focus:outline-none"
              >
                <option value="featured">Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>

            <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
              {sortedProperties.length} {sortedProperties.length === 1 ? 'Residence' : 'Residences'}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="font-label text-label-md text-deep-forest-green underline underline-offset-4 hover:text-accent-hover cursor-pointer whitespace-nowrap shrink-0"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Property Listing Grid */}
      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl">
          {sortedProperties.length === 0 ? (
            <div className="bg-surface-container-low border border-outline rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md max-w-xl mx-auto">
              <h2 className="font-headline text-headline-md text-on-surface">
                No Matching Residences
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                No represented homes match your current selection. Reset filters to view all six curated residences, or contact our private desk for off-market mandates.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center justify-center px-gutter-xl py-3 rounded bg-deep-forest-green text-warm-ivory font-label text-label-lg hover:bg-muted-gold hover:text-deep-forest-green transition-colors cursor-pointer"
              >
                Show All Residences
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
              {sortedProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onSelect={onSelectProperty}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
