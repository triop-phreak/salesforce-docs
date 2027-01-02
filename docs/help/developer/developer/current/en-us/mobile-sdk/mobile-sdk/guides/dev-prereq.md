---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84fb770564e7038c8b7e0ad89e516f6a1a908f5e1ef2e6cb74c8143fb31b8f88
title: Development Prerequisites for iOS and Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/dev-prereq.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/dev-prereq.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29a12b84742e1c3f8d6e3874876176c8e1527ad94a2e1f9f758c158add9ae748
products:
  - Mobile App
---
# Development Prerequisites for iOS and Android

We recommend some background knowledge and system setup before you begin building Mobile SDK apps.

It’s helpful to have some experience with Salesforce Platform. Familiarity with OAuth, login and passcode flows, and Salesforce external client apps or connected apps is essential to designing and debugging Mobile SDK apps. See [Authentication, Security, and Identity in Mobile Apps](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/intro-oauth.md).



## General Requirements (for All Platforms and Environments)

The following software is required for all Mobile SDK development.

- A Salesforce [Developer Edition organization](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/dev-de.md) with an [external client app or connected app](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/eca-create.md).

## iOS Native Requirements

- iOS SDK:
  - Deployment target: iOS 16
  - Base SDK: iOS 17
- Xcode version: 15 or later. (We recommend the latest version.)

## Android Native Requirements

- Java JDK 17 or later—[www.oracle.com/downloads](http://www.oracle.com/downloads/).
- Latest version of Android Studio —[developer.android.com/sdk](http://developer.android.com/sdk/).
- Android SDK, including all APIs in the following range:
  - Minimum API: Android Oreo (API 26)
  - Target API: Android 14 (API 34)
- Android SDK Tools
- Android Virtual Device (AVD)


## Hybrid Requirements

- For each mobile platform you support, all native requirements except for forceios and forcedroid npm packages.
- Cordova CLI 12.0.1 for Android, 7.1.0 for iOS.
- Forcehybrid npm package, version 11.1.
- Proficiency in HTML5 and JavaScript languages.
- For hybrid remote applications:
  - A Salesforce organization that has Visualforce.
  - A Visualforce start page.

## React Native Requirements

- For each mobile platform you support, all native requirements except for forceios and forcedroid npm packages.
- Forcereact npm package, version 11.1.
- Proficiency in JavaScript ([ES2015](https://babeljs.io/learn-es2015/)).
