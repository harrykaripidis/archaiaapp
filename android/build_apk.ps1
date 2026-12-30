# Χτίζει το APK σε Windows (χωρίς Gradle, χωρίς bash).
# Χρήση:
#   $env:KEYSTORE="C:\path\archaia-signing-key.jks"; $env:KS_PASS="..."; .\android\build_apk.ps1
# Προαιρετικά: $env:KS_ALIAS (default "a"), $env:ANDROID_JAR, $env:BUILD_TOOLS.
# Αν δεν δοθούν ANDROID_JAR / BUILD_TOOLS, ψάχνει στο ANDROID_HOME ή %LOCALAPPDATA%\Android\Sdk.
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $here

if (-not $env:KEYSTORE) { throw 'Όρισε KEYSTORE (διαδρομή του .jks).' }
if (-not $env:KS_PASS) { throw 'Όρισε KS_PASS (κωδικός του keystore).' }
$alias = if ($env:KS_ALIAS) { $env:KS_ALIAS } else { 'a' }
$keystore = (Resolve-Path $env:KEYSTORE).Path

$sdk = if ($env:ANDROID_HOME) { $env:ANDROID_HOME } elseif ($env:ANDROID_SDK_ROOT) { $env:ANDROID_SDK_ROOT } else { Join-Path $env:LOCALAPPDATA 'Android\Sdk' }
if (-not $env:BUILD_TOOLS) {
  $env:BUILD_TOOLS = (Get-ChildItem (Join-Path $sdk 'build-tools') -Directory | Sort-Object { [version]$_.Name } -Descending | Select-Object -First 1).FullName
}
if (-not $env:ANDROID_JAR) {
  $target = ([xml](Get-Content AndroidManifest.xml -Raw)).manifest.'uses-sdk'.targetSdkVersion
  $plat = Join-Path $sdk "platforms\android-$target"
  if (-not (Test-Path (Join-Path $plat 'android.jar'))) {
    $plat = (Get-ChildItem (Join-Path $sdk 'platforms') -Directory | Sort-Object Name -Descending | Where-Object { Test-Path (Join-Path $_.FullName 'android.jar') } | Select-Object -First 1).FullName
  }
  $env:ANDROID_JAR = Join-Path $plat 'android.jar'
}
$bt = $env:BUILD_TOOLS
$aapt = Join-Path $bt 'aapt.exe'
$d8 = Join-Path $bt 'd8.bat'
$zipalign = Join-Path $bt 'zipalign.exe'
$apksigner = Join-Path $bt 'apksigner.bat'
foreach ($t in $aapt, $d8, $zipalign, $apksigner, $env:ANDROID_JAR) { if (-not (Test-Path $t)) { throw "Λείπει εργαλείο: $t" } }
Write-Host "SDK tools: $bt"
Write-Host "android.jar: $($env:ANDROID_JAR)"

python ..\build.py
if ($LASTEXITCODE -ne 0) { throw 'build.py απέτυχε' }
python prepare_assets.py
if ($LASTEXITCODE -ne 0) { throw 'prepare_assets.py απέτυχε' }

if (Test-Path build\classes) { Remove-Item build\classes -Recurse -Force }
Remove-Item build\*.dex, build\*.apk -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path build\classes | Out-Null

$javaFiles = Get-ChildItem java\gr\archaia\app\*.java | ForEach-Object { $_.FullName }
& javac -encoding UTF-8 -source 8 -target 8 -nowarn -bootclasspath $env:ANDROID_JAR -d build\classes $javaFiles
if ($LASTEXITCODE -ne 0) { throw 'javac απέτυχε' }
$classArgs = (Get-ChildItem build\classes\gr\archaia\app\*.class | ForEach-Object { $_.FullName }) -join ' '
& cmd /c "`"$d8`" --lib `"$($env:ANDROID_JAR)`" --output build $classArgs"
if ($LASTEXITCODE -ne 0) { throw 'd8 απέτυχε' }
Remove-Item build\classes.txt -ErrorAction SilentlyContinue

& $aapt package -f -M AndroidManifest.xml -S res -A build\assets -I $env:ANDROID_JAR -F build\base.apk
if ($LASTEXITCODE -ne 0) { throw 'aapt απέτυχε' }
Copy-Item build\base.apk build\u.apk -Force
Push-Location build
& $aapt add u.apk classes.dex | Out-Null
Pop-Location
if ($LASTEXITCODE -ne 0) { throw 'aapt add απέτυχε' }
& $zipalign -f -p 4 build\u.apk build\aligned.apk
if ($LASTEXITCODE -ne 0) { throw 'zipalign απέτυχε' }
& $apksigner sign --ks $keystore --ks-pass "pass:$($env:KS_PASS)" --key-pass "pass:$($env:KS_PASS)" --ks-key-alias $alias --v4-signing-enabled false --out Archaia.apk build\aligned.apk
if ($LASTEXITCODE -ne 0) { throw 'apksigner απέτυχε' }
& $apksigner verify --print-certs Archaia.apk | Select-Object -First 4
Write-Host 'OK: android\Archaia.apk'
