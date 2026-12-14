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
The Contact form opens the configured email app with a draft for masadaqofficial@gmail.com. The user reviews and sends it there.

Before public release:
Provide the publisher/support email and social profiles if needed.
The Terms page identifies the remaining publisher and jurisdiction details as
not supplied; no invented contact details or third-party social links are included.
Review screenshots for information you do not want to publish.

The website remains separate from the unpacked extension's dist folder.


Product showcase:
assets/showcase/ contains five 1280x800 designed product previews and the
1400x560 marquee. Pages load optimized WebP copies; full-size PNGs remain
available through the gallery image links. These are promotional compositions,
not raw captures. The home page explains that preview data is illustrative.

Updated setup guidance covers per-site or all-site page-tool approval, the
draggable bookmark button, and Chrome-protected page restrictions.
