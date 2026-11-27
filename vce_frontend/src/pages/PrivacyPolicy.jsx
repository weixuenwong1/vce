import React from 'react';
import '../styles/Legal.scss';

const PrivacyPolicy = () => (
    <div className="privacy-policy" style={{ padding: '2rem' }}>
    <div className="privacy-policy-container">
      <h1>Privacy Policy</h1>

      <p>
        Chuba.io ("Chuba", "we", or "us") is committed to protecting your privacy. This Privacy Policy outlines how we collect, use, and safeguard the information you provide when using our educational platform, including summaries, ideas, and practice questions. By accessing or using Chuba.io, you agree to the terms of this policy.
      </p>

      <h2>1. Applicable Law</h2>
      <p>
        Chuba.io operates under Australian data protection laws. By using our platform, you consent to the processing and storage of your information in Australia in accordance with these laws.
      </p>

      <h2>2. Information We Collect</h2>

      <h3>Information You Provide:</h3>
      <ul>
        <li>Email address</li>
        <li>School name</li>
        <li>Password (securely encrypted)</li>
      </ul>

      <h3>Automatically Collected Information:</h3>
      <ul>
        <li>Cookies for login and session management</li>
        <li>IP address and browser/device information (for analytics and security)</li>
        <li>Advertising attribution and purchase data when optional measurement is allowed</li>
      </ul>

      <h2>3. User-Submitted Content</h2>
      <p>
        When you submit a question or solution to Chuba.io, it may include text and images. This content is stored and reviewed by our team before being made publicly available. Submissions must comply with our Terms of Service and will not be published without manual validation.
      </p>

      <h2>4. Purpose of Data Collection</h2>
      <ul>
        <li>To provide access to our educational platform</li>
        <li>To manage user accounts and authenticate logins</li>
        <li>To analyse school usage patterns and platform engagement</li>
      </ul>

      <h2>5. Cookies</h2>
      <p>
        Chuba.io does not use cookies for authentication. However, your browser may store small essential cookies required for basic site functionality, such as remembering display preferences or enabling secure connections. You can manage cookies through your browser settings.     
      </p>

      <p>
        Google Ads measurement stays off unless you allow it. If you allow it, Google may use
        cookies or similar technologies to attribute a Chuba purchase to an advertisement.
        You can change your choice using Measurement preferences in the footer.
      </p>

      <h2>6. Data Storage and Security</h2>
      <p>
        All user data is stored securely using industry-standard encryption and security measures. We take appropriate precautions to protect data from unauthorized access or loss.
      </p>

      <h2>7. Third-Party Sharing</h2>
      <p>
        Chuba uses Stripe to process payments and subscriptions. If optional advertising
        measurement is allowed, Google receives conversion and device information to measure
        advertising results.
      </p>

      <h2>8. Your Rights</h2>
      <ul>
        <li>Request access to your personal information</li>
        <li>Update or correct your account details</li>
        <li>Request account and data deletion</li>
      </ul>

      <h2>9. Children’s Privacy</h2>
      <p>
        Chuba.io does not knowingly collect personal information from children under 13. If such data is discovered, it will be promptly deleted.
      </p>

      <h2>10. Policy Updates</h2>
      <p>
        We may update this Privacy Policy occasionally. Significant changes will be clearly communicated on the website.
      </p>

      <h2>11. Contact Us</h2>
      <p>
        If you have questions or concerns about this policy, please contact us at <strong>support@chuba.io</strong>.
      </p>
    </div>
  </div>
)

export default PrivacyPolicy;
