# TGBF Mobile

[Open the mobile app](https://syamprasad7798-droid.github.io/tgbf-mobile/)

An installable progressive web app for the Telugu Global Business Forum. The app includes a searchable committee directory, event information, founding membership plans and contact links. After the first online load, the service worker makes the app content available offline. Email and telephone actions use the device’s apps.

Run locally with `python3 -m http.server 8080` from this directory. GitHub Pages serves the root of the main branch. Update forum.js when the forum’s committee content or pricing changes. When changing the offline file list, increment the cache version in sw.js.
