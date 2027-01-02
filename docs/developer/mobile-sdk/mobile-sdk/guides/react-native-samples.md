---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f96d868adb9a038a3c4f885269733222083fe93076223c60297a04089c30f328
title: Mobile SDK Sample App Using React Native
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/react-native-samples.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/react-native-samples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a24f782993e1ee9b203ee9ec56672668e36044ab713774d08ead02f416b4bc52
products:
  - Mobile App
---
# Mobile SDK Sample App Using React Native

The best way to get up-to-speed on React Native in Mobile SDK is to study the sample code.

Mobile SDK provides four implementations of the MobileSyncExplorer application, including a React Native version. To use MobileSyncExplorerReactNative, follow the instructions in the [MobileSyncExplorerReactNative README.md](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/tree/v14.0.0/MobileSyncExplorerReactNative/README.md) file.

Here are a few notes about the MobileSyncExplorerReactNative files.

## Key Folder and Files

| Path                | Description                                                                 |
| ------------------- | --------------------------------------------------------------------------- |
| `README.md`         | Instructions to get started                                                 |
| `installandroid.js` | Use this script to install the Android sample. See `README.md` for details. |
| `installios.js`     | Use this script to install the iOS sample. See `README.md` for details.     |
| `ios`               | The iOS application                                                         |
| `android`           | The Android application                                                     |
| `src`               | The TypeScript source files for the application                             |
| `index.js`          | App start page                                                              |

## React Components

| File                    | Component                     | Description                                                                      |
| ----------------------- | ----------------------------- | -------------------------------------------------------------------------------- |
| `src/events.ts`         |                               | Event model                                                                      |
| `src/App.tsx`           | MobileSyncExplorerReactNative | Root component (the entire application) (iOS and Android)                        |
| `src/SearchScreen.tsx`  | SearchScreen                  | Search screen (iOS and Android)                                                  |
| `src/ContactScreen.tsx` | ContactScreen                 | Used for viewing and editing a single contact (iOS and Android)                  |
| `src/ContactCell.tsx`   | ContactCell                   | A single row in the list of results in the search screen (iOS and Android)       |
| `src/ContactBadge.tsx`  | ContactBadge                  | Colored circle with initials used in the search results screen (iOS and Android) |
| `src/Field.tsx`         | Field                         | A field name and value used in the contact screen (iOS and Android)              |
| `src/StoreMgr.ts`       | StoreMgr                      | Interacts with SmartStore and the server (via Mobile Sync).                      |
| `src/NavImgButton.tsx`  | NavImgButton                  | Navigation Bar button                                                            |

## Platform-Specific Native Projects

| File       | Description            |
| ---------- | ---------------------- |
| `android/` | Android native project |
| `ios/`     | iOS native project     |

**note:** Most components are shared between iOS and Android. However, some components are platform-specific.
