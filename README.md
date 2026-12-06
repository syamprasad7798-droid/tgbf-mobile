# TGBF Mobile

[Open the installable app](https://syamprasad7798-droid.github.io/tgbf-mobile/).

Each deployment builds the current main branch of [the TGBF website](https://github.com/syamprasad7798-droid/tgbf-website) at the mobile app’s URL. The builder adds installation metadata and offline support to the website’s own pages, images, styles and interactions.

Push to main or run **Publish the TGBF mobile app** in GitHub Actions to publish the latest website content. To build locally, use Node 24, a clean checkout of the website, and run `SITE_URL=https://example.org/tgbf-mobile/ node build-mobile.mjs /path/to/website` from this repository. Serve the resulting website/dist at /tgbf-mobile/.
