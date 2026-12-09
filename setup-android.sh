#!/bin/bash
# Adds location and notification permissions to the Android app. Run once, after "npx cap add android".
set -e
M="android/app/src/main/AndroidManifest.xml"
[ -f "$M" ] || { echo "Run 'npx cap add android' first"; exit 1; }
for perm in ACCESS_COARSE_LOCATION ACCESS_FINE_LOCATION POST_NOTIFICATIONS; do
  grep -q "android.permission.$perm\"" "$M" || perl -0pi -e "s#</manifest>#    <uses-permission android:name=\"android.permission.$perm\" />\n</manifest>#" "$M"
done
grep -q 'android.hardware.location.gps' "$M" || perl -0pi -e 's#</manifest>#    <uses-feature android:name="android.hardware.location.gps" android:required="false" />\n</manifest>#' "$M"
echo "AndroidManifest.xml updated: location and notification permissions."
