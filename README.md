# Αρχαία από την αρχή

Εφαρμογή εκμάθησης αρχαίων ελληνικών (αττική διάλεκτος), γραμμένη στα ελληνικά.
Δημιουργός: **Χάρης Καρυπίδης**. Ένα αυτόνομο αρχείο HTML/CSS/JS χωρίς βιβλιοθήκες, και ένα Android APK (WebView) από το ίδιο περιεχόμενο.

## Περιεχόμενο
41 μαθήματα σε 6 ενότητες, ~470 λέξεις σε 32 τράπουλες, 47 πίνακες, 20 κείμενα, 48 ρητά και τα **147 Δελφικά Παραγγέλματα**,
κουίζ με επιλογή 5/10/15/20 ερωτήσεων από τράπουλα 1.100+ ερωτήσεων, κάρτες λέξεων, ρυθμίσεις, μετάλλια, backup προόδου.

## Δομή
```
src/index.html       σκελετός σελίδας (με σημεία /*CSS*/ και /*JS*/)
src/style.css        η εμφάνιση
src/app.js           η λογική της εφαρμογής
src/data*.js         το περιεχόμενο (μαθήματα, πίνακες, λεξιλόγιο, κείμενα, δελφικά, ερωτήσεις)
build.py             συναρμολόγηση -> dist/archaia.html
android/             το Android project (WebView) + build_apk.sh
tools/make_icons.py  εικονίδιο εφαρμογής
tests/ui-test.js     δοκιμές Playwright
```

## Χτίσιμο της ιστοσελίδας
```
python3 build.py
# άνοιξε dist/archaia.html στον browser
```

## Χτίσιμο του APK
1. Φτιάξε το δικό σου κλειδί υπογραφής (μία φορά, φύλαξέ το ΕΞΩ από το repo):
   `keytool -genkeypair -keystore ~/archaia.jks -alias a -keyalg RSA -keysize 2048 -validity 10000`
2. `ANDROID_JAR=/path/platforms/android-23/android.jar KEYSTORE=~/archaia.jks KS_PASS=... ./android/build_apk.sh`

Σημείωση: για να εγκατασταθεί μια νέα έκδοση *πάνω* στην παλιά, πρέπει να έχει το ίδιο package (`gr.archaia.app`),
το ίδιο κλειδί υπογραφής και μεγαλύτερο `versionCode` στο `android/AndroidManifest.xml`.

## Πρόοδος
Αποθηκεύεται στο `localStorage` (κλειδί `archaia2`) και, στο APK, επιπλέον στο SharedPreferences μέσω του `ArchaiaStore`.
Στις ρυθμίσεις υπάρχει backup/επαναφορά με κωδικό.

## Δοκιμές
`npm i playwright && node tests/ui-test.js` (ο έλεγχος περιμένει το dist/archaia.html· προσαρμόσε το `url` στην κορυφή).

## Πηγές και ευθύνη περιεχομένου
Τα Δελφικά Παραγγέλματα είναι από τη συλλογή που διασώζει ο Στοβαίος. Οι νεοελληνικές αποδόσεις και τα κείμενα εξάσκησης γράφτηκαν για την εφαρμογή.
