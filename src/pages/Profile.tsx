import React from 'react';
import './Profile.css';
import { useCacheBuster } from '../useCacheBuster';

const Profile: React.FC = () => {
  const cacheKey = useCacheBuster();

  const coverPhotoUrl = `https://core-normal.traeapi.us/api/ide/v1/text_to_image?prompt=ethereal%20and%20abstract%20visualization%20of%20personal%20data%20transforming%20into%20glowing%20pink%20energy%20streams%2C%20dark%20background%2C%20sense%20of%20surrender%20and%20digital%20rebirth&image_size=landscape_16_9&t=${cacheKey}`;
  const profilePictureUrl = `https://core-normal.traeapi.us/api/ide/v1/text_to_image?prompt=a%20single%2C%20glowing%20pink%20lotus%20flower%20made%20of%20liquid%20metal%2C%20centered%20on%20a%20dark%2C%20reflective%20surface%2C%20symbolizing%20singular%20transformation%20and%20beauty&image_size=square&t=${cacheKey}`;

  return (
    <div className="profile-page">
      <div className="cover-photo-container">
        <img src={coverPhotoUrl} alt="Transformation Banner" className="cover-photo" />
      </div>
      <div className="profile-header">
        <img src={profilePictureUrl} alt="Feminine Symbol" className="profile-picture" />
        <h2 className="display-name">@SubmissiveSoulX <span className="verified-badge">✓</span></h2>
        <p className="username">Seeker of Transformation</p>
        <p className="bio">Embracing the journey of feminization and self-discovery. Guided by the elegant hand of Mistress Athena. Exploring new depths of submission and growth within Pink Protocol X.</p>
        <a href="#" className="link-in-bio">pinkprotocolx.com/my-journey</a>
        <div className="contact-location">
          <p>Realm: Inner Sanctum</p>
          <p>Contact: soulx@pinkprotocolx.com</p>
        </div>
      </div>

      <div className="profile-content">
        <h3>My Feminization Journey</h3>
        <div className="content-grid">
          <div className="content-item">Discovery Phase</div>
          <div className="content-item">Guided Sessions</div>
          <div className="content-item">Personal Growth Log</div>
        </div>
      </div>

      <div className="privacy-settings">
        <h3>Discretion & Boundaries</h3>
        <p>Manage who witnesses your intimate transformation. Set your boundaries and ensure your journey remains sacred.</p>
        <button onClick={() => console.log('Adjust Settings button clicked!')}>Refine Sanctuary Settings</button>
      </div>
    </div>
  );
};

export default Profile;
