Mindnest website

Open index.html directly or serve this folder with a static web server.
No build step or backend is needed.

Pages:
- index.html — Home
- about.html — About Us
- features.html — complete feature guide with supplied product screenshots
- how-it-works.html — product workflows and permission explanations
- privacy.html — implementation-specific privacy policy
- terms.html — development-build terms and limitations
- contact.html — support guidance and email composition form
- legal.html — legal index

Brand assets:
assets/brand.svg and favicon.svg use the shared SM monogram.
Chrome extension source uses src/shared/components/BrandMark.tsx.
public/brand.svg and public/icons/*.png provide the extension assets.

Interactions:
Responsive navigation, native FAQ accordions, reduced-motion-aware scroll reveals,
hover transitions, full-size screenshot links, and an email composition form using mailto.
The Contact form opens the configured email app with a draft for mksoltech@gmail.com. The user reviews and sends it there.

Before public release:
Provide the publisher/support email and social profiles if needed.
The Terms page identifies the remaining publisher and jurisdiction details as
not supplied; no invented contact details or third-party social links are included.
Review screenshots for information you do not want to publish.

The website remains separate from the unpacked extension's dist folder.

