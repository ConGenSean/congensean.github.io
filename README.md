# Research website page drafts and widgets

This is a **content and widget overlay** for a Minimal Mistakes Jekyll site, not a complete standalone theme installation. Copy the folders into a working Minimal Mistakes starter repository. Configure `_config.yml` to include `_pages` (see below) and build/deploy with GitHub Pages.

## Setup checklist

3. Add photographs under `assets/images/photography/` and edit `_data/photos.json` (sample record below). Images are **not included**.
7. To activate the contact form, register a free Formspree form and set `formspree_id` in `_config.yml`. Otherwise the page provides email instructions. Free tier has limits.
8. To activate private analytics, register GoatCounter and set `goatcounter_code`; add the include as shown above. Check your privacy notice and relevant obligations.

## Photography JSON example

```json
[
  {
    "src": "/assets/images/photography/my-skink.jpg",
    "species": "Cryptoblepharus buchananii",
    "group": "Reptiles and amphibians",
    "location": "Western Australia",
    "year": "2026",
    "alt": "Skink on a tree trunk"
  }
]
```

## Important notes
- The **Blog** navigation item links directly to the existing site. There is no local blog page.
- Widgets requiring external data or credentials have sensible fallback states; they are not fully populated until configured.
- Photography is curated through a local JSON file rather than scraping/reusing images from the existing WordPress site.
- Leaflet, Altmetric, Formspree and GoatCounter are external services; check their terms and current pricing before publication.
- Research map markers are approximate geographic regions, not exact study or collection coordinates.
