
package com.realhomeservice.app;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebResourceRequest;
import android.webkit.ValueCallback;
import android.webkit.JavascriptInterface;
import android.webkit.WebBackForwardList;
import android.content.Intent;
import android.content.ClipData;
import android.net.Uri;
import android.print.PrintManager;
import android.print.PrintDocumentAdapter;
import android.content.Context;
import android.widget.Button;
import android.view.View;
import android.view.Gravity;
import android.widget.FrameLayout;

import java.util.ArrayList;

public class MainActivity extends Activity {

    private static final int FILE_CHOOSER_REQUEST_CODE = 1001;

    private static final String ADMIN_PANEL_URL =
        "https://real-home-service.vercel.app/admin";

    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;
    private Button backButton;

    private boolean printReturnPending = false;
    private boolean isPrinting = false;

    private boolean isAdminApp() {
        return BuildConfig.START_URL != null &&
            BuildConfig.START_URL.contains("/admin/login");
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        FrameLayout root = new FrameLayout(this);

        webView = new WebView(this);
        root.addView(webView);

        backButton = new Button(this);
        backButton.setText("BACK TO ADMIN PANEL");
        backButton.setTextSize(14);
        backButton.setVisibility(View.GONE);

        FrameLayout.LayoutParams buttonParams =
            new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT,
                FrameLayout.LayoutParams.WRAP_CONTENT,
                Gravity.BOTTOM | Gravity.CENTER_HORIZONTAL
            );

        buttonParams.bottomMargin = 25;

        root.addView(backButton, buttonParams);

        setContentView(root);

        // Print ke baad current Admin Panel par hi rahna hai.
        backButton.setOnClickListener(v -> {
            printReturnPending = false;
            backButton.setVisibility(View.GONE);
        });

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);

        webView.addJavascriptInterface(new Object() {

            @JavascriptInterface
            public void printBill() {
                runOnUiThread(() -> startPrint());
            }

        }, "AndroidPrint");

        webView.setWebViewClient(new WebViewClient() {

            @Override
            public boolean shouldOverrideUrlLoading(
                WebView view,
                WebResourceRequest request
            ) {
                String url = request.getUrl().toString();

                if (url.startsWith(
                    "https://real-home-service.vercel.app/"
                )) {
                    return false;
                }

                startActivity(
                    new Intent(
                        Intent.ACTION_VIEW,
                        Uri.parse(url)
                    )
                );

                return true;
            }

            @Override
            public void onPageFinished(
                WebView view,
                String url
            ) {
                super.onPageFinished(view, url);

                view.evaluateJavascript(
                    "(function() {" +
                    "window.print = function() {" +
                    "if (window.AndroidPrint) {" +
                    "window.AndroidPrint.printBill();" +
                    "}" +
                    "};" +
                    "})();",
                    null
                );
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {

            @Override
            public boolean onShowFileChooser(
                WebView view,
                ValueCallback<Uri[]> callback,
                FileChooserParams fileChooserParams
            ) {

                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }

                filePathCallback = callback;

                try {
                    Intent intent =
                        fileChooserParams.createIntent();

                    intent.putExtra(
                        Intent.EXTRA_ALLOW_MULTIPLE,
                        true
                    );

                    startActivityForResult(
                        Intent.createChooser(
                            intent,
                            "Select photos"
                        ),
                        FILE_CHOOSER_REQUEST_CODE
                    );

                    return true;

                } catch (Exception e) {
                    filePathCallback = null;
                    return false;
                }
            }
        });

        webView.loadUrl(BuildConfig.START_URL);
    }

    private void startPrint() {

        if (webView == null || isPrinting) return;

        try {

            PrintManager printManager =
                (PrintManager) getSystemService(
                    Context.PRINT_SERVICE
                );

            String jobName = "Real Home Service Bill";

            PrintDocumentAdapter printAdapter =
                webView.createPrintDocumentAdapter(jobName);

            isPrinting = true;

            if (isAdminApp()) {
                printReturnPending = true;
                backButton.setVisibility(View.VISIBLE);
            }

            printManager.print(
                jobName,
                printAdapter,
                null
            );

        } catch (Exception e) {

            isPrinting = false;
            printReturnPending = false;

            if (backButton != null) {
                backButton.setVisibility(View.GONE);
            }

            e.printStackTrace();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();

        if (printReturnPending && backButton != null) {
            backButton.setVisibility(View.VISIBLE);
        }

        isPrinting = false;
    }

    @Override
    protected void onActivityResult(
        int requestCode,
        int resultCode,
        Intent data
    ) {
        super.onActivityResult(
            requestCode,
            resultCode,
            data
        );

        if (requestCode == FILE_CHOOSER_REQUEST_CODE) {

            Uri[] results = null;

            if (resultCode == Activity.RESULT_OK &&
                data != null) {

                ClipData clipData = data.getClipData();

                if (clipData != null) {

                    ArrayList<Uri> selectedUris =
                        new ArrayList<>();

                    for (int i = 0;
                         i < clipData.getItemCount();
                         i++) {

                        selectedUris.add(
                            clipData.getItemAt(i).getUri()
                        );
                    }

                    results = selectedUris.toArray(
                        new Uri[0]
                    );

                } else if (data.getData() != null) {

                    results = new Uri[] {
                        data.getData()
                    };
                }
            }

            if (filePathCallback != null) {

                filePathCallback.onReceiveValue(results);
                filePathCallback = null;
            }
        }
    }

    @Override
    public void onBackPressed() {

        // Print preview se Admin Panel par wapas aane ke baad
        // Android Back dabane par page history change nahi hogi.
        if (isAdminApp() && printReturnPending) {

            printReturnPending = false;

            if (backButton != null) {
                backButton.setVisibility(View.GONE);
            }

            return;
        }

        if (webView != null && webView.canGoBack()) {

            WebBackForwardList history =
                webView.copyBackForwardList();

            int index = history.getCurrentIndex();

            if (isAdminApp() && index > 0) {

                String previousUrl =
                    history.getItemAtIndex(index - 1).getUrl();

                if (previousUrl != null &&
                    previousUrl.contains("/admin/login")) {

                    // Login page par wapas jaane se roko.
                    return;
                }
            }

            webView.goBack();
        }
    }

    @Override
    protected void onDestroy() {

        if (filePathCallback != null) {
            filePathCallback.onReceiveValue(null);
            filePathCallback = null;
        }

        if (webView != null) {
            webView.destroy();
            webView = null;
        }

        super.onDestroy();
    }
}
