---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77cfd58585644c559f214190646e2896eb0730e9093ea67af11eb21ea2a87546
title: Native Android Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-requirements.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-requirements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17fe26cd77844fb5964efd7e0c7201aff54c31570b691863f5186742b6e77d0a
products:
  - Mobile App
---
# Native Android Requirements

To develop a native Android app, meet the Salesforce and Android requirements.

## Salesforce Requirements

- Salesforce Mobile SDK 14.0 or later for Android.
- A Salesforce [Developer Edition organization](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/dev-de.md) with an [external client app or connected app](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.md).
- Kotlin 2.0 or later. Mobile SDK 14.0 is built with Kotlin 2.3.20.

## Android Requirements

To install the Android development environment, go to the [Mobile SDK Trailhead project](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools?trail_id=mobile_sdk_intro) and do the following steps:

1.  [Install Common Components](https://trailhead.salesforce.com/en/content/learn/projects/mobilesdk_setup_dev_tools/mobilesdk_setup_common)
2.  [Set Up Your Android Development Environment](https://trailhead.salesforce.com/content/learn/projects/mobilesdk_setup_dev_tools/mobilesdk_setup_android)

Here’s a list of the items you install.

- Java JDK 17 or later—[www.oracle.com/downloads](http://www.oracle.com/downloads/).
- Latest version of Android Studio —[developer.android.com/sdk](http://developer.android.com/sdk/).
- Android SDK, including these API levels:
  - Minimum SDK: Android 12 (API 31) or later
  - Compile SDK: API 36 or later
  - Target SDK: choose the `targetSdk` that is appropriate for your app. Mobile SDK 14.0 templates target Android 17 (API 37).
- Android SDK Tools
- Android Virtual Device (AVD)

**tip:** - For best results, install all Android SDK versions recommended by the Android SDK Manager, and all available versions of Android SDK tools.
- On Windows, be sure to run Android Studio as administrator.

## See Also

- [”Android Studio” at developer.android.com](http://developer.android.com/studio/)
