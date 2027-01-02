---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f464adbd12901bf5282e5fe68210bb33874720c6761be61bb8dcd55f66f8b4ea
title: Supported Versions of Tools and Components for Mobile SDK 14.0
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/reference-current-versions.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-current-versions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb7db552821460d0b39cbb0da09fb437403e001c27a68fcbb7fa759ad2fab81b
products:
  - Mobile App
---
# Supported Versions of Tools and Components for Mobile SDK 14.0

## All Platforms

| Tool or Component      | Supported Version  | Installation Details                           |
| ---------------------- | ------------------ | ---------------------------------------------- |
| Node.js                | 22.0 to latest LTS | Install from [nodejs.org](https://nodejs.org/) |
| npm                    | 10.0 to latest     | Installed by Node.js                           |
| shelljs                | 0.8.5              | Installed by Node.js                           |
| SQLite                 | 3.49.2             | Installed by Mobile SDK                        |
| SQLCipher              | 4.17.0             | Installed by Mobile SDK                        |
| Full Text Search (FTS) | FTS5               | Installed by Mobile SDK                        |

## iOS

| Tool or Component     | Supported Version          | Installation Details                                                  |
| --------------------- | -------------------------- | --------------------------------------------------------------------- |
| Xcode                 | 16 or later                | Install from the Mac App Store                                        |
| iOS Deployment Target | 18                         | Installed by Xcode                                                    |
| iOS Base SDK          | 18                         | Installed by Xcode                                                    |
| CocoaPods             | 1.8 to no declared maximum | Install from [cocoapods.org](https://www.cocoapods.org/)              |
| forceios              | 14.0                       | At a command line or Terminal prompt, type: `npm install -g forceios` |

## Android

| Tool or Component      | Supported Version                                                  | Installation Details                                                                |
| ---------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| Java JDK               | 17                                                                 | Install from [oracle.com](https://www.oracle.com/)                                  |
| Android Studio         | Latest                                                             | Install from [developer.android.com/studio/](https://developer.android.com/studio/) |
| Gradle                 | 9.4.1                                                              | Installed by Android Studio                                                         |
| Android Gradle Plugin  | 9.1.1                                                              | Installed by Android Studio                                                         |
| Android SDK minApi     | Android 12 (API 31) or later                                       | Install through the Android SDK Manager in Android Studio                           |
| Android SDK compileSdk | API 36 or later                                                    | Install through the Android SDK Manager in Android Studio                           |
| Android SDK targetSdk  | App-defined. Mobile SDK 14.0 templates target Android 17 (API 37). | Install through the Android SDK Manager in Android Studio                           |
| OkHttp                 | 5.3.2                                                              | Installed by Mobile SDK                                                             |
| forcedroid             | 14.0                                                               | At a command line or Terminal prompt, type: `npm install -g forcedroid`             |

## Hybrid

| Tool or Component                           | Supported Version                                                                                     | Installation Details                                                 |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Cordova                                     | 15.0.0 (for Android), 8.1.0 (for iOS)                                                                 | Install from [cordova.apache.org](https://cordova.apache.org/)       |
| Cordova command line                        | 13.0.0                                                                                                | At a command line or Terminal prompt, type: `npm install -g cordova` |
| Default Android SDK version for hybrid apps | Minimum is Android 12 (API 31). Templates target Android 17 (API 37). Compile SDK is API 36 or later. | Install through the Android SDK Manager in Android Studio            |

## React Native

| Tool or Component | Supported Version | Installation Details                                                    |
| ----------------- | ----------------- | ----------------------------------------------------------------------- |
| React Native      | 0.86.0            | Installed by Mobile SDK                                                 |
| React             | 19.2.3            | Installed by Mobile SDK                                                 |
| forcereact        | 14.0              | At a command line or Terminal prompt, type: `npm install -g forcereact` |
