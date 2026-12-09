import { FormEvent, useState } from 'react';
import {
  ASSETS,
  PageRoute,
  PROPERTIES,
  PriceRangeKey,
  ResidenceType,
  SERVICES,
} from '../data/estatesData';
import { EstateImage } from '../components/EstateImage';
import { PropertyCard } from '../components/PropertyCard';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProperty: (propertyId: string) => void;
  onSearchPortfolio: (filters: {
    enclave: string;
    type: ResidenceType | 'all';
    priceRange: PriceRangeKey;
  }) => void;
}

export function HomePage({ onNavigate, onSelectProperty, onSearchPortfolio }: HomePageProps) {
  const [enclave, setEnclave] = useState('');
  const [residenceType, setResidenceType] = useState<ResidenceType | 'all'>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeKey>('');

  const featuredProperties = PROPERTIES.filter((p) => p.featured);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchPortfolio({
      enclave,
      type: residenceType,
      priceRange,
    });
  };

  return (
    <>
      {/* Architectural Villa Hero with Embedded Property Search Panel */}
      <section className="relative z-10 bg-deep-forest-green text-warm-ivory overflow-hidden">
        <div className="relative min-h-[640px] md:min-h-[720px] flex flex-col justify-end">
          <EstateImage
            src={ASSETS.heroVilla}
            alt="Contemporary limestone architectural residence with reflection pool at golden hour"
            variant="background"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-deep-forest-green via-deep-forest-green/85 to-deep-forest-green/50"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md md:px-gutter-xl pt-section-lg pb-section-sm md:pb-section-lg flex flex-col gap-section-sm">
            <div className="max-w-3xl flex flex-col gap-gutter-lg">
              <span className="inline-block w-fit max-w-full bg-deep-forest-green border border-muted-gold/35 px-3 py-1 rounded-full font-label text-[11px] sm:text-label-md text-warm-ivory uppercase tracking-wider sm:tracking-widest">
                International Luxury Residential Advisory
              </span>
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-warm-ivory text-balance">
                Discover Spaces. Experience Exceptional Living.
              </h1>
              <p className="font-body text-body-lg text-ivory-muted max-w-2xl text-pretty">
                Curating architecturally significant villas, penthouses, and private estates across Europe&apos;s most sought-after residential enclaves.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onNavigate('properties')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-muted-gold text-deep-forest-green font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Residences</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded border border-warm-ivory/60 text-warm-ivory font-label text-label-lg hover:border-muted-gold hover:text-muted-gold transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Our Advisory</span>
                </button>
              </div>
            </div>

            {/* Property Search Panel (Contained Inside Hero) */}
            <form
              onSubmit={handleSearchSubmit}
              className="w-full estate-card-surface rounded-lg p-gutter-lg md:p-gutter-xl shadow-xl border border-muted-gold/30 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-end"
            >
              <label className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-md text-ivory-muted uppercase">Location</span>
                <select
                  value={enclave}
                  onChange={(e) => setEnclave(e.target.value)}
                  className="w-full rounded bg-deep-forest-green border border-muted-gold/40 px-gutter-md py-3 font-body text-body-md text-warm-ivory focus:border-muted-gold focus:ring-1 focus:ring-muted-gold focus:outline-none"
                >
                  <option value="">All Enclaves</option>
                  <option value="lake-como">Lake Como, Italy</option>
                  <option value="mayfair">Mayfair, London</option>
                  <option value="ibiza">Es Cubells, Ibiza</option>
                  <option value="zurich">Zurich, Switzerland</option>
                  <option value="gstaad">Gstaad, Switzerland</option>
                  <option value="tuscany">Val d&apos;Orcia, Tuscany</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-md text-ivory-muted uppercase">
                  Residence Type
                </span>
                <select
                  value={residenceType}
                  onChange={(e) => setResidenceType(e.target.value as ResidenceType | 'all')}
                  className="w-full rounded bg-deep-forest-green border border-muted-gold/40 px-gutter-md py-3 font-body text-body-md text-warm-ivory focus:border-muted-gold focus:ring-1 focus:ring-muted-gold focus:outline-none"
                >
                  <option value="all">All Residences</option>
                  <option value="villa">Architectural Villa</option>
                  <option value="penthouse">Luxury Penthouse</option>
                  <option value="townhouse">Private Townhouse</option>
                  <option value="chalet">Alpine Chalet</option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-md text-ivory-muted uppercase">
                  Price Range
                </span>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value as PriceRangeKey)}
                  className="w-full rounded bg-deep-forest-green border border-muted-gold/40 px-gutter-md py-3 font-body text-body-md text-warm-ivory focus:border-muted-gold focus:ring-1 focus:ring-muted-gold focus:outline-none"
                >
                  <option value="">₹45 lakh – ₹3.75 crore+</option>
                  <option value="under-1cr">₹45 lakh – ₹1 crore</option>
                  <option value="1cr-2cr">₹1 crore – ₹2 crore</option>
                  <option value="2cr-3.5cr">₹2 crore – ₹3.50 crore</option>
                  <option value="3.5cr+">₹3.50 crore+</option>
                </select>
              </label>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-muted-gold text-deep-forest-green font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  search
                </span>
                <span>Search Portfolio</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="relative z-10 bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-outline pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-deep-forest-green uppercase">
                Curated Portfolio
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Featured Residences
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('properties')}
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-deep-forest-green hover:text-accent-hover transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>View All Properties</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg lg:gap-gutter-xl items-stretch">
            {featuredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                useShortSummary
                onSelect={onSelectProperty}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-surface-container py-section-lg border-y border-outline">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md text-deep-forest-green uppercase">
                Client Advisory
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Bespoke Representation at Every Stage
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-deep-forest-green hover:text-accent-hover transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Explore All Services</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="rounded-lg p-gutter-xl shadow-lg border border-muted-gold/25 flex flex-col justify-between gap-gutter-md h-full estate-card-surface"
              >
                <div className="flex flex-col gap-gutter-md">
                  <span
                    className="material-symbols-outlined text-muted-gold text-[28px]"
                    aria-hidden="true"
                  >
                    {service.icon}
                  </span>
                  <h3 className="font-headline text-headline-sm text-warm-ivory">
                    {service.title}
                  </h3>
                  <p className="font-body text-body-md text-ivory-muted text-pretty">
                    {service.shortDescription}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="font-label text-label-md text-warm-ivory hover:text-ivory-muted inline-flex items-center gap-gutter-xs pt-gutter-sm border-t border-muted-gold/20 w-full text-left cursor-pointer"
                >
                  <span>Learn More</span>
                  <span
                    className="material-symbols-outlined text-muted-gold text-[16px]"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Agency Introduction */}
      <section className="bg-surface py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden shadow-lg border border-outline aspect-[16/10] bg-surface-container">
              <EstateImage
                src={ASSETS.aboutAtelier}
                alt="The Aurelia Estates private advisory salon"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-deep-forest-green uppercase">
              The Agency
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Architectural Rigor, Quiet Discretion
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Founded between London and Zurich, The Aurelia Estates represents a select collection of residential architecture. We partner with discerning families, collectors, and architects to match enduring homes with their next custodians.
            </p>

            <div className="grid grid-cols-3 gap-gutter-sm sm:gap-gutter-md pt-gutter-sm">
              <div className="estate-card-surface rounded-md p-3 sm:p-gutter-md border border-muted-gold/25">
                <div className="font-headline text-headline-sm sm:text-headline-md text-warm-ivory tabular-nums">
                  ₹2,400+ Cr
                </div>
                <div className="font-body text-body-sm text-ivory-muted">Mandates Closed</div>
              </div>
              <div className="estate-card-surface rounded-md p-3 sm:p-gutter-md border border-muted-gold/25">
                <div className="font-headline text-headline-sm sm:text-headline-md text-warm-ivory tabular-nums">
                  14
                </div>
                <div className="font-body text-body-sm text-ivory-muted">Global Enclaves</div>
              </div>
              <div className="estate-card-surface rounded-md p-3 sm:p-gutter-md border border-muted-gold/25">
                <div className="font-headline text-headline-sm sm:text-headline-md text-warm-ivory tabular-nums">
                  12+
                </div>
                <div className="font-body text-body-sm text-ivory-muted">Years Advisory</div>
              </div>
            </div>

            <div className="pt-gutter-xs">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded bg-deep-forest-green text-warm-ivory font-label text-label-lg hover:bg-muted-gold hover:text-deep-forest-green transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Read Our Story</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
