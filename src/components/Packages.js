import React, { useRef, useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import './css/Packages.css';
import FooterSection from './FooterSection';
import Loader from './Loader';
import t1 from './images/t1.jpg';
import t2 from './images/tour2.jpg';
import t3 from './images/tour4.jpg';
import t4 from './images/tour3.jpg';
import t5 from './images/tour5.jpg';
import t6 from './images/tour6.jpg';

const staticPackages = [
  {
    title: 'Mystical Bhutan Adventure | Explore Taktsang Monastery',
    duration: '4 days & 3 nights',
    rating: '5.0', reviews: 122,
    locations: '1D Phuntsholing • 1D Thimphu City • 2D Paro',
    price: 50000, originalPrice: 52000, savings: 2000, usdPrice: 1000,
    image: t4,
    destinations: ['Phuentsholing', 'Thimphu', 'Paro'],
    description: '4-day Bhutan tour covering Phuentsholing, Thimphu, and Paro including Tiger\'s Nest Monastery.',
  },
  {
    title: 'Enchanting Bhutan Journey | Discover Paro Valley',
    duration: '6 days & 5 nights',
    rating: '5.0', reviews: 200,
    locations: '1D Phuntsholing • 1D Thimphu City • 1D Punakha +3',
    price: 75000, originalPrice: 80000, savings: 5000, usdPrice: 1200,
    image: t2,
    destinations: ['Phuentsholing', 'Thimphu', 'Punakha', 'Paro'],
    description: '6-day Bhutan journey through Phuentsholing, Thimphu, Punakha, and Paro Valley.',
  },
  {
    title: 'Scenic Bhutan Expedition | Capture Chele La Pass',
    duration: '7 days & 6 nights',
    rating: '4.5', reviews: 23,
    locations: '1D Phuntsholing • 2D Thimphu City • 2D Paro +2',
    price: 87500, originalPrice: 89000, savings: 1500, usdPrice: 1400,
    image: t3,
    destinations: ['Phuentsholing', 'Thimphu', 'Paro', 'Chele La Pass'],
    description: '7-day scenic Bhutan expedition including Chele La Pass and multiple Himalayan highlights.',
  },
  {
    title: 'Luxurious Bhutan Retreat | Relax & Explore',
    duration: '8 days & 7 nights',
    rating: '4.7', reviews: 44,
    locations: '2D Thimphu • 3D Punakha • 2D Paro',
    price: 100000, originalPrice: 110000, savings: 10000, usdPrice: 1800,
    image: t1,
    destinations: ['Thimphu', 'Punakha', 'Paro'],
    description: '8-day luxury Bhutan retreat with premium accommodation in Thimphu, Punakha, and Paro.',
  },
  {
    title: 'Cultural & Natural Wonders of Bhutan',
    duration: '5 days & 4 nights',
    rating: '4.8', reviews: 55,
    locations: '1D Paro • 2D Thimphu • 1D Forest',
    price: 62500, originalPrice: 65000, savings: 2500, usdPrice: 1350,
    image: t5,
    destinations: ['Paro', 'Thimphu'],
    description: '5-day cultural tour of Bhutan covering Paro, Thimphu, and natural forest areas.',
  },
  {
    title: 'Bhutan Photography Tour | Through the Lens',
    duration: '10 days & 9 nights',
    rating: '5.0', reviews: 18,
    locations: 'Multiple scenic spots',
    price: 125000, originalPrice: 130000, savings: 5000, usdPrice: 2000,
    image: t6,
    destinations: ['Paro', 'Thimphu', 'Punakha', 'Bumthang'],
    description: '10-day Bhutan photography tour visiting the most scenic spots across the kingdom.',
  },
];

const bestDeals = staticPackages.slice(0, 3);

const touristTripSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Bhutan Tour Packages by DrukQuest',
  itemListElement: staticPackages.map((pkg, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'TouristTrip',
      name: pkg.title,
      description: pkg.description,
      provider: { '@type': 'TravelAgency', name: 'DrukQuest', url: 'https://www.drukquest.com' },
      itinerary: {
        '@type': 'ItemList',
        itemListElement: pkg.destinations.map((d, j) => ({
          '@type': 'ListItem',
          position: j + 1,
          name: d,
        })),
      },
      offers: {
        '@type': 'Offer',
        price: pkg.price,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: 'https://www.drukquest.com/packages',
      },
    },
  })),
};

