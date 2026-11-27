import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.scss';
import {
  GOOGLE_ADS_PREFERENCES_EVENT,
  googleAdsIsConfigured,
} from '../utils/googleAds';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
      <div className="footer-grid">
        <div>
          <h4>Physics</h4>
          <ul>
            <li><Link to="/summaries/physics">Topic Summary</Link></li>
            <li><Link to="/practice/physics">Practice Questions</Link></li>
            <li><Link to="/practice-sac/physics">Practice SAC</Link></li>
          </ul>
        </div>
        <div>
          <h4>Chemistry</h4>
          <ul>
            <li><Link to="/summaries/chemistry">Topic Summary</Link></li>
            <li><Link to="/practice/chemistry">Practice Questions</Link></li>
            <li><Link to="/practice-sac/chemistry">Practice SAC</Link></li>
          </ul>
        </div>
        <div>
          <h4>Biology</h4>
          <ul>
            <li><Link to="/summaries/biology/">Topic Summary</Link></li>
            <li><Link to="/practice/biology/">Practice Questions</Link></li>
            <li><Link to="/practice-sac/biology/">Practice SAC</Link></li>
          </ul>
        </div>
        <div>
          <h4>Study Resources</h4>
          <ul>
            <li><Link to="/free-vce-resources">Free VCE Resources</Link></li>
            <li><Link to="/how-to-use-chuba">How to Use Chuba</Link></li>
          </ul>
        </div>
        <div>
          <h4>Chuba Pro</h4>
          <ul>
            <li><Link to="/go-pro#plans">View Plans</Link></li>
            <li><Link to="/tutoring">Tutoring</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <p>support@chuba.io</p>
        </div>
        <div>
          <h4>Legal</h4>
          <ul>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms-of-service">Terms of Service</Link></li>
            {googleAdsIsConfigured && (
              <li>
                <button
                  className="footer-preferences"
                  type="button"
                  onClick={() => window.dispatchEvent(new Event(GOOGLE_ADS_PREFERENCES_EVENT))}
                >
                  Measurement preferences
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
      </div>
      <p className="footer-bottom">© {new Date().getFullYear()} chuba.io. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
