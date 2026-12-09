# sideCOOP

Real-life side quests, solo or with a partner. Set quests on a real map, earn cash, XP and hearts, and unlock rewards. The native iPhone and Android apps are in native/ (see native/LAUNCH-GUIDE.md).

## Files

- `index.html`, `style.css`, `app.js`: the app (no build step)
- `firebase-config.js`: your Firebase web config goes here. While it's `null` the app runs in test mode on one phone.
- `firestore.rules`: paste into Firebase → Firestore Database → Rules
- `manifest.webmanifest` and the icons: let it install to the home screen

## Setup

1. Firebase: turn on Anonymous sign-in, create a Firestore database, and paste `firestore.rules` into its Rules tab.
2. Put your web config in `firebase-config.js`.
3. Vercel: Add New → Project → import this repo → Deploy. No settings needed.
4. Open the site, tap **Start a new game**, then **Invite Blaise** to send her the link.
5. On iPhone, open the link in Safari, then Share → **Add to Home Screen**.

The game code in the link is what joins your two phones, so only send it to each other.

Map data © OpenStreetMap contributors, tiles © CARTO, place search by OpenStreetMap Nominatim.
