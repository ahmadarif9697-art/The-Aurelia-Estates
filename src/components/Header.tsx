import { useState } from 'react';
import { PageRoute } from '../data/estatesData';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Properties', route: 'properties' },
  { label: 'About', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Contact', route: 'contact' },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const isNavItemActive = (itemRoute: PageRoute) => {
    if (activeRoute === 'property-details' && itemRoute === 'properties') {
      return true;
    }
    return activeRoute === itemRoute;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-deep-forest-green text-warm-ivory border-b border-muted-gold/25">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold rounded text-left whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rotate-45 bg-muted-gold inline-block shrink-0" aria-hidden="true" />
          <span className="font-headline text-title-lg tracking-wider uppercase text-warm-ivory whitespace-nowrap">
            The Aurelia Estates
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.route);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`font-label text-label-lg pb-1 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold rounded-sm ${
                  active
                    ? 'text-warm-ivory border-b-2 border-muted-gold'
                    : 'text-ivory-muted hover:text-warm-ivory border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 rounded bg-muted-gold text-deep-forest-green font-label text-label-lg hover:bg-accent-hover transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-ivory whitespace-nowrap shrink-0 cursor-pointer"
          >
            Private Consultation
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-muted-gold/40 text-warm-ivory hover:border-muted-gold transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-deep-forest-green border-t border-muted-gold/25 px-gutter-md md:px-gutter-xl py-gutter-lg">
          <nav className="flex flex-col gap-gutter-md" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleLinkClick(item.route)}
                  className={`text-left font-label text-label-lg py-1 cursor-pointer ${
                    active ? 'text-warm-ivory' : 'text-ivory-muted hover:text-warm-ivory'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-gutter-sm inline-flex items-center justify-center px-5 py-3 rounded bg-muted-gold text-deep-forest-green font-label text-label-lg cursor-pointer"
            >
              Private Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
