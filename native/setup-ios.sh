#!/bin/bash
# Adds the permission text and settings Apple requires. Run once, after "npx cap add ios".
set -e
P="ios/App/App/Info.plist"
[ -f "$P" ] || { echo "Run 'npx cap add ios' first"; exit 1; }
set_key () { /usr/libexec/PlistBuddy -c "Delete :$1" "$P" 2>/dev/null || true; /usr/libexec/PlistBuddy -c "Add :$1 $2 $3" "$P"; }
set_key NSLocationWhenInUseUsageDescription string "sideCOOP uses your location to show you on the map, measure the distance to quests, run mission areas and give directions."
set_key CFBundleDisplayName string "sideCOOP"
set_key ITSAppUsesNonExemptEncryption bool false
echo "Info.plist updated: location permission text, display name and export compliance."
