#!/usr/bin/env bash
# Χτίζει το APK χωρίς Gradle. Απαιτεί: JDK, Android SDK build-tools (aapt, zipalign, apksigner, d8) και android.jar.
# Ορίζεις: ANDROID_JAR, KEYSTORE, KS_PASS (προαιρετικά KS_ALIAS, default "a", και BUILD_TOOLS για το PATH).
set -euo pipefail
cd "$(dirname "$0")"
: "${ANDROID_JAR:?όρισε ANDROID_JAR=/path/to/android.jar}"
: "${KEYSTORE:?όρισε KEYSTORE=/path/to/key.jks}"
: "${KS_PASS:?όρισε KS_PASS=...}"
KS_ALIAS="${KS_ALIAS:-a}"
if [ -n "${BUILD_TOOLS:-}" ]; then export PATH="$BUILD_TOOLS:$PATH"; fi
python3 ../build.py
python3 prepare_assets.py
rm -rf build/classes build/*.dex
mkdir -p build/classes
javac -encoding UTF-8 -source 8 -target 8 -nowarn -bootclasspath "$ANDROID_JAR" -d build/classes java/gr/archaia/app/*.java
d8 --lib "$ANDROID_JAR" --output build build/classes/gr/archaia/app/*.class
aapt package -f -M AndroidManifest.xml -S res -A build/assets -I "$ANDROID_JAR" -F build/base.apk
cp build/base.apk build/u.apk
(cd build && aapt add u.apk classes.dex >/dev/null)
zipalign -f -p 4 build/u.apk build/aligned.apk
apksigner sign --ks "$KEYSTORE" --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" --ks-key-alias "$KS_ALIAS" --v4-signing-enabled false --out Archaia.apk build/aligned.apk
apksigner verify --print-certs Archaia.apk | head -n 4
echo "OK: android/Archaia.apk"
