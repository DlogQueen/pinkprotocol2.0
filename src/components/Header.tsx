import React from 'react';
import Navbar from './Navbar';
import { useCacheBuster } from '../useCacheBuster';
import './Header.css';

const Header: React.FC = () => {
  const cacheKey = useCacheBuster();
  const logoUrl = `https://core-normal.traeapi.us/api/ide/v1/text_to_image?prompt=An%20ultra-modern%2C%20sharp%2C%20geometric%20logo%20combining%20the%20letters%20P%20and%20X%20into%20a%20single%2C%20powerful%20monogram.%20The%20lines%20should%20be%20clean%20and%20glowing%20with%20a%20vibrant%2C%20aggressive%20pink%20on%20a%20pitch-black%20background%2C%20minimalist%2C%20luxury%20tech%20brand%2C%20iconic&image_size=square&t=${cacheKey}`;

  return (
    <header>
      <h1>Pink Protocol X</h1>
      <img src={logoUrl} alt="Pink Protocol X Logo" className="app-logo" />
      <Navbar />
    </header>
  );
};

export default Header;
