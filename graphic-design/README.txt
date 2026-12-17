MR CHAEL I.T DEPARTMENT
GRAPHIC DESIGN, MULTIMEDIA & PRINTING — SECTION PACKAGE
Version 89

PACKAGE CONTENTS
----------------
index.html
    Open this file in a browser to preview the complete standalone section.

graphic-design-section.css
    All visual styling for the section, including the cloud/sky hero,
    the "Different by Design" background treatment, service gallery,
    responsive layouts, typography and interaction states.

graphic-design-section.js
    Service-card selection, automatic carousel movement, previous/next
    controls, touch/swipe support, and reduced-motion handling.

assets/
    different-by-design-background.png
    official-logo.png
    graphics-studio-reference.png

PREVIEW
-------
Extract the ZIP while preserving the assets folder.
Double-click index.html to preview the section locally.
Keep index.html, the CSS, JS and assets folder together.

INTEGRATING INTO THE MAIN MR CHAEL WEBSITE
------------------------------------------
1. Copy the contents of the <body> section in index.html that belong to
   <section class="gd-cloud-section"> ... </section> into the desired
   location in the main website page.

2. Copy graphic-design-section.css and graphic-design-section.js into
   the main website folder (or a dedicated subfolder).

3. Add this stylesheet reference in the main page <head>:
   <link rel="stylesheet" href="graphic-design-section.css">

4. Add this script reference near the end of the main page <body>:
   <script src="graphic-design-section.js" defer></script>

5. Copy the complete assets folder alongside the CSS/HTML, or adjust the
   CSS url("assets/...") paths if you place assets elsewhere.

6. The standalone index.html includes Google Fonts links for DM Sans and
   Manrope. If the main website already loads these fonts, do not add them
   a second time. Otherwise copy the two font link elements from index.html
   into the main page <head>.

IMPORTANT
---------
- This package contains only the Graphic Design, Multimedia & Printing
  section. It does not contain or replace the rest of the main website.
- The section CSS uses the gd- class prefix and is scoped to
  .gd-cloud-section to reduce conflicts with existing website styles.
- The supplied yellow/black artwork is used as the background image.
- The supplied graphics-studio photo and official logo are retained.
- Keep the assets folder at the expected relative path.
- The section's service names and descriptions are preserved in the HTML
  and JavaScript.

VERSION 90 UPDATE
- Added the user's latest yellow-and-black "Different by Design" poster as the creative section's hero background.
- Retained the original graphics studio workstation photograph as the featured image.
- Expanded the introductory copy to explain the creative approach, visual communication, brand identity, digital content and print-ready artwork.
- Added three short content panels: Brand Identity, Digital Content and Print-ready Design.
- Preserved the 20-service selector, automatic movement, service details and separate CSS/JavaScript files.
- Background image file: assets/different-by-design-background.png

VERSION 91 UPDATE
- Disabled automatic service-card rotation and all timed carousel movement.
- Removed automatic card scrolling; the selected service changes only when the visitor clicks a card or navigation arrow.
- Improved page spacing, typography, card dimensions and responsive layout.
- Added the user's new "DAY LEFT" poster as a prominent, fully visible closing showcase image.
- Added a matching dark editorial closing section with a creative-project enquiry link.
- New image asset: assets/creative-day-left-poster.png


VERSION 92 UPDATE
- Restored automatic service-card movement, advancing through the creative services every 3.6 seconds.
- The showcase pauses while visitors hover, focus or interact, then resumes automatically.
- Selecting a card updates the large service title and description and brings that card into view.
- Removed the visible numbered service counter.
- Enlarged the official company logo in the header and added a stronger creative welcome headline.
- Expanded the page width and adjusted side spacing so the content uses the available screen more effectively.
- Increased card artwork and typography sizing, with responsive adjustments for mobile.
- Preserved the supplied images, all 20 service cards, the separate CSS and JavaScript files, and the closing poster showcase.

