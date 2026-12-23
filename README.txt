PAAP KHARIDNE — Website Template

Files:
- index.html: Main website content
- style.css: Responsive premium black/gold design
- script.js: Amount selection and demo-only interaction

IMPORTANT BEFORE GOING LIVE
1. This template does NOT collect money or process real payments.
2. Connect a legitimate payment gateway (for example, Razorpay or another provider) through a secure backend.
3. Verify successful payments server-side using signed webhooks/API verification. Never trust a browser-only success message.
4. Add your legal entity/operator details, contact information, purpose of collection, fee disclosure, refund policy, privacy policy, and applicable registrations/compliance before accepting contributions.
5. Replace all sample story cards with real, verified updates. Obtain informed consent before publishing beneficiary photos/videos and protect private information.
6. Replace the blank ledger figures with verified collection, spending, receipts, and balance records. Do not publish invented totals.
7. The phrase “paap kharidne” is symbolic branding. Contributions do not buy forgiveness or guarantee any spiritual outcome.

To preview:
Open index.html in a modern browser.

RAZORPAY SETUP (Netlify)
1. Upload this folder's contents to a GitHub repo (keep the folders).
2. Netlify > Add new project > Import from GitHub > Deploy.
3. Project configuration > Environment variables: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET (test keys first).
4. Trigger a new deploy, then make a test payment.
Never put the Key Secret in any file or on GitHub.
