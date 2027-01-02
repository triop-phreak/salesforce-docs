---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f4d4e6348b84dbf888fc1b1d140649fcc8472db04d8355baed0c50b545dd9db
title: Hybrid Apps Quick Start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/dev-hybrid-apps.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/dev-hybrid-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 935dd31e7508edc7fe35a02f9caeecb80ed0032eced5f74df54c6a8e3ba92b95
products:
  - Mobile App
---
# Hybrid Apps Quick Start

Hybrid apps give you the ease of JavaScript and HTML5 development while leveraging Salesforce Mobile SDK

**important:** In 2020, the App Store has removed `UIWebView` architecture from all app submissions in favor of `WKWebView`. As a result, Mobile SDK hybrid apps for iOS can run only on Mobile SDK 8.1 or later. See [Removing UIWebView from iOS Hybrid Apps](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-uiwebview-removal.md).

If you’re comfortable with the concept of hybrid app development, use the following steps to get going quickly.

1.  To develop Android hybrid apps for Mobile SDK 11.1, you need:

    - Cordova 12.0.1.
    - Cordova CLI 12.0.0 or later.

    - Java JDK 17 or later—[www.oracle.com/downloads](http://www.oracle.com/downloads/).
- Latest version of Android Studio —[developer.android.com/sdk](http://developer.android.com/sdk/).
- Android SDK, including all APIs in the following range:
  - Minimum API: Android Oreo (API 26)
  - Target API: Android 14 (API 34)
- Android SDK Tools
- Android Virtual Device (AVD)


2.  To develop iOS hybrid apps for Mobile SDK 11.1, you need:

    - Cordova 7.0.1.
    - Cordova CLI 12.0.0 or later.

    - Xcode version: 14 or later. (We recommend the latest version.)


    - iOS SDK:
  - Deployment target: iOS 15
  - Base SDK: iOS 16


    - CocoaPods (any version from 1.8 to no declared maximum—see [cocoapods.org](https://cocoapods.org/)).

3.  Install Mobile SDK.
    - [Android Preparation](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/install-android.md)
    - [iOS Preparation](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/install-ios.md)
4.  If you don’t already have an external client app or connected app, see [Create an External Client App or Connected App](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.md). For OAuth scopes, select `api`, `web`, and `refresh_token`.

    **note:** When specifying the Callback URL, there’s no need to use a real address. Use any value that looks like a URL, such as `myapp:///mobilesdk/oauth/done`.

5.  Create a hybrid app.
    - Follow the steps at [Create Hybrid Apps](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-ios.md). Use `hybrid_local` for the application type.
6.  Run your new app.

    - [Build and Run Your Hybrid App on Android](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-run-android.md)
    - [Build and Run Your Hybrid App On iOS](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-run-ios.md)
      .
