# Research website page drafts and widgets

This is a **content and widget overlay** for a Minimal Mistakes Jekyll site, not a complete standalone theme installation. Copy the folders into a working Minimal Mistakes starter repository. Configure `_config.yml` to include `_pages` (see below) and build/deploy with GitHub Pages.

## Jekyll configuration

Add or merge these settings into your existing `_config.yml`:

```yaml
include: ["_pages"]
# Optional; leave unset until configured:
# formspree_id: your_form_id
# goatcounter_code: your_site_name
```

For GoatCounter, add this to `_includes/head/custom.html` or the appropriate theme head/footer custom include (create the folder/file if needed):

```liquid
{% include analytics-extra.html %}
```

## Setup checklist

1. Replace professional email and profile link placeholders in `_pages/contact.md`.
2. Add your own homepage hero image at `assets/images/home-hero.jpg`, or remove `overlay_image` from the home front matter.
3. Add photographs under `assets/images/photography/` and edit `_data/photos.json` (sample record below). Images are **not included**.
4. Verify/edit `_data/research_locations.json`: regional coordinates are illustrative, **not exact sampling sites**.
5. Replace sample publication data with verified citations. To enable automated updates, set GitHub repository **Actions variable** `OPENALEX_AUTHOR_ID` to your verified OpenAlex author ID (e.g. `A1234567890`). Run the workflow manually once; it subsequently runs weekly. This overwrites `_data/publications.json` with OpenAlex metadata. Review author disambiguation and metadata before relying on it.
6. Blog posts are pulled from `https://theg-cat.com/feed/` by the same scheduled workflow. Until first success, the page links directly to the blog.
7. To activate the contact form, register a free Formspree form and set `formspree_id` in `_config.yml`. Otherwise the page provides email instructions. Free tier has limits.
8. To activate private analytics, register GoatCounter and set `goatcounter_code`; add the include as shown above. Check your privacy notice and relevant obligations.
9. The map uses Leaflet and OpenStreetMap public tiles, which require internet access and compliance with tile usage policy. The publication badges load third-party Altmetric scripts. Review third-party privacy and performance implications.
10. For GitHub Actions writeback, grant **Read and write permissions** to `GITHUB_TOKEN` in repository Actions settings. Otherwise manually commit the generated JSON.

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
