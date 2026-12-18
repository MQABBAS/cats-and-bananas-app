# 🍌 Launching Cats and Bananas on the App Store

The iOS app is the same game wrapped with Capacitor (`ios/`). GitHub builds it on a Mac in the cloud
(`.github/workflows/testflight.yml`) and uploads it to App Store Connect. You never need a Mac.

## One-time setup (about 30 minutes)
1. **Create the app record.** In [App Store Connect](https://appstoreconnect.apple.com), go to Apps, then **+**, then New App.
   - Platform: iOS
   - Name: *Cats and Bananas: Banana World*
   - Language: English (UK)
   - Bundle ID: **uk.co.sqwebsites.catsandbananas** (if it isn't in the list, register it first: developer.apple.com, then Identifiers, then **+**, then App IDs)
   - SKU: `catsandbananas001`
2. **Make an API key.** In App Store Connect, go to Users and Access, then Integrations, then App Store Connect API, then Team Keys, then **+**.
   - Name it *GitHub build* and give it **Admin** access. Admin is needed so the build can make its own signing certificate.
   - Download the `.p8` file. You can only download it once.
   - Note the **Key ID**, and the **Issuer ID** shown above the list.
3. **Find your Team ID.** It's at developer.apple.com, under Account, then Membership details. It has 10 characters.
4. **Add 4 secrets to GitHub.** In github.com/MQABBAS/cats-and-bananas-app, go to Settings, then Secrets and variables, then Actions, then New repository secret. Add:
   - `APPLE_TEAM_ID`
   - `ASC_KEY_ID`
   - `ASC_ISSUER_ID`
   - `ASC_KEY_P8`: open the .p8 file in a text editor and paste its whole text.

## Build and upload
- On GitHub, go to Actions, then **iOS → TestFlight**, then **Run workflow**. It takes about 15–25 minutes.
- When it's green, the build appears in App Store Connect under TestFlight after 10–30 minutes.
- Install the **TestFlight** app on your iPhone and test the game there first.

## Ads (Google AdMob)
1. Sign up at [admob.google.com](https://admob.google.com).
   - Add an app: iOS, "not yet listed" for now.
   - Create two ad units: **Interstitial** and **Rewarded**.
   - Payments: add your bank and tax details in AdMob, under Payments.
   - App settings: set **max ad content rating = G**, and turn on the **UK/EEA consent message** (Privacy & messaging, then GDPR).
2. Send me the 3 ids (app id `ca-app-pub-…~…` and 2 ad unit ids `ca-app-pub-…/…`), or run:
   `bash scripts/set-admob-ids.sh <APP_ID> <INTERSTITIAL_ID> <REWARDED_ID>`
   Then commit and run the build again.
   **Until then the app shows Google test ads only, which earn nothing.**
3. Once the app is live, link it to the App Store listing in AdMob, and add an `app-ads.txt` file to www.sqwebsites.co.uk (AdMob shows you the line).

## Submit for review
- Paste the text from `appstore/listing.md`.
- Upload the screenshots in `appstore/screenshots/`.
- Fill in App Privacy as described in `appstore/listing.md`.
- Pick the TestFlight build, then **Submit for Review**. Review usually takes 1–3 days.

## Every update after that
Change the game, bump `MARKETING_VERSION` (for example 1.1) in Xcode settings or ask Claude, then run the workflow again. The build number goes up by itself.
