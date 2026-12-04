package gr.archaia.app;
import android.app.Activity;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebView;
public class MainActivity extends Activity {
  WebView w;
  // Μόνιμη αποθήκευση προόδου στο SharedPreferences (πέρα από το localStorage του WebView)
  public static class Store {
    private final SharedPreferences sp;
    Store(SharedPreferences sp) { this.sp = sp; }
    @JavascriptInterface public String get(String k) { return sp.getString(k, ""); }
    @JavascriptInterface public void set(String k, String v) { sp.edit().putString(k, v).commit(); }
  }
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().setStatusBarColor(Color.parseColor("#17100D"));
    getWindow().setNavigationBarColor(Color.parseColor("#1F1510"));
    w = new WebView(this);
    w.setBackgroundColor(Color.parseColor("#17100D"));
    w.getSettings().setJavaScriptEnabled(true);
    w.getSettings().setDomStorageEnabled(true);
    w.addJavascriptInterface(new Store(getSharedPreferences("archaia", MODE_PRIVATE)), "ArchaiaStore");
    setContentView(w);
    w.loadUrl("file:///android_asset/index.html");
  }
  @Override public void onBackPressed() {
    w.evaluateJavascript("(window.archaiaBack ? window.archaiaBack() : false)", new ValueCallback<String>() {
      @Override public void onReceiveValue(String v) {
        if (!"true".equals(v)) finish();
      }
    });
  }
  @Override protected void onPause() {
    super.onPause();
    w.evaluateJavascript("(window.dispatchEvent(new Event('pagehide')),1)", null);
  }
}
