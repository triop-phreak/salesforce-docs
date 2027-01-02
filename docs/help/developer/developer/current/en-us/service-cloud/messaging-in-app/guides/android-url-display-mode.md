---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3e8869cf89f936ac320c4c2c83ae997223ef0807ca77f0775aec9ebde9d1151
title: URL Display Mode for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-in-app/guides/android-url-display-mode.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-in-app/guide/android-url-display-mode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cce3d040f6ed960dc0d9743b1fb9b412681b86b3c45fabdc0b7d5fe4c50e1c89
products:
  - Digital Engagement
---
# URL Display Mode for Android

The URL Display Mode in [UIConfiguration](https://salesforce-async-messaging.github.io/messaging-in-app-android/sdk/ui/com.salesforce.android.smi.ui/-u-i-configuration/index.html) determines how a link opens when clicked by a user. You can set the SDK to open links in the default browser or in a browser within the app.

This article applies to the following implementations:

| UI SDK | Core SDK |
| :----: | :------: |
|   ✅   |          |


To open links in the default browser, set `urlDisplayMode` to `ExternalBrowser`. To open links in a browser within the app, set `urlDisplayMode` to `InlineBrowser`.

```
UrlDisplayMode.kt

enum class UrlDisplayMode {
    ExternalBrowser,
    InlineBrowser
}
```

```
UIConfiguration.kt

// The UIConfiguration flag determines how a URL opens when clicked
// The default is InlineBrowser
// For universal links that direct to another app, set it to externalBrowser.
val urlDisplayMode: UrlDisplayMode = UrlDisplayMode.InlineBrowser,
```
