# sideCOOP: building and launching on the App Store and Google Play

This folder turns the sideCOOP website into real iPhone and Android apps using Capacitor 8.
Everything here runs on your Mac. Do the parts in order; parts A to C only need doing once.

Your app details
- Name: sideCOOP
- Bundle ID / package name: com.angusjamesj.sidecoop
- Price: 2.99
- Privacy policy: https://side-quests-taupe.vercel.app/privacy.html
- Support page: https://side-quests-taupe.vercel.app/support.html

Before you submit, replace `SUPPORT_EMAIL` in privacy.html and support.html (in the main folder) with a real email address, and upload them to GitHub.

---

## A. Set up your Mac (once)

1. Install **Xcode** from the Mac App Store (version 26 or newer). Open it once and let it install its extra components.
2. Install **Node.js 22 LTS or newer** from https://nodejs.org.
3. Install **Android Studio** from https://developer.android.com/studio (only needed for Android).
4. Get the code: in Terminal,
   ```
   git clone https://github.com/angusjamesj/side-quests.git
   cd side-quests/native
   ```

## B. Create the native projects (once)

In Terminal, inside `side-quests/native`:
```
npm install
npm run copy
npx cap add ios
npx cap add android
./setup-ios.sh
./setup-android.sh
npm run assets
npx cap sync
```
What these do: install Capacitor, copy the website (plus local copies of the map, Firebase and fonts) into `www/`,
create the Xcode and Android Studio projects, add the location and notification permission text,
and generate every icon and splash-screen size from the files in `assets/`.

Then save the new `ios/` and `android/` folders to GitHub:
```
cd ..
git add native
git commit -m "Add native iOS and Android projects"
git push
```

## C. Developer accounts (once)

- **Apple Developer Program**: https://developer.apple.com/programs/enroll (yearly fee). Sign in with your Apple ID.
- **Google Play Console**: https://play.google.com/console/signup (one-off fee, plus identity verification).
- To sell a paid app, accept the **Paid Apps agreement** and add your **bank and tax details**:
  App Store Connect → Business; Play Console → Settings → Payments profile.

---

## D. iPhone: test and upload

1. `npm run ios` (copies the latest website files and opens Xcode).
2. In Xcode, click **App** in the left sidebar → **Signing & Capabilities**:
   tick *Automatically manage signing* and choose your **Team** (your developer account).
3. **General** tab: Version `1.0.0`, Build `1`.
4. Plug in your iPhone, pick it at the top of Xcode, press ▶ to install and test it.
5. When it works: choose **Any iOS Device (arm64)** at the top → **Product → Archive** →
   **Distribute App → App Store Connect → Upload**.
6. After 10 to 30 minutes it appears in App Store Connect → your app → **TestFlight**.
   Install the TestFlight app on both phones and test there first.

## E. App Store listing (App Store Connect)

1. **Apps → + → New App**: name `sideCOOP`, platform iOS, language English (Australia),
   bundle ID `com.angusjamesj.sidecoop`, SKU `sidecoop`.
2. **Pricing and Availability**: choose 2.99 in your base currency, and the countries.
3. **App Privacy**, answer that you collect:
   - *Location → Coarse location*: App Functionality, not linked to identity, not used for tracking
     (the optional street and suburb sharing).
   - *User Content → Other user content*: App Functionality, not linked to identity
     (quests, rewards, names, places).
   - *Identifiers → User ID*: App Functionality, not linked to identity (the anonymous Firebase ID).
   - No tracking.
4. **Age Rating**: answer the questionnaire honestly (Romance rewards are mild and suggestive at most).
5. **Version page**: screenshots in the iPhone size it asks for, a description, keywords,
   support URL and privacy policy URL (above), category Lifestyle (or Productivity).
6. **App Review information**: add notes like:
   > sideCOOP works in 1-player or 2-player mode. To test 2 players on one device: start a new game,
   > choose 2 players, enter any names and the Player 2 password, and tick "This is Player 2's phone".
   > Use the buttons at the top to switch between the two players. Location is used while the app
   > is open for the map, mission areas and directions.
7. Choose the build you uploaded, then **Add for Review → Submit**.

## F. Android: test and upload

1. `npm run android` (opens Android Studio). Let Gradle finish syncing.
2. Test: plug in an Android phone with USB debugging on, press ▶.
3. **Build → Generate Signed App Bundle or APK → Android App Bundle**. Create a new keystore when asked.
   **Back up the keystore file and its passwords somewhere safe.** You need them for every future update.
4. In Play Console: **Create app** → name sideCOOP, App, **Paid**.
5. Complete **App content**: privacy policy URL, data safety (same answers as Apple), content rating,
   target audience 16+, no ads.
6. New personal developer accounts must run a **closed test** with at least 12 testers for 14 days in a
   row before releasing publicly. Upload the bundle to **Testing → Closed testing**, add testers' emails,
   and start early.
7. After the 14 days, apply for production access, then release.

---

## G. Shipping updates later

1. Change the website files in the main folder (as you do now) and push them.
2. On the Mac: `git pull`, then `cd native && npx cap sync` (or `npm run ios` / `npm run android`).
3. Bump the build number (iOS: Build `2`, `3`…; Android: `versionCode` in `android/app/build.gradle`).
4. Archive and upload again (D5 or F3).
