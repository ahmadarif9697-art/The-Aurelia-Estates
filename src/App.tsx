/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  AdvisoryDeskKey,
  PageRoute,
  PROPERTIES,
  PriceRangeKey,
  RegionKey,
  ResidenceType,
} from './data/estatesData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailsPage } from './pages/PropertyDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'The Aurelia Estates — Discover Spaces. Experience Exceptional Living.',
  properties: 'Properties — The Aurelia Estates',
  'property-details': 'Residence Details — The Aurelia Estates',
  about: 'About — The Aurelia Estates',
  services: 'Services — The Aurelia Estates',
  contact: 'Contact — The Aurelia Estates',
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('villa-torno');
  const [filterType, setFilterType] = useState<ResidenceType | 'all'>('all');
  const [filterRegion, setFilterRegion] = useState<RegionKey | 'all'>('all');
  const [filterEnclave, setFilterEnclave] = useState<string>('');
  const [filterPriceRange, setFilterPriceRange] = useState<PriceRangeKey>('');
  const [selectedDesk, setSelectedDesk] = useState<AdvisoryDeskKey>('acquisition');

  useEffect(() => {
    if (route === 'property-details') {
      const property = PROPERTIES.find((item) => item.id === selectedPropertyId);
      document.title = property
        ? `${property.title}, ${property.locationLabel} — The Aurelia Estates`
        : ROUTE_TITLES['property-details'];
    } else {
      document.title = ROUTE_TITLES[route];
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route, selectedPropertyId]);

  const navigateTo = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
  };

  const handleSelectProperty = (propertyId: string) => {
    setSelectedPropertyId(propertyId);
    setRoute('property-details');
  };

  const handleSearchPortfolio = (filters: {
    enclave: string;
    type: ResidenceType | 'all';
    priceRange: PriceRangeKey;
  }) => {
    setFilterEnclave(filters.enclave);
    setFilterType(filters.type);
    setFilterPriceRange(filters.priceRange);

    if (filters.enclave === 'lake-como' || filters.enclave === 'tuscany') {
      setFilterRegion('italy');
    } else if (filters.enclave === 'mayfair') {
      setFilterRegion('uk');
    } else if (filters.enclave === 'ibiza') {
      setFilterRegion('spain');
    } else if (filters.enclave === 'zurich' || filters.enclave === 'gstaad') {
      setFilterRegion('switzerland');
    } else {
      setFilterRegion('all');
    }

    setRoute('properties');
  };

  const handleFilterProperties = (type: ResidenceType | 'all' = 'all') => {
    setFilterType(type);
    setFilterRegion('all');
    setFilterEnclave('');
    setFilterPriceRange('');
    setRoute('properties');
  };

  const handleResetFilters = () => {
    setFilterType('all');
    setFilterRegion('all');
    setFilterEnclave('');
    setFilterPriceRange('');
  };

  const handleSelectServiceDesk = (desk: AdvisoryDeskKey) => {
    setSelectedDesk(desk);
    setRoute('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header activeRoute={route} onNavigate={navigateTo} />

      <main className="flex-1 overflow-x-clip">
        {route === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectProperty={handleSelectProperty}
            onSearchPortfolio={handleSearchPortfolio}
          />
        )}

        {route === 'properties' && (
          <PropertiesPage
            activeType={filterType}
            activeRegion={filterRegion}
            activeEnclave={filterEnclave}
            activePriceRange={filterPriceRange}
            onChangeType={(type) => {
              setFilterEnclave('');
              setFilterType(type);
            }}
            onChangeRegion={(region) => {
              setFilterEnclave('');
              setFilterRegion(region);
            }}
            onChangePriceRange={(range) => setFilterPriceRange(range)}
            onResetFilters={handleResetFilters}
            onSelectProperty={handleSelectProperty}
          />
        )}

        {route === 'property-details' && (
          <PropertyDetailsPage
            propertyId={selectedPropertyId}
            onBackToPortfolio={() => navigateTo('properties')}
            onSelectProperty={handleSelectProperty}
          />
        )}

        {route === 'about' && <AboutPage />}

        {route === 'services' && <ServicesPage onSelectServiceDesk={handleSelectServiceDesk} />}

        {route === 'contact' && <ContactPage initialDesk={selectedDesk} />}
      </main>

      <Footer
        onNavigate={navigateTo}
        onSelectProperty={handleSelectProperty}
        onFilterProperties={handleFilterProperties}
        onSelectServiceDesk={handleSelectServiceDesk}
      />
    </div>
  );
}
