# Jevgēnijs Locs — portfolio

A static, dependency-free portfolio. Edit the content directly in `index.html`; colours and spacing are in `assets/css/styles.css`, and interaction and project data are in `assets/js/main.js`.

## TODO before publishing

- Place the CV at `assets/Jevgenijs_Locs_CV.pdf`, then remove the `hidden` attribute from the Download CV link in `index.html`.
- The social preview image is ready at `assets/og.png` (1200 × 630); its editable source is `assets/og-source.svg`. Update the image URLs if the final site address changes.
- Confirm or replace the canonical URL, Open Graph URL, image URLs and JSON-LD URL in `index.html`, as well as the URLs in `robots.txt` and `sitemap.txt`, with the final deployed address. They currently use the expected GitHub Pages address.
- To show projects, add real entries to the `projects` array at the top of `assets/js/main.js` and set `SHOW_PROJECTS` to `true`. Empty URLs are omitted. The section stays hidden if the array is empty.

Technology icons are locally hosted from [Simple Icons](https://simpleicons.org/) (CC0); brand names and marks belong to their respective owners.
The University of Latvia logo is from the university's [official brand resources](https://www.lu.lv/par-mums/zimols/logotipi-un-sagataves/).
The eXtreme Automation logo is from its [official website](https://extremeautomation.io/).
The Dativa logo is from its [official website](https://dativa.lv/).

## Run locally

Open `index.html` in a browser, or serve this folder with `python -m http.server 8000` and visit `http://localhost:8000`.

## Deploy on GitHub Pages

Push these files to the root of the `Portfolio-JL` repository. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, select the branch and `/ (root)`, and save. Once deployed, check the URL and replace the placeholders above. `.nojekyll` keeps GitHub Pages from processing the site with Jekyll.

## Search visibility

After deploying, check that the site, `robots.txt` and `sitemap.txt` are accessible over HTTPS. Optionally verify the site in [Google Search Console](https://search.google.com/search-console/) and submit `https://deiranlv.github.io/Portfolio-JL/sitemap.txt`. A sitemap helps discovery but does not guarantee indexing or rankings. Add the published site URL to your GitHub and LinkedIn profiles so visitors can find it.

## Current content and assets

- The LinkedIn, GitHub and course credential links are already configured in `index.html`. Update them there if they change.
- The CV link is deliberately hidden until the PDF is added. There is no CV button in the hero.
- The site uses the system colour scheme until a visitor chooses a theme. The choice is stored locally when browser storage is available; there are no analytics or third-party runtime requests.
- The current JL mark appears in the header, footer and `assets/favicon.svg`.
- Text, employment dates, education and skills should be reviewed before publishing and whenever they change. Projects remain hidden until real details are provided.

## Publishing checklist

1. Review the content and complete the applicable TODOs above. LinkedIn is already filled in; the CV and project entries are still optional or pending.
2. Create the GitHub repository `Portfolio-JL`, commit the site files and push to its default branch. The repository needs to be public for GitHub Pages on a free personal account.
3. In repository **Settings → Pages**, select **Deploy from a branch**, the branch containing the site and `/ (root)`. Wait for deployment and visit `https://deiranlv.github.io/Portfolio-JL/`.
4. Check the deployed site and links, then verify the sitemap in Search Console if desired. If using a custom domain later, configure it in GitHub Pages and update all site URLs and the sitemap.

