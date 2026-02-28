import React, { useEffect, useState } from 'react';
import Button from './Button';
import './css/Hero.css';
import PerksSection from './PerksSections';
import DestinationsSection from './DestinationsSection';
import FooterSection from './FooterSection';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import Loader from './Loader';

export default function Hero() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Bhutan Tour Packages 2026 | Government-Verified Travel – DrukQuest</title>
        <meta name="description" content="Explore Bhutan with DrukQuest — curated, government-verified tour packages from ₹50,000 for Indians and $1,000 for international travelers. Local guides, hassle-free planning." />
        <meta name="keywords" content="Bhutan tour packages 2026, Bhutan travel from India, DrukQuest, Paro tour, Thimphu tourism, Tiger's Nest Bhutan, Bhutan trekking, Himalayan adventure" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.drukquest.com/" />

        <meta property="og:title" content="Bhutan Tour Packages 2026 | DrukQuest" />
        <meta property="og:description" content="Curated, government-verified Bhutan tour packages starting ₹50,000. Local guides, hassle-free travel, 300+ tours completed." />
        <meta property="og:image" content="https://www.drukquest.com/og-image.jpg" />
        <meta property="og:url" content="https://www.drukquest.com/" />
        <meta property="og:type" content="website" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bhutan Tour Packages 2026 | DrukQuest" />
        <meta name="twitter:description" content="Curated, government-verified Bhutan tours from ₹50,000. Book your Himalayan adventure with DrukQuest." />
        <meta name="twitter:image" content="https://www.drukquest.com/og-image.jpg" />

        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "name": "DrukQuest",
            "url": "https://www.drukquest.com",
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.drukquest.com/logo.png",
              "width": 192,
              "height": 192
            },
            "image": "https://www.drukquest.com/og-image.jpg",
            "description": "DrukQuest is a government-verified Bhutan travel agency offering curated tour packages for Indian and international travelers.",
            "priceRange": "₹50,000 – ₹1,25,000",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Changjalu",
              "addressLocality": "Thimphu",
              "postalCode": "11001",
              "addressCountry": "BT"
            },
            "telephone": "+97577765137",
            "email": "support@drukquest.com",
            "contactPoint": {
              "@type": "ContactPoint",
              "contactType": "Customer Service",
              "telephone": "+97577765137",
              "availableLanguage": ["English", "Hindi"]
            },
            "sameAs": [
              "https://www.facebook.com/profile.php?id=61577346681340",
              "https://www.instagram.com/drukquest"
            ]
          }
        `}</script>
      </Helmet>

      <header className="hero">
        <div className="overlay">
          <h4>DISCOVER THE LAND OF THE THUNDER DRAGON</h4>
          <h1>ADVENTURE IN BHUTAN</h1>
          <h4>
            Embark on a journey through ancient monasteries, misty mountains, and hidden Himalayan trails.
            Bhutan isn't just a destination — it's a soul-stirring adventure where nature meets spirituality.
          </h4>
          <Button text="Discover Now" onClick={() => navigate('/contact')} />
        </div>
      </header>

      <DestinationsSection />
      <PerksSection />
      <FooterSection />
    </>
  );
}