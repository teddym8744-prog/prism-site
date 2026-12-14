# Prism site

This folder runs the Prism page and the browser assets it needs. It serves Scramjet from the supplied Interstellar archive, BareMux, and Epoxy. Browsing traffic uses the remote Wisp URL configured in the page; it does not start a Wisp server or tunnel on your PC. Change the Wisp URL in Settings if the supplied endpoint changes.

## Local preview

1. Install Node.js 22.23.4 (the Windows installer includes npm).
2. Extract the ZIP.
3. Double-click `start-prism.bat`.
4. On its first run, it installs the required packages.
5. Open `http://localhost:3000` in a Chromium based browser and leave the terminal window running.

The local address is a secure context for service worker development. The configured Wisp service must be online and accept connections from the page's origin.

## Host on Render

This project includes `render.yaml` for a free Render web service. Render hosts the page and Scramjet assets; Wisp traffic goes to the remote URL configured in Prism.

1. Put the `prism-wisp` folder in a GitHub repository. A private repository is fine.
2. In Render, create a new Blueprint and select that repository.
3. Review the service and deploy it. Render generates a unique `ACCESS_PASSWORD` and assigns the public HTTPS address automatically.
4. In the service's Environment page, reveal and save the generated `ACCESS_PASSWORD`. The login username is `prism`.
5. Open the Render URL. The browser will ask for the HTTP Basic Auth username and password. The page connects to the configured remote Wisp URL automatically.

Keep the generated password private. Render's free service can spin down when idle, so the first visit after a long pause may take a little while to start.

The `PORT` value is supplied by Render.

## Browser stack

The built-in browser uses the Scramjet controller and service-worker flow from the supplied Interstellar archive, with its matching BareMux and Epoxy assets. The Prism page and dashboard design remain separate from Interstellar's full-site UI. A standalone copy of `index.html` still needs HTTPS hosting and the Scramjet assets to browse.

