export type PageRoute =
  | 'home'
  | 'properties'
  | 'property-details'
  | 'about'
  | 'services'
  | 'contact';

export type ResidenceType = 'villa' | 'penthouse' | 'townhouse' | 'chalet';
export type RegionKey = 'italy' | 'uk' | 'spain' | 'switzerland';
export type PriceRangeKey = '' | 'under-1cr' | '1cr-2cr' | '2cr-3.5cr' | '3.5cr+';
export type SortOrderKey = 'featured' | 'price-asc' | 'price-desc';
export type AdvisoryDeskKey = 'acquisition' | 'sale' | 'consultation' | 'investment';

export const SA_CROWN_DETAILS = {
  businessName: 'SA Crown Web Design',
  tagline: 'Your Business Deserves a Better Website.',
  websiteUrl: 'http://www.sacrown.in',
  websiteDisplay: 'www.sacrown.in',
  email: 'sales.sacrown@gmail.com',
  whatsappDisplay: '+91 60065 06680',
  whatsappHref: 'https://wa.me/916006506680',
  serviceArea: 'Serving clients across India and worldwide.',
  credit: 'Website designed and developed by SA Crown Web Design.',
} as const;

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface PropertySpec {
  label: string;
  value: string;
  tabular?: boolean;
}

export interface PropertyAmenity {
  icon: string;
  label: string;
}

export interface PropertyItem {
  id: string;
  refCode: string;
  title: string;
  locationLabel: string;
  fullLocationLabel: string;
  enclaveKey: string;
  region: RegionKey;
  type: ResidenceType;
  badge: string;
  priceDisplay: string;
  priceLakhs: number;
  summary: string;
  cardSummary: string;
  bedsBathsSummary: string;
  featured: boolean;
  heroImage: GalleryImage;
  gallery: GalleryImage[];
  specs: PropertySpec[];
  narrativeLead: string;
  narrativeBody: string;
  amenities: PropertyAmenity[];
  advisorId: string;
}

