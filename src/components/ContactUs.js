import React, { useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import './css/ContactUs.css';
import 'react-phone-input-2/lib/style.css';
import contact from './images/contact.svg';
import { Helmet } from 'react-helmet';

export default function ContactUs() {
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');

  const openGoogleMaps = (address) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    window.open(url, '_blank');
  };

  const shareOffice = (officeName, address) => {
    const shareData = {
      title: `${officeName} Location`,
      text: `Check out the ${officeName} located at ${address}`,
      url: window.location.href,
    };
    if (navigator.share) {
      navigator.share(shareData).catch((err) => console.log('Share error:', err));
    } else {
      const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareData.text + ' ' + shareData.url)}`;
      window.open(twitterUrl, '_blank');
    }
  };

  const sendToWhatsApp = () => {
    if (!fullName || !phone) {
      alert('Please enter both your full name and phone number.');
      return;
    }
    const message = `Hi, I'm ${fullName}. Please call me back at ${phone}.`;
    const whatsappUrl = `https://wa.me/917099097003?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="contact-us-section">
      <Helmet>
        <title>Contact DrukQuest | Book a Bhutan Tour Today</title>
        <meta name="description" content="Get in touch with DrukQuest to book a Bhutan tour. Call us, request a callback, or visit our offices in Thimphu, Bhutan or Tinsukia, Assam. Email: support@drukquest.com" />
        <meta name="keywords" content="contact DrukQuest, book Bhutan tour, Bhutan travel inquiry, DrukQuest Thimphu, DrukQuest phone number" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.drukquest.com/contact" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.drukquest.com/contact" />
        <meta property="og:title" content="Contact DrukQuest | Book a Bhutan Tour" />
        <meta property="og:description" content="Call, email, or request a callback from DrukQuest — your government-verified Bhutan travel agency. Offices in Thimphu and Assam." />
        <meta property="og:image" content="https://www.drukquest.com/og-image.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact DrukQuest | Book a Bhutan Tour" />
        <meta name="twitter:description" content="Get in touch with DrukQuest. Call, email, or request a callback to plan your Bhutan adventure." />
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
            "email": "support@drukquest.com",
            "telephone": "+97577765137",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Changjalu",
              "addressLocality": "Thimphu",
              "postalCode": "11001",
              "addressCountry": "BT"
            },
            "sameAs": [
              "https://www.facebook.com/profile.php?id=61577346681340",
              "https://www.instagram.com/drukquest"
            ],
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+97577765137",
              "email": "support@drukquest.com",
              "contactType": "Customer Service",
              "availableLanguage": ["English", "Hindi"],
              "areaServed": ["IN", "US", "GB", "CA", "AU", "FR", "DE", "IT", "ES", "SG", "NZ", "AE", "ZA", "JP", "TH", "MY", "NL", "CH"]
            }
          }
        `}</script>
      </Helmet>

      <div className="contact-content">
        <div className="contact-info">
          <h2>Contact Us Today!</h2>
          <div className="contact-groups">
            <div className="contact-group">
              <p>For Indian Guests</p>
              <p>📞 +975 77765137</p>
              <p>📧 support@drukquest.com</p>
            </div>
            <div className="contact-group">
              <p>For Foreign Nationals / NRIs</p>
              <p>📞 +975 77765137</p>
              <p>📧 support@drukquest.com</p>
            </div>
          </div>

          <div className="callback-form">
            <h4>Want us to call you?</h4>
            <div className="form-row">
              <input
                type="text"
                placeholder="Full Name*"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                aria-label="Full Name"
              />
              <PhoneInput
                country="in"
                value={phone}
                onChange={setPhone}
                placeholder="Enter phone number"
                inputProps={{ 'aria-label': 'Phone number' }}
              />
              <button className="callback-btn" onClick={sendToWhatsApp}>
                📞 Request Call Back
              </button>
            </div>
          </div>
        </div>

        <div className="contact-image">
          <img src={contact} alt="DrukQuest customer support team" />
        </div>
      </div>

      <div className="office-locations">
        <h3>Our Offices</h3>

        <div className="office-card">
          <div className="office-header">
            <span className="tag sales">Travel OFFICE</span>
          </div>
          <h4>Bhutan <span className="status">| OPEN</span></h4>
          <p>Changjalu<br />Thimphu, Bhutan-11001</p>
          <div className="office-actions">
            <button className="details-btn">Office Details</button>
            <a href="tel:+97577765137" className="call-btn">📞 +975 77765137</a>
          </div>
          <div className="office-footer">
            <span className="clickable" onClick={() => openGoogleMaps('Changjalu, Thimphu, Bhutan-11001')}>
              📍 Get Directions
            </span>
            <span className="clickable" onClick={() => shareOffice('Travel OFFICE Bhutan', 'Changjalu, Thimphu, Bhutan-11001')}>
              🔗 Share
            </span>
          </div>
        </div>

        <div className="office-card">
          <div className="office-header">
            <span className="tag sales">DEVELOPER OFFICE</span>
          </div>
          <h4>INDIA <span className="status">| OPEN</span></h4>
          <p>Ram Krishna Nagar, Naw Pukuri<br />Tinsukia, Assam-786125</p>
          <div className="office-actions">
            <button className="details-btn">Office Details</button>
            <a href="tel:+917099097003" className="call-btn">📞 +91 7099097003</a>
          </div>
          <div className="office-footer">
            <span className="clickable" onClick={() => openGoogleMaps('Ram Krishna Nagar, Naw Pukuri, Tinsukia, Assam 786125')}>
              📍 Get Directions
            </span>
            <span className="clickable" onClick={() => shareOffice('Developer OFFICE India', 'Ram Krishna Nagar, Naw Pukuri, Tinsukia, Assam-786125')}>
              🔗 Share
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}