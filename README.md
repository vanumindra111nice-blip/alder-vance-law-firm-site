# Alder & Vance LLP — Law Firm Website Template

A bespoke static HTML5, CSS3, and vanilla JavaScript law firm website built with a centralized global design system (`assets/css/theme.css`), warm alabaster & forest-pine editorial palette, and `Lora` + `Plus Jakarta Sans` typography.

## Pages Included
- `index.html` — Homepage (Header, Split Editorial Hero, About Diptych, Interactive Practice Areas Index, Photographic CTA 1, Representative Matters Ledger, Testimonials Split Carousel, Partner-Led Team Section, Split Consultation CTA 2, Magazine Blog Section, FAQ Accordion, Footer, Copyright)
- `about.html` — Firm history, values, and attorney profiles
- `team.html` — Full attorney profiles and team contact CTA
- `practice-areas.html` — Full 6-practice directory
- `practice-area-single.html` — Detailed practice scope, sticky sidebar, and FAQs
- `blog.html` — Filterable & searchable legal insights grid
- `blog-single.html` — Long-form editorial article with table of contents and related reading
- `testimonials.html` — Client perspectives and fictional testimonials
- `contact.html` — Office details and accessible demonstration contact form
- `404.html`, `privacy-policy.html`, `legal-disclaimer.html` — Utility and compliance pages

## Global Theme Customization (`assets/css/theme.css`)
All colors, typography, spacing, button dimensions, border radii, and watermark controls live in `:root` inside `assets/css/theme.css`:
- **Colors**: `--color-primary`, `--color-secondary`, `--color-accent`, `--color-background`, `--color-background-alt`, `--color-background-dark`, `--color-text`, `--color-text-muted`, `--color-text-light`, `--color-border`, `--color-link`, `--color-link-hover`, `--color-overlay`, `--color-focus`.
- **Fonts**: Update the Google Fonts `@import` URL at the top of `assets/css/theme.css` along with `--font-primary` and `--font-secondary`.
- **Spacing & Buttons**: Adjust `--section-padding`, `--container-width`, `--button-border-radius`, and `--button-padding`.
- **Placeholder Image Watermarks**: Watermark labels are hidden by default. Set `--watermark-display: inline-flex;` in `assets/css/theme.css` to show them.

## Pre-Launch Checklist
1. Replace all fictional firm names, attorney biographies, representative matters, testimonials, and contact info (`000-000-0000`, `info@template.com`, `123 Main Street, Suite 100, Your City, ST 00000`).
2. Replace `https://example.com` canonical links and `sitemap.xml` URLs with your production domain.
3. Remove `<meta name="robots" content="noindex, nofollow">` from each HTML file and update `robots.txt`.
4. Activate and populate the JSON-LD `LegalService` schema block in `index.html` with verified firm details.
5. Configure Brotli/Gzip compression, HTTP/2+, HTTPS, and `Cache-Control` headers on your host.
