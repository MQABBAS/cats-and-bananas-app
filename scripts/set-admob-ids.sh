#!/bin/bash
# Put your real AdMob ids into the app and switch test ads off.
# usage: bash scripts/set-admob-ids.sh <APP_ID ca-app-pub-…~…> <INTERSTITIAL ca-app-pub-…/…> <REWARDED ca-app-pub-…/…>
set -e
cd "$(dirname "$0")/.."
[[ "$1" == ca-app-pub-*~* && "$2" == ca-app-pub-*/* && "$3" == ca-app-pub-*/* ]] || { echo "usage: $0 APP_ID INTERSTITIAL_ID REWARDED_ID"; exit 1; }
python3 - "$1" "$2" "$3" <<'PY'
import sys, re, plistlib
app, inter, rew = sys.argv[1:]
p = 'ios/App/App/Info.plist'; d = plistlib.load(open(p, 'rb')); d['GADApplicationIdentifier'] = app; plistlib.dump(d, open(p, 'wb'))
c = open('js/core/AdsConfig.js').read()
c = re.sub(r"live: (true|false)", "live: true", c)
c = re.sub(r"interstitial: '[^']*'", f"interstitial: '{inter}'", c)
c = re.sub(r"rewarded: '[^']*'", f"rewarded: '{rew}'", c)
open('js/core/AdsConfig.js', 'w').write(c)
print('AdMob ids set; live ads on.')
PY
