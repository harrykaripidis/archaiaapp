# Αρχαία από την αρχή

Εφαρμογή εκμάθησης αρχαίων ελληνικών (αττική διάλεκτος), γραμμένη στα ελληνικά.
Δημιουργός: **Χάρης Καρυπίδης**. Ένα αυτόνομο αρχείο HTML/CSS/JS χωρίς βιβλιοθήκες, και ένα Android APK (WebView) από το ίδιο περιεχόμενο.

## Περιεχόμενο
77 μαθήματα σε 8 ενότητες, 597 λέξεις σε 41 τράπουλες, 82 πίνακες, 28 κείμενα, 65 ρητά, 42 γλωσσικά γεγονότα και τα **147 Δελφικά Παραγγέλματα**,
κουίζ με επιλογή 5/10/15/20 ερωτήσεων από τράπουλα 2.100+ ερωτήσεων, κάρτες λέξεων (Αρχαία → Νέα και Νέα → Αρχαία), **Πρόκληση ημέρας** (10 μεικτές ερωτήσεις κάθε μέρα),
**Τα λάθη μου** (ό,τι απαντάς λάθος μαζεύεται για επανάληψη και φεύγει όταν το ξαναβρείς σωστό), ρυθμίσεις, παράσημα, επίπεδα, backup προόδου.

## Δομή
```
src/template.html     σκελετός σελίδας (με σημεία /*CSS*/ και /*JS*/) — ΜΗΝ τον ανοίγεις απευθείας
index.html            το ΕΤΟΙΜΟ αρχείο της εφαρμογής (παράγεται από το build.py) — αυτό ανοίγεις και αυτό σερβίρει το GitHub Pages
src/style.css         η εμφάνιση
src/app.js            η λογική της εφαρμογής (VERSION, WHATSNEW, πρόκληση ημέρας, λάθη, κάρτες)
src/data.js, data2.js … data11.js   το περιεχόμενο (μαθήματα, πίνακες, λεξιλόγιο, κείμενα, δελφικά, ερωτήσεις)
build.py              συναρμολόγηση -> dist/archaia.html + index.html (διαβάζει αυτόματα όλα τα data*.js)
android/              το Android project (WebView) + build_apk.sh (bash) / build_apk.ps1 (Windows)
android/prepare_assets.py   φτιάχνει το index.html του APK με ενσωματωμένα (offline) τα fonts
tools/make_icons.py   εικονίδιο εφαρμογής
tests/ui-test.js      δοκιμές Playwright (γράφει screenshots στο tests/shots/)
```

## Χτίσιμο της ιστοσελίδας
```
python3 build.py
# άνοιξε dist/archaia.html στον browser
```
Το `index.html` που σερβίρει το GitHub Pages παράγεται αυτόματα στο ίδιο βήμα. Το workflow `.github/workflows/static.yml` το ανεβάζει σε κάθε push στο `main`.

## Χτίσιμο του APK
Το APK πρέπει να υπογράφεται με το **ίδιο keystore** και να έχει **μεγαλύτερο `versionCode`** στο `android/AndroidManifest.xml`, αλλιώς δεν εγκαθίσταται πάνω από την προηγούμενη έκδοση.
Το keystore μένει πάντα ΕΞΩ από το repo (το `.gitignore` αποκλείει `*.jks` / `*.keystore`).

1. Αν χρειάζεται νέο κλειδί (μία φορά): `keytool -genkeypair -keystore archaia-signing-key.jks -alias a -keyalg RSA -keysize 2048 -validity 10000`
2. Linux/macOS/Git Bash:
   `ANDROID_JAR=/path/android.jar BUILD_TOOLS=/path/build-tools/36.0.0 KEYSTORE=/path/archaia-signing-key.jks KS_PASS=... ./android/build_apk.sh`
3. Windows (PowerShell):
   `$env:KEYSTORE="C:\path\archaia-signing-key.jks"; $env:KS_PASS="..."; .\android\build_apk.ps1`
   (προαιρετικά `KS_ALIAS`, `ANDROID_JAR`, `BUILD_TOOLS`· αλλιώς ψάχνει μόνο του στο Android SDK)

Αποτέλεσμα: `android/Archaia.apk`. Οι δύο scripts εκτελούν `python build.py`, `prepare_assets.py`, `javac`, `d8`, `aapt`, `zipalign`, `apksigner` και τυπώνουν το αποτύπωμα του πιστοποιητικού.
Το `build_apk.sh` χρειάζεται `javac -encoding UTF-8` (τα σχόλια του `MainActivity.java` είναι στα ελληνικά).

## Πρόοδος
Αποθηκεύεται στο `localStorage` (κλειδί `archaia2`) και, στο APK, επιπλέον στο SharedPreferences μέσω του `ArchaiaStore`. Η ίδια δομή `S` χρησιμοποιείται σε όλες τις εκδόσεις 3.x/4.x, οπότε τα παλιά saves φορτώνουν κανονικά (τα νέα πεδία όπως `miss`, `dailyBest`, `seenVer`, `rev` παίρνουν προεπιλογές).
Στις ρυθμίσεις υπάρχει backup/επαναφορά με κωδικό.

## Δοκιμές
`npm i playwright && node tests/ui-test.js` (ο έλεγχος θέλει πρώτα `python build.py`· αν δεν έχεις browsers του Playwright δοκίμασε Edge/Chrome ή `PW_CHANNEL=msedge`).
Ελέγχει και τα 77 μαθήματα σε κουίζ 20 ερωτήσεων, την πρόκληση ημέρας, τα λάθη μου, τις ανάστροφες κάρτες, το backup/restore και το παλιό save.

## Πηγές και ευθύνη περιεχομένου
Τα Δελφικά Παραγγέλματα είναι από τη συλλογή που διασώζει ο Στοβαίος. Οι νεοελληνικές αποδόσεις και τα κείμενα εξάσκησης γράφτηκαν για την εφαρμογή.