VERSION 93 UPDATE
-----------------
- Rebuilt the service gallery as a curved, perspective-based 3D carousel inspired by the user's supplied reference image.
- Service cards now sit on a horizontal arc: the focused card is larger and faces forward; adjacent cards angle away and reduce in scale.
- Added smooth automatic progression through the 20 service designs.
- Clicking a card or using the arrows brings that service to the centre and updates its description.
- Removed the visible numeric service counter and hid numeric markers in the creative-principles strip.
- Kept the existing individual service artwork, company logo, hero design, closing poster, descriptions and contact actions.
- Added responsive sizing for desktop, tablet and mobile, plus reduced-motion support.


VERSION 94 UPDATE
-----------------
- Reworked the carousel geometry to match the supplied concave curved-gallery reference.
- Cards are now smallest at the centre and progressively larger toward the left and right edges.
- Side cards rotate inward around a curved 3D viewing path; the centre card remains face-on.
- Increased the depth perspective and tuned card spacing so the gallery reads as a continuous arc rather than a flat row or a single enlarged centre card.
- Tuned desktop, tablet and mobile dimensions separately.
- Preserved all service artwork, names, descriptions, automatic movement, click selection and navigation arrows.


VERSION 95 UPDATE
-----------------
- Preserved the V94 curved gallery design and its original card artwork.
- Refined card spacing, scale and depth so service names are less obscured by neighboring cards.
- Strengthened the lower card gradient and adjusted text spacing/wrapping for better title readability.
- Automatic carousel now advances every 3 seconds in the original 20-service order.
- Hovering or focusing the gallery no longer pauses the automatic sequence; clicking a service selects it and the sequence continues from that selection.
- Previous/next arrows and touch swipe remain available.


VERSION 96 UPDATE
The service gallery positioning has been rebuilt as a true concave panoramic 3D arc. Cards are positioned with sine/cosine coordinates around a horizontal circular path: the centre card faces forward and is closest to the viewer, while cards on both sides rotate and recede into depth. Automatic rotation continues on page load with a smooth interval. This corrects the prior stacked/linear card appearance.


VERSION 97 UPDATE
-----------------
- Added a dedicated service-information section below the curved 3D carousel.
- All 20 creative services now have their own detailed information, category label, introductory summary, explanation of the service, and a list of possible service components.
- Selecting a service card, using the previous/next arrows, or allowing the automatic carousel to advance updates the information section on the same page.
- Added service-specific notes for official registration authority requirements, institutional domain eligibility, account security, print specifications and other relevant limitations.
- The service detail area is responsive and uses a separate visual panel that matches the existing blue/white creative theme.
- No separate page is required for each service; the content changes within this same page.


VERSION 98 UPDATE
-----------------
- Replaced the cloud-white page backdrop with the user's supplied graphic-design poster image, used as a full-section background with a light readability overlay.
- Changed carousel movement from timed card-to-card jumps to continuous, slow, smooth horizontal/concave 3D gliding.
- The gallery now keeps moving automatically while the page is visible. Clicking a service or the navigation arrows smoothly guides that service toward the centre; the carousel then resumes its slow continuous movement.
- Service descriptions continue to update as each service reaches the centre.
- Respects the visitor's reduced-motion accessibility preference.


VERSION 99 UPDATE
-----------------
- Replaced the curved-gallery instructional sentence with concise creative-studio copy.
- Increased the hero and gallery supporting text sizes and adjusted spacing/containers for readability.
- Reworked the hero copy into a readable dark translucent panel so the supplied poster background remains visible behind the section.
- Increased the supplied poster background's visibility by reducing the light overlay opacity.
- Updated responsive layout for tablet and mobile widths.


VERSION 100 UPDATE
------------------
- Replaced the abstract icon-only card artwork with a distinct photographic image for each of the 20 services.
- Added the user's supplied website/domain image to the Organisational Domain Email Solutions card as a local asset.
- Added relevant biometric-registration imagery to the NOV/DEC Biometrics Registration Assistance card.
- Added photo presentation, crop, subtle hover zoom and responsive-safe styling.
- Increased the light overlay on the graphic-design background so the written content remains readable while the background artwork remains visible.

