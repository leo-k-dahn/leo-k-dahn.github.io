# Leo K. Dahn: Personal Portfolio Website

A simple, free, static website (plain HTML, CSS, JavaScript). No frameworks, no paid services,
no build step. Works on any free host.

## Project brief
- **Purpose:** Let people find information about Leo K. Dahn when they search on Google.
- **Type:** Personal portfolio
- **Audience:** General public, family, and friends
- **Visitors can:** Read the page and email Leo
- **Style:** Dark, techy, clean, mobile-first, no photos
- **Public contact:** dahnleo2006@gmail.com

## Files
| File | What it does |
|---|---|
| `index.html` | The whole page: all text content, Google search tags, and structured data |
| `css/style.css` | Colors, layout, and phone/desktop design |
| `js/main.js` | Phone menu button and the footer year |
| `robots.txt` | Tells Google it may read the site (edit the Sitemap line after publishing) |
| `sitemap.xml` | Lists the site address for Google (edit after publishing) |

## What is public (and what is not)
- Public: name, Monrovia (city only), birthday as "November 24" (no year), parents' and siblings' names,
  schools, interests, goals, and the email address above.
- Left off on purpose: street/neighborhood, phone number, live location, full date of birth, exam scores, passwords.
- To remove anything, delete that line in `index.html`. Search for the word and delete the line.

## Publish for free on GitHub Pages
1. Create a free account at github.com. Your username becomes part of the web address,
   so choose one you are happy to make public.
2. Click **New repository**. Name it exactly `YOUR-USERNAME.github.io` (replace with your username). Set it to **Public**.
3. Click **uploading an existing file**. Drag in everything inside the `leo-portfolio` folder
   (`index.html`, `css`, `js`, `robots.txt`, `sitemap.xml`, `README.md`). Click **Commit changes**.
4. Open **Settings > Pages**. Under Source, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
5. Wait 1 to 3 minutes. Your site will be live at `https://YOUR-USERNAME.github.io/`.
6. Open `robots.txt` and `sitemap.xml` on GitHub (pencil icon) and replace `YOUR-USERNAME` with your username.

## Get found on Google
1. Go to search.google.com/search-console and sign in.
2. Add your site address as a property and verify it. The HTML tag method works with GitHub Pages:
   paste the tag Google gives you inside `<head>` in `index.html`.
3. Use **URL Inspection**, paste your address, and click **Request indexing**.
4. In **Sitemaps**, submit `sitemap.xml`.
5. Indexing can take days to weeks. Search results for "Leo K. Dahn" may also be crowded by other people
   with similar names. Keeping the full name in the page title and heading (already done) helps.

## Free-plan notes (checked December 2026)
- GitHub Pages: sites up to 1 GB, soft 100 GB/month bandwidth. Not for running a business or online sales.
- Cloudflare Pages (backup option): up to 20,000 files per site, 500 builds per month, static requests free and unlimited.
- Netlify: 300 credits per month on Free, and projects pause when credits run out.
- A custom domain (like leokdahn.com) costs a yearly fee. It is optional.

## Handoff summary (for another assistant)
- **Done:** Brief, site map, hosting research, and a complete single-page site with SEO tags.
- **To do:** Publish, replace `YOUR-USERNAME` in `robots.txt` and `sitemap.xml`, set up Google Search Console.
- **Ideas for later:** a Projects section (small C/HTML projects), a CV download, a social link, a custom domain.
- **Rules:** Never invent facts about Leo. Ask him. Keep private details (address, phone, live location) off the site.
- **Unknowns not yet collected:** favorite artists/movies/books, role models besides parents, specific project and business ideas.
