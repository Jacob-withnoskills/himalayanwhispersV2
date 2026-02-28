import React from 'react';
import { Helmet } from 'react-helmet';
import './css/FAQ.css';
import FooterSection from './FooterSection';

export default function FAQ() {
  return (
    <>
      <Helmet>
        <title>Bhutan Travel FAQ: Permits, SDF & Tour Costs | DrukQuest</title>
        <meta name="description" content="Everything you need to know before visiting Bhutan — entry permits, SDF fees, visa rules, transport options, and package costs for Indian and international travelers." />
        <meta name="keywords" content="Bhutan entry permit, Bhutan SDF fee, Bhutan visa, Bhutan travel FAQ, Indian travel to Bhutan, Bhutan tour cost, Bhutan transport" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.drukquest.com/faq" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.drukquest.com/faq" />
        <meta property="og:title" content="Bhutan Travel FAQ: Permits, SDF & Tour Costs | DrukQuest" />
        <meta property="og:description" content="Complete guide to Bhutan travel — permits, SDF fees, visa requirements, transport rules, and package costs for Indian and international visitors." />
        <meta property="og:image" content="https://www.drukquest.com/og-image.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bhutan Travel FAQ | DrukQuest" />
        <meta name="twitter:description" content="Permits, SDF fees, visa info, and tour costs for Bhutan. Everything you need before you travel." />
        <meta name="twitter:image" content="https://www.drukquest.com/og-image.jpg" />

        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Do Indian citizens need a visa to visit Bhutan?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. Indian citizens do not need a visa for Bhutan. However, an entry permit is required, which is issued at Phuentsholing border or Paro Airport. You need a valid Passport or Voter ID, photo, hotel bookings, and a travel itinerary."
                }
              },
              {
                "@type": "Question",
                "name": "What is the SDF fee for visiting Bhutan?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The Sustainable Development Fee (SDF) for Indian citizens is ₹1,200 per night. For foreign nationals, the SDF is USD 200 per night. Children aged 5–12 get a 50% discount; children below 5 are free."
                }
              },
              {
                "@type": "Question",
                "name": "Do foreign nationals need a visa for Bhutan?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes. Foreign nationals must obtain a visa through a licensed Bhutanese tour operator. Processing takes 5–7 working days and costs USD 40 per person. A valid passport, photo, advance payment, and itinerary are required."
                }
              },
              {
                "@type": "Question",
                "name": "Can Indians self-drive in Bhutan?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, Indian tourists can self-drive in Bhutan with a valid driving license, vehicle registration, insurance, pollution certificate, and entry permit. Bhutan-registered cabs are also available at around ₹4,500 per day. Foreign tourists cannot self-drive and must use transport arranged by their tour operator."
                }
              },
              {
                "@type": "Question",
                "name": "What is the best time to visit Bhutan?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The best times to visit Bhutan are March to May (spring, with blooming rhododendrons) and September to November (autumn, with clear skies and excellent trekking conditions)."
                }
              },
              {
                "@type": "Question",
                "name": "How much does a Bhutan tour package cost?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Package tour costs for international travelers: Solo – USD 245/night, 2 people – USD 190/person/night, 3+ people – USD 180/person/night. For Indian travelers, DrukQuest packages start at ₹50,000 for 4 days and 3 nights. The SDF is not included in these costs."
                }
              }
            ]
          }
        `}</script>
      </Helmet>

      <div className="faq-container">
        <h1>Frequently Asked Questions</h1>
        <p className="subheading">Everything you need to know before visiting Bhutan</p>

        <div className="faq-category">
          <h2>📌 Entry &amp; Permit Requirements</h2>
          <div className="faq-block">
            <h3>A. Indian Citizens</h3>
            <ul>
              <li><strong>Visa:</strong> Not required</li>
              <li><strong>Entry Permit:</strong> Required (issued at Phuentsholing or Paro Airport)</li>
              <li><strong>Documents Needed:</strong> Passport/Voter ID, photo, hotel bookings, itinerary</li>
              <li><strong>Permit Coverage:</strong> Paro &amp; Thimphu; other districts need a special permit from Thimphu</li>
              <li><strong>SDF:</strong> ₹1,200/night (ages 5–12: 50% discount, below 5: free)</li>
            </ul>
          </div>
          <div className="faq-block">
            <h3>B. Foreign Nationals</h3>
            <ul>
              <li><strong>Visa:</strong> Mandatory (via licensed Bhutanese operator)</li>
              <li><strong>Documents:</strong> Valid passport, photo, itinerary, advance payment</li>
              <li><strong>Processing Time:</strong> 5–7 working days</li>
              <li><strong>Visa Fee:</strong> USD 40 per person</li>
              <li><strong>SDF:</strong> USD 200/night (ages 5–12: 50% discount, below 5: free)</li>
            </ul>
          </div>
        </div>

        <div className="faq-category">
          <h2>🚗 Car Booking &amp; Transport</h2>
          <div className="faq-block">
            <h3>A. Indian Tourists</h3>
            <ul>
              <li><strong>Options:</strong> Bhutan-registered cab or self-drive (with permit)</li>
              <li><strong>Documents:</strong> Driving license, registration, insurance, pollution certificate, entry permit</li>
              <li><strong>Popular Routes:</strong> Paro–Thimphu, Thimphu–Punakha</li>
              <li><strong>Rates:</strong> ₹4,500/day</li>
            </ul>
          </div>
          <div className="faq-block">
            <h3>B. Foreign Tourists</h3>
            <ul>
              <li><strong>Self-drive:</strong> Not allowed</li>
              <li><strong>Transport:</strong> Arranged via tour operator with licensed driver</li>
            </ul>
          </div>
        </div>

        <div className="faq-category">
          <h2>✅ Useful Tips</h2>
          <ul>
            <li>Register permits online in advance via the Bhutan Immigration portal</li>
            <li>Book hotels and pay SDF online before arrival</li>
            <li>Carry photocopies of your ID proof and passport photos</li>
            <li>Best time to visit: <strong>March–May</strong> and <strong>September–November</strong></li>
            <li>Respect Bhutan's high-value, low-impact tourism policy</li>
          </ul>
        </div>

        <div className="faq-category">
          <h2>🧳 Packages &amp; Fees</h2>

          <div className="faq-block">
            <h3>Sustainable Development Fee (SDF) Discounts</h3>
            <ul>
              <li>Children under 5 years: Free</li>
              <li>Children aged 6–11 (with guardian): 50% discount</li>
            </ul>
            <p><strong>Bhutan Visa Fee:</strong> USD 40 per person per trip. Extension also costs USD 40.</p>
            <p><em>Note: The SDF is not included in the package tour/trek costs below.</em></p>
          </div>

          <div className="faq-block">
            <h3>Package Tour Cost (International Travelers)</h3>
            <ul>
              <li>Solo traveler: USD 245 per night</li>
              <li>2 people: USD 190 per person per night</li>
              <li>3 or more: USD 180 per person per night</li>
            </ul>
            <p><strong>Includes:</strong></p>
            <ul>
              <li>3-star government-approved "clean &amp; safe" hotel accommodation</li>
              <li>All 3 meals per day plus tea/coffee</li>
              <li>Licensed guide services</li>
              <li>Bottled water throughout the trip</li>
              <li>Transport within Bhutan including airport transfers</li>
            </ul>
          </div>

          <div className="faq-block">
            <h3>Package Trek Cost (International Travelers)</h3>
            <ul>
              <li>Solo trekker: USD 350 per night on trek</li>
              <li>2 people: USD 260 per person per night</li>
              <li>3 or more: USD 225 per person per night</li>
            </ul>
            <p><strong>Includes:</strong></p>
            <ul>
              <li>Trekking guide, cook, and support staff</li>
              <li>Yaks/ponies to carry supplies</li>
              <li>Sleeping tents, mess tent, kitchen tent, toilet tents</li>
              <li>Sleeping mats and 3 meals per day</li>
            </ul>
            <p><em>Note: Bring your own sleeping bag.</em></p>
          </div>

          <div className="faq-block">
            <h3>What's Not Included</h3>
            <ul>
              <li>Entry fees for museums, monuments, and festivals</li>
              <li>Travel insurance</li>
              <li>Bhutan visa fee (USD 40)</li>
              <li>Drukair/Bhutan Airlines fares</li>
              <li>Personal expenses (tips, laundry, camera fees, porterage, etc.)</li>
              <li>Costs from political unrest, strikes, or unforeseen events</li>
            </ul>
          </div>
        </div>
      </div>
      <FooterSection />
    </>
  );
}