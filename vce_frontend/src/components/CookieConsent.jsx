import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GOOGLE_ADS_PREFERENCES_EVENT,
  getGoogleAdsConsent,
  googleAdsIsConfigured,
  initialiseGoogleAds,
  setGoogleAdsConsent,
} from '../utils/googleAds';
import '../styles/CookieConsent.scss';

const CookieConsent = () => {
  const [isOpen, setIsOpen] = useState(
    googleAdsIsConfigured && getGoogleAdsConsent() === null,
  );

  useEffect(() => {
    if (!googleAdsIsConfigured) return undefined;
    initialiseGoogleAds();
    const openPreferences = () => setIsOpen(true);
    window.addEventListener(GOOGLE_ADS_PREFERENCES_EVENT, openPreferences);
    return () => window.removeEventListener(
      GOOGLE_ADS_PREFERENCES_EVENT,
      openPreferences,
    );
  }, []);

  if (!googleAdsIsConfigured || !isOpen) return null;

  const choose = (consent) => {
    setGoogleAdsConsent(consent);
    if (consent === 'granted') initialiseGoogleAds();
    setIsOpen(false);
  };

  return (
    <aside className="cookie-consent" aria-label="Optional measurement preferences">
      <div>
        <strong>Optional measurement</strong>
        <p>
          Chuba uses Google Ads measurement to understand whether advertising leads to a
          purchase. It stays off unless you allow it. <Link to="/privacy-policy">Privacy policy</Link>
        </p>
      </div>
      <div className="cookie-consent__actions">
        <button type="button" onClick={() => choose('denied')}>Decline</button>
        <button type="button" className="is-primary" onClick={() => choose('granted')}>
          Allow measurement
        </button>
      </div>
    </aside>
  );
};

export default CookieConsent;