IMAGE SOURCE NOTE
-----------------
The domain image is supplied by the user and stored locally in assets/domain-website-image.webp.
Other service photographs are referenced from their source image URLs and therefore require an internet connection when the page is viewed. Check each source's reuse/licensing terms before publishing the page commercially. The NOV/DEC image is a contextual biometric-registration photograph, not an official current WAEC notice or endorsement.


VERSION 101 UPDATE
------------------
- Restyled the top brand header with a deep navy-to-teal gradient, subtle MC watermark, gold/cyan accent line, and improved contrast for the official logo and brand text.
- Added the user-supplied commercial printing-machine photograph to the General Printing Press Services card.
- The supplied photograph is included locally at assets/general-printing-service.webp; it does not depend on an external image URL.


VERSION 102 UPDATE
------------------
- Replaced assets/general-printing-service.webp with the exact printing-machine photograph supplied by the user.
- The General Printing Press Services card continues to use the supplied photo as a full-bleed image in its visual panel.
- Kept cover cropping and adjusted the vertical focal point so the printer mechanism and colourful printed sheets remain visible.
- Preserved the existing service carousel, descriptions, layout, official logo and all other assets.


VERSION 103 UPDATE
------------------
- Integrated all five photographs supplied in the user's five-page PDF.
- Page 1 photograph: Book Printing and Binding (service card index 9).
- Page 2 photograph: Document Scanning (service card index 15).
- Page 3 photograph: DTF Printing (service card index 8).
- Page 4 photograph: T-shirt Printing (service card index 7).
- Page 5 photograph: Logo and Corporate Identity Design (service card index 12).
- Each PDF page was extracted as a high-resolution local WebP asset.
- Added responsive image styling so each photograph fills the upper visual area of its matching card without stretching.
- Preserved the existing curved 3D carousel, automatic movement, service details, General Printing photograph, branding, and other assets.
- New image assets:
  assets/book-printing-binding.webp
  assets/document-scanning.webp
  assets/dtf-printing.webp
  assets/t-shirt-printing.webp
  assets/logo-corporate-identity.webp


VERSION 104 UPDATE — REMAINING SERVICE PHOTOGRAPHS
=================================================

This package is based on Version 103. The supplied 12-page PDF was inspected
and suitable photographs were added to the following service cards:

- NOV/DEC Biometrics Registration Assistance (PDF page 2)
- Video Production and Editing (PDF page 3)
- Audio Production and Editing (PDF page 4)
- Professional Graphic Design (PDF page 6)
- Embroidery Printing (PDF page 7)
- Large-Format Printing (PDF page 8)
- Banner and Poster Design (PDF page 9)
- Invitation Card Design (PDF page 10)
- Digital Painting and Illustration (PDF page 11)
- Professional Email Monitoring and Support (PDF page 12)

The photographs on PDF pages 1 and 5 were not assigned because their content
does not clearly correspond to one of the remaining named services. No
photographs were invented or reused.

No matching photograph was supplied for:
- Music Production and Streaming Distribution Assistance
- Email Account Setup and Management
- Institutional Email Setup and Configuration

Those cards retain their existing artwork until suitable photographs are
provided. The pre-existing Version 103 photographs and General Printing
Press Services image remain unchanged.

All added photographs are stored locally in the assets folder and referenced
using relative paths. Open index.html in a modern browser to preview the
section. Internet access is not required for these supplied images.


VERSION 105 UPDATE
------------------
Added locally stored photographs extracted from the supplied four-page PDF:
- Music Production and Streaming Distribution Assistance: music-production-studio.webp
- Supporting live-streaming visual for the Music Production service detail: music-live-streaming.webp
- Email Account Setup and Management: email-account-setup.webp
- Professional Email Monitoring and Support: professional-email-monitoring.webp

The PDF's page 3 email-alert image is used for Professional Email Monitoring and Support.
The PDF did not contain a photograph clearly matching Institutional Email Setup and Configuration, so its existing artwork was preserved rather than assigning an unrelated live-streaming or music-studio photograph.
All new images use local relative paths.
