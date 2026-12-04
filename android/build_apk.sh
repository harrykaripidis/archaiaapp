#!/usr/bin/env bash
# Χτίζει το APK χωρίς Gradle. Απαιτεί: JDK, Android SDK build-tools (aapt, zipalign, apksigner),
# android.jar (π.χ. platforms/android-23), dalvik-exchange ή d8. Ορίζεις: ANDROID_JAR, KEYSTORE, KS_PASS.
set -euo pipefail
cd "$(dirname "$0")"
: "${ANDROID_JAR:?όρισε ANDROID_JAR=/path/to/android.jar}"
: "${KEYSTORE:?όρισε KEYSTORE=/path/to/key.jks}"
: "${KS_PASS:?όρισε KS_PASS=...}"
KS_ALIAS="${KS_ALIAS:-a}"
python3 ../build.py
mkdir -p build/assets build/classes
python3 - <<'PY'
h=open('../dist/archaia.html',encoding='utf8').read()
f=open('fonts.css',encoding='utf8').read()
st=h.index('<style>')+len('<style>')
out='<!doctype html>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>Αρχαία από την αρχή</title>\n<style>\n'+f+'body{margin:0}[hidden]{display:none!important}\n'+h[st:]
open('build/assets/index.html','w',encoding='utf8').write(out)
PY
javac -source 8 -target 8 -bootclasspath "$ANDROID_JAR" -d build/classes java/gr/archaia/app/MainActivity.java
if command -v d8 >/dev/null; then d8 --lib "$ANDROID_JAR" --output build build/classes/gr/archaia/app/*.class
else dalvik-exchange --dex --output=build/classes.dex build/classes; fi
aapt package -f -M AndroidManifest.xml -S res -A build/assets -I "$ANDROID_JAR" -F build/base.apk
cp build/base.apk build/u.apk
(cd build && aapt add u.apk classes.dex >/dev/null)
zipalign -f -p 4 build/u.apk build/aligned.apk
apksigner sign --ks "$KEYSTORE" --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" --ks-key-alias "$KS_ALIAS" --out Archaia.apk build/aligned.apk
echo "OK: android/Archaia.apk"
