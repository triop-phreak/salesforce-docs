---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19d9c97250ef46584ede9b54b96602278cd180f95c7f6bdf4e2a3f7b63861f91
title: "Android Template App: Deep Dive"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-template-deep.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-template-deep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58bcd9e43acdb7bd6c3838d37f09a0fdb6d31eea7eb335f6c2b0e997d1727256
products:
  - Mobile App
---
# Android Template App: Deep Dive

To create new Android apps, the `forcedroid create` command repurposes one of two Mobile SDK template projects. You can find both projects in the [github.com/forcedotcom/SalesforceMobileSDK-Templates](https://github.com/forcedotcom/SalesforceMobileSDK-Templates) GitHub repo.

- **AndroidNativeTemplate**: Implements a basic Mobile SDK native app using Java.
- **AndroidNativeTemplateKotlin**: Implements a basic Mobile SDK native app using Kotlin.

To create specialized templates, use the `forcedroid createwithtemplate` command.

- **AndroidIDPTemplate**: Demonstrates how to set up an identity provider in an Android app. When forcedroid createwithtemplate prompts for the repo URI, enter `AndroidIDPTemplate`.
- **MobileSyncExplorerKotlinTemplate**: Provides a comprehensive example of Mobile Sync usage. When forcedroid createwithtemplate prompts for the repo URI, enter `MobileSyncExplorerKotlinTemplate`.
- **AndroidNativeLoginTemplate**: Demonstrates how to set up native login. When forcedroid createwithtemplate prompts for the repo URI, enter `AndroidNativeLoginTemplate`.

By studying a template app, you can gain a quick understanding of native apps built with Mobile SDK for Android.

Template projects define two classes: `MainApplication` and `MainActivity`.

- The `MainApplication` class extends the Android `Application` class and calls `MobileSyncSDKManager.initNative()` in its `onCreate()` override.
- The `MainActivity` class extends the `SalesforceActivity` class.

These two classes create a running mobile app that displays a login screen and a home screen.

Despite containing only about 200 lines of code, the Mobile SDK template apps are more than just “Hello World” examples. In its main activity, it retrieves Salesforce data through REST requests and displays the results on a mobile page. You can extend these apps by adding more activities, calling other components, and doing anything else that the Android operating system, the device, and your security constraints allow.
