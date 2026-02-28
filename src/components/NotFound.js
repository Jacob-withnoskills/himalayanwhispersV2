import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 – Page Not Found | DrukQuest</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#0a0a0a', color: '#c0e7ff', textAlign: 'center', padding: '2rem'
      }}>
        <h1 style={{ fontSize: '5rem', margin: 0 }}>404</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
          This page doesn't exist. Let's get you back to Bhutan.
        </p>
        <Link to="/" style={{
          background: '#178bff', color: '#fff', padding: '0.75rem 2rem',
          borderRadius: '50px', textDecoration: 'none', fontWeight: 'bold'
        }}>
          Back to Home
        </Link>
      </div>
    </>
  );
}