export default function Packages() {
  const packageRef = useRef(null);
  const dealsRef = useRef(null);
  const internationalRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [packages, setPackages] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [selectedPackage, setSelectedPackage] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPackages(staticPackages);
      setLoading(false);
    }, 800); // Reduced from 2500ms — no real fetch happening
    return () => clearTimeout(timer);
  }, []);

  const openCallbackDialog = (pkg) => { setSelectedPackage(pkg); setDialogOpen(true); };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!callbackName || !callbackPhone) { alert('Please fill all fields.'); return; }
    const message = encodeURIComponent(
      `Request Callback\nPackage: ${selectedPackage?.title}\nName: ${callbackName}\nPhone: ${callbackPhone}`
    );
    window.open(`https://wa.me/917099097003?text=${message}`, '_blank');
    setCallbackName(''); setCallbackPhone(''); setDialogOpen(false);
  };

  const renderPackageCards = (data, currencySymbol) =>
    data.map((pkg, i) => {
      const isIntl = currencySymbol === '$';
      const displayPrice = isIntl ? pkg.usdPrice?.toLocaleString() ?? 'N/A' : pkg.price.toLocaleString();
      return (
        <div className="package-card" key={i}>
          <img src={pkg.image} alt={pkg.title} className="package-image" loading="lazy" />
          <div className="package-details">
            <p className="duration">{pkg.duration}</p>
            <p className="rating">⭐ {pkg.rating} <span>({pkg.reviews} reviews)</span></p>
            <h3 className="title">{pkg.title}</h3>
            <p className="locations">{pkg.locations}</p>
            <div className="price-box">
              <p className="price">{currencySymbol} {displayPrice}</p>
              {!isIntl && (
                <>
                  <p className="original-price">{currencySymbol} {pkg.originalPrice?.toLocaleString()}</p>
                  <span className="save">SAVE {currencySymbol} {pkg.savings?.toLocaleString()}</span>
                </>
              )}
            </div>
            <button className="callback-btn" onClick={() => openCallbackDialog(pkg)}>
              Request Callback
            </button>
          </div>
        </div>
      );
    });

  const SectionWithScroll = ({ title, subtitle, refVar, data, currencySymbol = 'INR' }) => (
    <section className="packages-section">
      <h2 className="section-title">{title}</h2>
      <p className="subtitle">{subtitle}</p>
      <div className="packages-container" ref={refVar}>
        {renderPackageCards(data, currencySymbol)}
      </div>
    </section>
  );

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Bhutan Tour Packages & Prices 2026 | DrukQuest</title>
        <meta name="description" content="Browse DrukQuest's handpicked Bhutan tour packages — 4 to 10 nights starting ₹50,000 for Indians and $1,000 for international travelers. Includes guides, transport, and meals." />
        <meta name="keywords" content="Bhutan tour packages 2026, Bhutan holiday packages, Bhutan trip cost, Paro tour package, Thimphu package, Bhutan trekking package, international Bhutan tour" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.drukquest.com/packages" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.drukquest.com/packages" />
        <meta property="og:title" content="Bhutan Tour Packages & Prices 2026 | DrukQuest" />
        <meta property="og:description" content="6 handpicked Bhutan packages from 4 to 10 nights. INR pricing for Indians, USD for international travelers. Guides, transport, and meals included." />
        <meta property="og:image" content="https://www.drukquest.com/og-image.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bhutan Tour Packages 2026 | DrukQuest" />
        <meta name="twitter:description" content="4 to 10-night Bhutan packages starting ₹50,000. Government-verified, local-guided tours." />
        <meta name="twitter:image" content="https://www.drukquest.com/og-image.jpg" />

        <script type="application/ld+json">{JSON.stringify(touristTripSchema)}</script>
      </Helmet>

      <section className="tour-detail-section">
        <h1>Explore Bhutan with Our Exclusive Tour Packages</h1>
        <p>
          Discover the magic of Bhutan — the Land of the Thunder Dragon — with our curated tour packages.
          Whether you're seeking spiritual serenity, breathtaking Himalayan views, or authentic cultural
          experiences, our Bhutan tours cater to all types of travelers.
        </p>
        <p>
          Our handpicked packages include guided tours to iconic locations like Paro Taktsang (Tiger's Nest
          Monastery), Thimphu, Punakha Dzong, and Chele La Pass. Experience the best of Bhutanese
          hospitality, cuisine, and tradition on every journey.
        </p>
        <p>
          You can also <a href="/contact">contact us</a> for custom itineraries tailored to your interests and budget.
        </p>
      </section>

      <SectionWithScroll title="Staff Handpicked ✨" subtitle="Curated with local expertise" refVar={packageRef} data={packages} currencySymbol="INR" />
      <SectionWithScroll title="Best Deals 🔥" subtitle="Top-rated trips at special prices" refVar={dealsRef} data={bestDeals} currencySymbol="INR" />
      <SectionWithScroll title="For International Travellers 🌍" subtitle="USD pricing — all inclusive" refVar={internationalRef} data={packages} currencySymbol="$" />

      {dialogOpen && (
        <div className="callback-dialog-overlay">
          <div className="callback-dialog">
            <h3>Request a Callback</h3>
            <form onSubmit={handleSubmit}>
              <label>
                Name:
                <input type="text" value={callbackName} onChange={(e) => setCallbackName(e.target.value)} required />
              </label>
              <label>
                Phone:
                <input type="tel" value={callbackPhone} onChange={(e) => setCallbackPhone(e.target.value)} required />
              </label>
              <div className="dialog-buttons">
                <button type="submit">Submit</button>
                <button type="button" onClick={() => setDialogOpen(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <FooterSection />
    </>
  );
}