export interface TeamPartner {
  id: string;
  name: string;
  role: string;
  summary: string;
  offices: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ServiceItem {
  id: AdvisoryDeskKey;
  indexLabel: string;
  title: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  bullets: string[];
  ctaLabel: string;
}

export interface OfficeLocation {
  country: string;
  cityTitle: string;
  address: string;
  phone: string;
}

export const ASSETS = {
  heroVilla:
    'https://lh3.googleusercontent.com/aida/ALJJyrAW3hlJ5rolMlaTiQRSg1zKPc7sny2k5ai3jiD5ryS8ru58nk0A81TG9FYu7K8bNc11opWoPhFW8dCEpvVMqkH1J2wXmi2AqltRZZh4-0fYY1NNIA4KVJe5pGvYMjBvHR1JTTobkkTtOm1yDtTiB-cEG2rXu3xZPu8dFaAypA0nfGOqUsx2CqVoXYAd5ejE6cxfg4W_wfEZWSWqTURCrsKsBMNJrMX5mSMyFKQaDsyxy9GxxJOQnmk_NdgQSvoQfw',
  villaLakeComo:
    'https://lh3.googleusercontent.com/aida/ALJJyrB-YhjZXCHDyqEJD9gaPav-GN2lqtLNUzT0pr_3a8MqpOlKhkGdFFfJEvexK9otTzKn64a6Qs8faOemCysfK8p4zOVUMIG37HCJ3EQ69tbQ3LYsy_v3U_vlCyvs4fQ1sZD6o3b84M0uHTn61qJhTdaRQ2Y1KVrjaR8oG-QLOBf1qAdr-nSpHHFBJrcvLKUAZIaldLLHnhINEjL_UBbmN_DsNeZifthFXdHfE1VDDfAInEgsVlUCHyNc',
  penthouseMayfair:
    'https://lh3.googleusercontent.com/aida/ALJJyrAhpjFY1Jjy9ZBzrplh89xv1uFHXtxIF4RlxlgPvJLl5uExAYukA9mOejXWdifBXoMZkMnr54JbsaGsjI2XRr82faliXSRJHVoKdTaI8jAvZu1biATEHOYgIsDW2xfR8x70qFVX3pqadrGVllUSisEf42ZjukzM9djrwGJuJHQfFGlIXR72vOeA86L3H9cJe97XnoPDa_jeHHMcIUxs-rtJfRk3WOelZM3M7g0wNNTp3tvOHKqn4Ic_q50',
  villaIbiza:
    'https://lh3.googleusercontent.com/aida/ALJJyrDkTS5bRq-hiLJ9BonIoJD7mgw8ZSMP_DXgoAJoM00hvyiHYz3N_RHPmwbKis22wVHyB71R8NnMK-4INvzH3bAnh6giZx10mDNlXal0PtsZgjLkpZtnm4K5W64J8dvb9I1fbtOVc8gaAvswNlpf_FsGeLLePYhH3makWNUIfDMhSGAlBLJl_3-fw5pLm79aRz3EiERzvxmBm4UUTIhALrjGbpsjhKRw51pq5EBi94F4gE9sDU3fm7vDC9E8e4U4JA',
  townhouseZurich:
    'https://lh3.googleusercontent.com/aida/ALJJyrB5kuK-etEANab35r0fXQ8DR0WJp5jRTcd-VBepIp90eGLm4I6K065Z-vGtV87thnMsXUsUyeHc5hXE7j45FNLHwZ_G-EtMT8bYRu2ED3j2KQGjTZVEmPu1JSwhHIzTEP8syofpIIGUvkKX1p17YZVhkGnz5Bi_2daaJHVCJi1mPPUVjkYjXI08QWuzHQUEhazBB1QroB7DEV962ydKAWtp5fItsowpcs_UNfXstqc2r1TGLxYWOnzT',
  chaletGstaad:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJCN8bbREusVTsV3de5rTQltnVA72ORPUjIl2kOc074gyPWSMbELr5JjTSdiz8v4OL71VU9N1LkcP-5kIGfnYSmYsDwB1lYMoZQyWGJXTLTCYgML_KHDZ2ptbfpfHe7_zYMymdE2OI8A0QwAcZDrNaJGUIiC3q-Zh_Z3w5jcuWkl8F4gUF41inDroBau_rtzrkmdYcksXT3dEQJAlYiEE8wvtGcz0QEqfw4Nd2bs443__XRzcz',
  aboutAtelier:
    'https://lh3.googleusercontent.com/aida/ALJJyrDpIRWULgwcPJGZkTO1CifY6tf6EqWBqKGWBHPLiD2uKHNdzoFGX0lSZ6i2ZMHKMk7SAtDn_8p-xcRSbAs2NUfByheN0gN-YOviVlYEIFrkCdgu1fk7vvecQ_I5SZC8Ekn63F-mBfbxqGDqRVHa0l3Y1giDvMpE7taSD10d79XPXY-jEoQDqr_p_DmMc-Udt_1Jn-rVge7bnKrtHxgZgbHBpmMWXdgM4wIou8NbsOKeOdOkR9qkRQaqMHfwg8xDFsk',
  interiorDining:
    'https://lh3.googleusercontent.com/aida/ALJJyrANweLY1PXT4te1MjTpsvP2rhb2RDneLWx_8yp2bxEtrFIflsX0A4PCK7d-gZJr7lcyptXt77oX6ZyZ1Nu134hURfHp7ZYDCItFkbtKoldLCbWonVSg7VK-Egs5Aa-mjB0x55sHT1WyqigygdvKkIFt_dWDRWiRxt5f20ufiZ3jNbGtvcp9lOFVpYE-n028HqDBSXB4F6wxvvFUDTF42GpSH9i6RsSq6z3tgM13_Pmj0_v0SzLz4UCdO5EYuswjyQ',
  interiorKitchen:
    'https://lh3.googleusercontent.com/aida/ALJJyrBczq77T4Zq0jlx212A5AVh0McHybfVInHXBnU2hYVmd2Ht5_ycvriy0mNMxj-nsmp7bBo6pqhWZ0Q61W5xjag1Kzei_-6Q6BrB0imHn997Bj4ohVrwe2QXcrCSv63KG2aOrL3Kq7urAnYcO4s1JaCrs8X8QQFC96YwlESjhoSord_vHCTSCNqQTtGZ5CeyLGqChhNe_RVgpI0-bMICvhb-r4jioQEGZtXCL7_AnTedQifx6Vt5kjOlX-9ZS2bHLYY',
  interiorSuite:
    'https://lh3.googleusercontent.com/aida/ALJJyrD7xdDbWlLJ7Mn85UmlS8lDecH-xzOyYcatZreCvhNTYYIGfFK8R3Ey5bnuCP14xuqSSV_Xl4d_dqRSTgcSE7wC3bOerawxcBMYeAi-htya3US3Bu7YXf15G6gqSFKdMGbahT_1G_gsE6jkSTfmO5Digyi5dCsnhptbkB8hIV5hRZuLg8U05V7DZ8fpxUywOH5mfLi4lRAAlBm-pNgEYIF5WDw_VgL2Y9ETngFRzFxjI9HhIjQKTDiFRcg12OVX6A',
  teamElena:
    'https://lh3.googleusercontent.com/aida/ALJJyrDC4ikSpIBZEf-Ls6k_KAGc33iSjCDspgzZzdrQ7Z4w9RmNWdWsaYITipy99SJNFd7p9PhITmXSwqKUs0jc-qZeCQorPnnEtYaraGfNrU1tkXBS65fJK4phiQ9c8HFjutegwtNM9kOxZA2IlhnZOkWbVkNXLKtJ4TbESa1rzwzJZK3ouxp1q9vqMI1xXA-OhxKUh-dxrWxgDoVvLERUsBXxS1dmFEPjs7Ek1wU-IAkSgDGmPKUyqCRvhA',
  teamJulian:
    'https://lh3.googleusercontent.com/aida/ALJJyrA8iX6x7faKJhRUwMTAdvy1RwvMlD5QjytInmqglw7sed14DgSw_Qhd3HJoU4azVwxceDcE5iVyzl1tif-3wSEPWEN9ty-MmSd0SDq5jF6m77SVHwAFrzpL9q4ojvoqxNVuZfLJ_5NNnW4-nYOd3ySjrD8_tOuErY89dRlflT_PW25ELPwitZqhG6exuzT_YYNXtlQs5_C88tfA7QIrKaiCXsOROi2CorvgONJxE7m0GBr4sKTIJ34h4v4',
  teamClaire:
    'https://lh3.googleusercontent.com/aida/ALJJyrDEpQtdML-hWjStnyfxzmZ8gbKug1u8e6IA0cHR4AZkR54aVCD93da_8XoUAyDGvYHrUiSoD8N0Q-UlNWCihaDFElK1eo4IYiQuX2wqxGU9WdQ08y4PRQcvad4gv4xGjZBdzWzsdQYOhGHVKdl2gEi1N8fiLWScpt-aTsuGC_zVrUKmlaDRvGh9_4OpKFaANGGs-qWJNZOdjh--bdt3s86Crl4LWu5sM-LwvSbmEtVWjIrTn_HHAw5-zdE',
} as const;

export const TEAM_PARTNERS: TeamPartner[] = [
  {
    id: 'elena-vance',
    name: 'Elena Vance',
    role: 'Managing Partner',
    summary: 'Oversees European off-market acquisitions across Lake Como, Milan, and Zurich.',
    offices: 'Zurich · Milan',
    imageSrc: ASSETS.teamElena,
    imageAlt: 'Elena Vance, Managing Partner',
  },
  {
    id: 'julian-thorne',
    name: 'Julian Thorne',
    role: 'Senior Architectural Advisor',
    summary: 'Former chartered architect leading structural provenance and London prime mandates.',
    offices: 'Mayfair, London',
    imageSrc: ASSETS.teamJulian,
    imageAlt: 'Julian Thorne, Senior Architectural Advisor',
  },
  {
    id: 'claire-moreau',
    name: 'Claire Moreau',
    role: 'Head of Private Client Advisory',
    summary: 'Directs family office relocations, cross-border structuring, and alpine estates.',
    offices: 'Geneva · Gstaad',
    imageSrc: ASSETS.teamClaire,
    imageAlt: 'Claire Moreau, Head of Private Client Advisory',
  },
];

export const PROPERTIES: PropertyItem[] = [
  {
    id: 'villa-torno',
    refCode: 'AUR-LC-042',
    title: 'Villa Torno',
    locationLabel: 'Lake Como, Italy',
    fullLocationLabel: 'Lake Como, Lombardy, Italy',
    enclaveKey: 'lake-como',
    region: 'italy',
    type: 'villa',
    badge: 'Exclusive Mandate',
    priceDisplay: '₹2.50 crore',
    priceLakhs: 250,
    summary: 'Limestone waterfront estate with private mooring and terraced cypress gardens.',
    cardSummary: 'Waterfront limestone residence with private deep-water mooring and 820 sq m interior.',
    bedsBathsSummary: '6 Beds · 7 Baths',
    featured: true,
    heroImage: {
      src: ASSETS.villaLakeComo,
      alt: 'Villa Torno exterior terrace overlooking Lake Como',
      caption: 'Lakefront limestone elevation and reflection terrace',
    },
    gallery: [
      {
        src: ASSETS.interiorDining,
        alt: 'Travertine fireplace and dining gallery',
        caption: 'Travertine fireplace and dining gallery',
      },
      {
        src: ASSETS.interiorKitchen,
        alt: 'Bespoke green marble architectural kitchen',
        caption: 'Bespoke green marble architectural kitchen',
      },
      {
        src: ASSETS.interiorSuite,
        alt: 'Primary bedroom suite with walnut paneling',
        caption: 'Primary bedroom suite with walnut paneling',
      },
    ],
    specs: [
      { label: 'Bedrooms', value: '6 Suites', tabular: true },
      { label: 'Bathrooms', value: '7 Full · 2 Half', tabular: true },
      { label: 'Interior Area', value: '820 sq m', tabular: true },
      { label: 'Private Grounds', value: '4,200 sq m', tabular: true },
      { label: 'Waterfront', value: 'Private Mooring', tabular: false },
      { label: 'Year Restored', value: '2024', tabular: true },
    ],
    narrativeLead:
      'Positioned along the eastern shore of Lake Como, Villa Torno pairs local Moltrasio limestone with slender bronze-framed glazing that opens every principal room to uninterrupted water and alpine vistas.',
    narrativeBody:
      'Completed in 2024 by a Milanese architectural practice, the residence spans three terraced levels connected by a private lift. Interiors feature wide-plank smoked oak, monolithic green marble in the culinary gallery, and a shaded travertine loggia descending toward the lakefront boathouse.',
    amenities: [
      { icon: 'pool', label: 'Heated Infinity Reflection Pool' },
      { icon: 'directions_boat', label: 'Private Deep-Water Boathouse' },
      { icon: 'wine_bar', label: '1,200-Bottle Stone Wine Cellar' },
      { icon: 'elevator', label: 'Private Internal Residence Lift' },
      { icon: 'thermostat', label: 'Geothermal Radiant Climate System' },
      { icon: 'garage', label: 'Subterranean 4-Car Gallery' },
    ],
    advisorId: 'elena-vance',
  },
  {
    id: 'grosvenor-penthouse',
    refCode: 'AUR-LDN-019',
    title: 'The Grosvenor Penthouse',
    locationLabel: 'Mayfair, London',
    fullLocationLabel: 'Grosvenor Square, Mayfair, London',
    enclaveKey: 'mayfair',
    region: 'uk',
    type: 'penthouse',
    badge: 'New Listing',
    priceDisplay: '₹1.75 crore',
    priceLakhs: 175,
    summary: 'Lateral duplex residence with herringbone oak floors and private roof terrace.',
    cardSummary: 'Lateral duplex apartment with private lift access, roof terrace, and 540 sq m living space.',
    bedsBathsSummary: '4 Beds · 5 Baths',
    featured: true,
    heroImage: {
      src: ASSETS.penthouseMayfair,
      alt: 'The Grosvenor Penthouse living room in Mayfair',
      caption: 'Double-aspect drawing room with bespoke bronze glazing',
    },
    gallery: [
      {
        src: ASSETS.interiorDining,
        alt: 'Formal reception and dining salon overlooking Mayfair',
        caption: 'Formal reception and dining salon',
      },
      {
        src: ASSETS.interiorKitchen,
        alt: 'Verde Alpi marble kitchen and private butler pantry',
        caption: 'Verde Alpi marble culinary gallery',
      },
      {
        src: ASSETS.interiorSuite,
        alt: 'Principal bedroom wing with custom walnut joinery',
        caption: 'Principal bedroom wing',
      },
    ],
    specs: [
      { label: 'Bedrooms', value: '4 Suites', tabular: true },
      { label: 'Bathrooms', value: '5 Full · 1 Half', tabular: true },
      { label: 'Interior Area', value: '540 sq m', tabular: true },
      { label: 'Roof Terrace', value: '145 sq m', tabular: true },
      { label: 'Tenure', value: 'Share of Freehold', tabular: false },
      { label: 'Completed', value: '2025', tabular: true },
    ],
    narrativeLead:
      'Occupying the upper two floors of a Grade II-listed Portland stone building moments from Grosvenor Square, The Grosvenor Penthouse pairs classical London proportions with calm contemporary materiality.',
    narrativeBody:
      'Accessed directly via a key-coded passenger lift, the lateral footprint centers on an 18-metre double reception room with fumed European oak herringbone floors, acoustic glazing, and a private landscaped rooftop terrace overlooking Mayfair rooftops.',
    amenities: [
      { icon: 'elevator', label: 'Direct Key-Coded Lift Access' },
      { icon: 'deck', label: 'Landscaped Private Roof Terrace' },
      { icon: 'wine_bar', label: 'Climate-Controlled Wine Room' },
      { icon: 'security', label: '24-Hour Resident Porterage' },
      { icon: 'thermostat', label: 'Concealed Comfort Cooling' },
      { icon: 'garage', label: 'Two Valet Underground Bays' },
    ],
    advisorId: 'julian-thorne',
  },
  {
    id: 'can-soler-residence',
    refCode: 'AUR-IBZ-031',
    title: 'Can Soler Residence',
    locationLabel: 'Es Cubells, Ibiza',
    fullLocationLabel: 'Es Cubells, Balearic Islands, Spain',
    enclaveKey: 'ibiza',
    region: 'spain',
    type: 'villa',
    badge: 'Private Collection',
    priceDisplay: '₹1.25 crore',
    priceLakhs: 125,
    summary: 'Cantilevered Mediterranean family house set within ancient olive groves.',
    cardSummary: 'Cantilevered Mediterranean family villa with dry-stone courtyards and 610 sq m interior.',
    bedsBathsSummary: '5 Beds · 6 Baths',
    featured: true,
    heroImage: {
      src: ASSETS.villaIbiza,
      alt: 'Can Soler architectural family villa in Ibiza',
      caption: 'South-facing cantilevered terrace above the Balearic coast',
    },
    gallery: [
      {
        src: ASSETS.interiorDining,
        alt: 'Sunlit limestone living and dining pavilion',
        caption: 'Limestone living and dining pavilion',
      },
      {
        src: ASSETS.interiorKitchen,
        alt: 'Monolithic stone island and outdoor summer kitchen',
        caption: 'Architectural stone kitchen',
      },
      {
        src: ASSETS.interiorSuite,
        alt: 'Sea-facing primary suite opening to cedar terrace',
        caption: 'Sea-facing primary suite',
      },
    ],
    specs: [
      { label: 'Bedrooms', value: '5 Suites', tabular: true },
      { label: 'Bathrooms', value: '6 Full', tabular: true },
      { label: 'Interior Area', value: '610 sq m', tabular: true },
      { label: 'Private Land', value: '18,500 sq m', tabular: true },
      { label: 'Orientation', value: 'South · Sea View', tabular: false },
      { label: 'Year Built', value: '2023', tabular: true },
    ],
    narrativeLead:
      'Set on an elevated promontory near Es Cubells, Can Soler Residence is composed of hand-dressed Balearic marès stone and deep cantilevered timber pergolas that frame uninterrupted views toward Formentera.',
    narrativeBody:
      'Designed for year-round Mediterranean living, the estate includes a main five-bedroom residence, an independent guest casita nestled among ancient olive trees, and a 22-metre saltwater lap pool bordered by wild rosemary.',
    amenities: [
      { icon: 'pool', label: '22-Metre Saltwater Lap Pool' },
      { icon: 'villa', label: 'Independent Two-Bed Guest Casita' },
      { icon: 'solar_power', label: 'Off-Grid Solar & Borehole Supply' },
      { icon: 'spa', label: 'Cedar Sauna & Outdoor Shower' },
      { icon: 'wine_bar', label: 'Subterranean Bodega' },
      { icon: 'garage', label: 'Shaded Four-Vehicle Courtyard' },
    ],
    advisorId: 'elena-vance',
  },
  {
    id: 'seefeld-limestone-house',
    refCode: 'AUR-ZRH-008',
    title: 'Seefeld Limestone House',
    locationLabel: 'Seefeld, Zurich',
    fullLocationLabel: 'Seefeld Quartier, 8008 Zurich, Switzerland',
    enclaveKey: 'zurich',
    region: 'switzerland',
    type: 'townhouse',
    badge: 'Off-Market',
    priceDisplay: '₹85 lakh',
    priceLakhs: 85,
    summary: 'Contemporary urban townhouse with bronze fenestration, private garden, and 490 sq m.',
    cardSummary: 'Contemporary urban townhouse with bronze fenestration, private garden, and 490 sq m.',
    bedsBathsSummary: '5 Beds · 5 Baths',
    featured: false,
    heroImage: {
      src: ASSETS.townhouseZurich,
      alt: 'Seefeld Limestone Townhouse in Zurich',
      caption: 'Jura limestone facade and private courtyard entrance',
    },
    gallery: [
      {
        src: ASSETS.interiorDining,
        alt: 'Double-height library and dining salon',
        caption: 'Double-height library and dining salon',
      },
      {
        src: ASSETS.interiorKitchen,
        alt: 'Swiss craft kitchen in brushed brass and marble',
        caption: 'Brushed brass and marble kitchen',
      },
      {
        src: ASSETS.interiorSuite,
        alt: 'Top-floor principal suite with lake glimpse',
        caption: 'Top-floor principal suite',
      },
    ],
    specs: [
      { label: 'Bedrooms', value: '5 Suites', tabular: true },
      { label: 'Bathrooms', value: '5 Full · 1 Half', tabular: true },
      { label: 'Interior Area', value: '490 sq m', tabular: true },
      { label: 'Walled Garden', value: '380 sq m', tabular: true },
      { label: 'Proximity', value: '2 min to Lake', tabular: false },
      { label: 'Year Built', value: '2024', tabular: true },
    ],
    narrativeLead:
      'Three minutes from the Lake Zurich promenade, Seefeld Limestone House offers rare single-family privacy within Zurich’s most walkable architectural quarter.',
    narrativeBody:
      'Behind a serene Jura limestone street elevation, four sunlit levels organize around an internal planted lightwell, uniting museum-grade art lighting, acoustic oak paneling, and a walled southwest garden.',
    amenities: [
      { icon: 'yard', label: 'Private Walled South Garden' },
      { icon: 'elevator', label: 'Internal Glass-Shaft Lift' },
      { icon: 'thermostat', label: 'Minergie-P Geothermal Heating' },
      { icon: 'wine_bar', label: 'Tasting Room & 900-Bottle Cellar' },
      { icon: 'security', label: 'Biometric Entry & Perimeter' },
      { icon: 'garage', label: 'Private Double Garage Box' },
    ],
    advisorId: 'claire-moreau',
  },
  {
    id: 'chalet-oberbort',
    refCode: 'AUR-GST-014',
    title: 'Chalet Oberbort',
    locationLabel: 'Oberbort, Gstaad',
    fullLocationLabel: 'Oberbort, 3780 Gstaad, Switzerland',
    enclaveKey: 'gstaad',
    region: 'switzerland',
    type: 'chalet',
    badge: 'Alpine Estate',
    priceDisplay: '₹3.75 crore',
    priceLakhs: 375,
    summary: 'Aged timber and Valser stone alpine family residence spanning 950 sq m with mountain views.',
    cardSummary: 'Aged timber and Valser stone alpine family residence spanning 950 sq m with mountain views.',
    bedsBathsSummary: '7 Beds · 8 Baths',
    featured: false,
    heroImage: {
      src: ASSETS.chaletGstaad,
      alt: 'Chalet Oberbort in Gstaad',
      caption: 'South-facing reclaimed larch balconies overlooking the Saanenland',
    },
    gallery: [
      {
        src: ASSETS.interiorDining,
        alt: 'Grand hearth room and alpine dining salon',
        caption: 'Grand hearth room and dining salon',
      },
      {
        src: ASSETS.interiorKitchen,
        alt: 'Chef kitchen clad in dark Valser quartzite',
        caption: 'Valser quartzite kitchen',
      },
      {
        src: ASSETS.interiorSuite,
        alt: 'Master alpine suite with bespoke walnut millwork',
        caption: 'Master alpine suite',
      },
    ],
    specs: [
      { label: 'Bedrooms', value: '7 Suites', tabular: true },
      { label: 'Bathrooms', value: '8 Full · 2 Half', tabular: true },
      { label: 'Interior Area', value: '950 sq m', tabular: true },
      { label: 'Alpine Plot', value: '3,100 sq m', tabular: true },
      { label: 'Aspect', value: 'Oberbort South', tabular: false },
      { label: 'Completed', value: '2023', tabular: true },
    ],
    narrativeLead:
      'Commanding panoramic views across the Gstaad valley from the coveted Oberbort hillside, Chalet Oberbort unites traditional Simmental craftsmanship with discreet wellness engineering.',
    narrativeBody:
      'Constructed from 18th-century reclaimed larch and quarried Valser quartzite, the residence includes a 20-metre indoor stone lap pool, private ski room with direct chauffeur tunnel, and self-contained staff quarters.',
    amenities: [
      { icon: 'pool', label: '20m Indoor Valser Stone Pool' },
      { icon: 'spa', label: 'Hammam, Sauna & Cold Plunge' },
      { icon: 'downhill_skiing', label: 'Heated Private Ski & Boot Salon' },
      { icon: 'movie', label: 'Acoustically Isolated Screening Room' },
      { icon: 'elevator', label: 'Private Five-Level Lift' },
      { icon: 'garage', label: 'Heated Six-Car Subterranean Bay' },
    ],
    advisorId: 'claire-moreau',
  },
  {
    id: 'villa-cipressi',
    refCode: 'AUR-TOS-027',
    title: 'Villa Cipressi',
    locationLabel: "Val d'Orcia, Tuscany",
    fullLocationLabel: "Val d'Orcia, Siena, Tuscany, Italy",
    enclaveKey: 'tuscany',
    region: 'italy',
    type: 'villa',
    badge: 'Country Estate',
    priceDisplay: '₹65 lakh',
    priceLakhs: 65,
    summary: 'Contemporary travertine villa set amid 12 hectares of private olive groves and reflection pool.',
    cardSummary: 'Contemporary travertine villa set amid 12 hectares of private olive groves and reflection pool.',
    bedsBathsSummary: '5 Beds · 5 Baths',
    featured: false,
    heroImage: {
      src: ASSETS.heroVilla,
      alt: "Villa Cipressi in Val d'Orcia",
      caption: 'Travertine pavilion and reflection pool amid cypress trees',
    },
    gallery: [
      {
        src: ASSETS.interiorDining,
        alt: 'Vaulted dining hall opening onto olive terraces',
        caption: 'Vaulted travertine dining hall',
      },
      {
        src: ASSETS.interiorKitchen,
        alt: 'Custom marble kitchen for Tuscan entertaining',
        caption: 'Artisanal stone kitchen',
      },
      {
        src: ASSETS.interiorSuite,
        alt: 'Quiet garden bedroom suite in oiled oak',
        caption: 'Garden bedroom suite',
      },
    ],
    specs: [
      { label: 'Bedrooms', value: '5 Suites', tabular: true },
      { label: 'Bathrooms', value: '5 Full · 1 Half', tabular: true },
      { label: 'Interior Area', value: '680 sq m', tabular: true },
      { label: 'Estate Grounds', value: '12 Hectares', tabular: true },
      { label: 'Production', value: 'Organic Olive Grove', tabular: false },
      { label: 'Year Restored', value: '2024', tabular: true },
    ],
    narrativeLead:
      "Surrounded by UNESCO-protected rolling hills in the Val d'Orcia, Villa Cipressi reinterprets the classical Tuscan podere in honed Rapolano travertine and weathered bronze.",
    narrativeBody:
      'Set at the end of a private cypress-lined drive, the estate pairs effortless single-level indoor-outdoor living with 1,400 producing olive trees, a shaded dining pergola, and a tranquil reflection pool.',
    amenities: [
      { icon: 'pool', label: 'Travertine Infinity Reflection Pool' },
      { icon: 'park', label: '12 Hectares with 1,400 Olive Trees' },
      { icon: 'wine_bar', label: 'Vaulted Tasting Cellar' },
      { icon: 'outdoor_grill', label: 'Pergola Summer Kitchen & Oven' },
      { icon: 'thermostat', label: 'Solar-Assisted Radiant Floors' },
      { icon: 'flight_land', label: 'Private Helipad Approval' },
    ],
    advisorId: 'elena-vance',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'acquisition',
    indexLabel: '01 · Acquisition',
    title: 'Property Buying',
    icon: 'key',
    shortDescription: 'Access to private off-market residences and end-to-end acquisition due diligence.',
    fullDescription:
      'Dedicated buyer representation providing access to private off-market estates, architectural due diligence, and confidential price negotiation.',
    bullets: [
      'Off-market residential sourcing across 14 enclaves',
      'Structural survey & legal title coordination',
      'Discreet representation through closing',
    ],
    ctaLabel: 'Initiate Acquisition Brief',
  },
  {
    id: 'sale',
    indexLabel: '02 · Placement',
    title: 'Property Selling',
    icon: 'verified',
    shortDescription: 'Editorial presentation and discreet placement to vetted international buyers.',
    fullDescription:
      'Bespoke valuation, architectural photography, and private placement to our global registry of pre-qualified residential buyers.',
    bullets: [
      'Editorial monograph & architectural film production',
      'Private, non-public mandate options available',
      'Vetted international buyer qualification',
    ],
    ctaLabel: 'Request Private Valuation',
  },
  {
    id: 'consultation',
    indexLabel: '03 · Advisory',
    title: 'Consultation',
    icon: 'architecture',
    shortDescription: 'Architectural feasibility, restoration advisory, and private family relocation planning.',
    fullDescription:
      'Tailored architectural feasibility, heritage restoration guidance, and family relocation planning with trusted local specialists.',
    bullets: [
      'Architect & interior studio introductions',
      'Planning permission & heritage assessment',
      'Private family relocation concierge',
    ],
    ctaLabel: 'Book Advisory Session',
  },
  {
    id: 'investment',
    indexLabel: '04 · Capital',
    title: 'Investment Guidance',
    icon: 'trending_up',
    shortDescription: 'Long-term capital preservation across prime European residential markets.',
    fullDescription:
      'Strategic residential portfolio allocation focused on long-term capital preservation and scarcity value in prime European hubs.',
    bullets: [
      'Prime market yield & liquidity benchmarking',
      'Cross-border tax & holding structure referrals',
      'Ongoing asset & estate stewardship',
    ],
    ctaLabel: 'Speak With Investment Desk',
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    country: 'United Kingdom',
    cityTitle: 'London — Mayfair',
    address: '24 Grosvenor Street, Mayfair, London W1K 4QN',
    phone: '+44 20 7946 0821',
  },
  {
    country: 'Switzerland',
    cityTitle: 'Zurich — Talstrasse',
    address: 'Talstrasse 82, 8001 Zürich, Switzerland',
    phone: '+41 44 580 24 10',
  },
  {
    country: 'Italy',
    cityTitle: 'Milan — Brera',
    address: 'Via Solferino 18, 20121 Milano MI, Italy',
    phone: '+39 02 9475 3180',
  },
];
