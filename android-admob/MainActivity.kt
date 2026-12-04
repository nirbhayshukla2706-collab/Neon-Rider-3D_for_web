package com.neonrider.game // <-- Keep your own package name here

import android.annotation.SuppressLint
import android.os.Bundle
import android.view.View
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.AdView
import com.google.android.gms.ads.MobileAds

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var adView: AdView

    inner class AndroidAdsBridge {
        @JavascriptInterface
        fun isNativeApp(): Boolean = true

        @JavascriptInterface
        fun showBanner(adUnitId: String?) {
            runOnUiThread {
                adView.visibility = View.VISIBLE
            }
        }

        @JavascriptInterface
        fun hideBanner() {
            runOnUiThread {
                adView.visibility = View.GONE
            }
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        // 1. Initialize Google AdMob SDK and load persistent in-game Banner Ad
        MobileAds.initialize(this) {}
        adView = findViewById(R.id.adView)
        val adRequest = AdRequest.Builder().build()
        adView.loadAd(adRequest)

        // 2. Configure WebView for 3D WebGL + Neon Rider JS Bridge
        webView = findViewById(R.id.gameWebView)
        webView.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            databaseEnabled = true
            mediaPlaybackRequiresUserGesture = false
            cacheMode = WebSettings.LOAD_DEFAULT
            userAgentString = "$userAgentString NeonRiderAndroid"
        }

        webView.webChromeClient = WebChromeClient()
        webView.webViewClient = WebViewClient()
        webView.addJavascriptInterface(AndroidAdsBridge(), "AndroidAds")

        // Option A: Load live web URL (automatically hides Adsterra & uses AdMob)
        webView.loadUrl("https://neon-rider-3d.ai.studio/?android_app=1")

        // Option B: If bundling offline dist/ inside app/src/main/assets/, use:
        // webView.loadUrl("file:///android_asset/index.html?android_app=1")
    }

    override fun onPause() {
        adView.pause()
        webView.onPause()
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        webView.onResume()
        adView.resume()
    }

    override fun onDestroy() {
        adView.destroy()
        webView.destroy()
        super.onDestroy()
    }
}
