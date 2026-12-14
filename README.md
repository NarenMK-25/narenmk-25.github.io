# Naren M K · narenmk.tech

A single-page portfolio built with React, Vite, strict TypeScript, Tailwind CSS, Framer Motion and Lucide. All fonts and illustrations are local. No API key or server is required.

## Local setup

Use Node.js 24 and npm. From the extracted source directory run

```sh
npm ci
npm run dev
```

Open the local address Vite prints. For local checks and a production preview run

```sh
npm run check
npm run lint
npm run build
npm run preview
```

Only the contents of `dist/` belong on a static host. The static archive already contains those files. Serve it over HTTP or HTTPS at the domain root. Opening index.html from disk or serving from a repository subpath will break root-relative asset paths.

## Updating content

- Edit `src/data/profile.ts` for contact information, biography, role rotation, education, skills, internships, impact, leadership and awards. Set showGrades to true to display the supplied CGPA. The public PDF retains its academic details.
- Place a real portrait under `public/assets/` and set profile.photo to its root-relative path. Add event photographs to `public/assets/events/` and populate events with src and descriptive alt text. Use optimized WebP or AVIF. Empty entries for optional URLs can be omitted.
- The public `public/assets/resume.pdf` is a copy of the uploaded résumé with the phone number removed. Check future versions for private details and hidden links before replacing it. Never commit the private upload.
- Edit `src/data/projects.ts` for the projects, case studies and filters. Only set github, article and demo for verified destinations. The AWS review links to the article in the résumé. The CreativeTruth stack follows the linked repository README. SVG diagrams are in `src/sections/Showcase.tsx`.
- Edit `src/data/credentials.ts` for credentials. To add a verification link or image to a grouped item, move it out of the courses list into its own object with provider, title, type, url and image. Use paths like `/assets/credentials/badge.webp`. The Cisco entries represent course modules. No professional certification is claimed. Check individual issuer records before adding verification URLs.
- The contact form prepares a mailto draft in the visitor's email app. Nothing is sent until they send it. Copy email works over HTTPS and localhost with browser permission.
- Theme tokens and media queries live in `src/styles/main.css`. The first visit follows the device setting. Remove the theme key from localStorage to retest. Update `index.html`, `public/assets/social.png` (1200 × 630), the manifest, CNAME, sitemap and robots file if identity or domain changes.

## GitHub Pages

1. Put the source at the root of a repository. Keep the hidden .github directory. Verify ownership of narenmk.tech in GitHub Pages settings using the TXT record GitHub provides.
2. Choose GitHub Actions under repository Settings → Pages → Build and deployment. Set the custom domain to narenmk.tech in Pages. The build also copies public/CNAME into dist.
3. When ready to publish, push to main or run the Pages workflow manually. Every subsequent push to main will trigger deployment. The workflow installs the locked dependencies, lints, checks types, builds and publishes dist.
4. For GitHub Pages, set four apex A records at @ pointing individually to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153. An optional www CNAME points to the hosting account's username.github.io hostname without a repository path. Confirm against [GitHub’s domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Preserve unrelated MX and TXT records. Check for conflicting A, AAAA or CNAME records.
5. After DNS validation and certificate issuance, enable Enforce HTTPS and check redirects from HTTP and www.

## Other hosts

Choose one provider. Disable or omit the Pages workflow when hosting elsewhere. Use Node 24, npm ci, build command npm run build and output directory dist. No SPA rewrite is necessary for section anchors.

- On Vercel import the source repository, select Vite, then add narenmk.tech in Settings → Domains.
- On Netlify import the repository and set the publish directory to dist, or upload the extracted static build. Add the domain in Domain management.
- On Cloudflare Pages connect the repository or upload the static build, then add narenmk.tech under Custom domains. Cloudflare requires the apex domain to be a zone on that account.

Use only the chosen provider’s current DNS targets. Wait for the managed TLS certificate and enable HTTPS redirection. Confirm the homepage, résumé, favicon, sitemap and social image all return HTTP 200 over HTTPS. Validate the live page with LinkedIn Post Inspector and a private WhatsApp link preview after caches refresh. Crawlers require public access to the HTML and image.

## Release checks

Test navigation and keyboard focus, expand all timelines, select project and credential filters, toggle both themes, download the PDF and review the email draft. Audit the deployed HTTPS origin again with Lighthouse. Local simulation scores can differ from a live site.
