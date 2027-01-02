---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e1dd16ec1fee15aceb1c5afe28b4978a41e8503cdead9b68630b439111220c0
title: Android Sample Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/sample-apps-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/sample-apps-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c77e5d694bba364676ae4e8615834c0a16cbf757ca97df39b90c11ae92636a2
products:
  - Mobile App
---
# Android Sample Apps

Use native, hybrid, and template sample apps to speed up development.

## Native

Find these samples in the `NativeSampleApps` directory of the [SalesforceMobileSDK-Android/native](https://github.com/forcedotcom/SalesforceMobileSDK-Android/tree/v9.0.0/native) repo.

- **RestExplorer** demonstrates the OAuth and REST API functions of Mobile SDK. It’s also useful for investigating REST API actions from a tablet.

## Hybrid

Find these samples in the `HybridSampleApps` directory of the [SalesforceMobileSDK-Android/hybrid](https://github.com/forcedotcom/SalesforceMobileSDK-Android/tree/v9.0.0/hybrid) repo.

- **AccountEditor**: Demonstrates how to synchronize offline data using the `mobilesync.js` library.
- **MobileSyncExplorerHybrid**: Demonstrates how to synchronize offline data using the Mobile Sync plugin.

## Template Apps

You can use template apps with `forcedroid create` or `forcedroid createwithtemplate` to spawn Mobile SDK “starter” apps. Find these samples in the [github.com/forcedotcom/SalesforceMobileSDK-Templates](https://github.com/forcedotcom/SalesforceMobileSDK-Templates) repo.

- Used by forcedroid create

  - :
    - **AndroidNativeKotlinTemplate**: Standard Android native template, written in Kotlin. Default app type for the `forcedroid create` command. When `forcedroid create` prompts for app type, press `Return` or enter `native_kotlin`.
    - **AndroidNativeTemplate**: Standard Android native template, written in Java. When `forcedroid create` prompts for app type, enter `native`.

- For use with forcedroid createwithtemplate

  - :
    - **AndroidIDPTemplate**: Demonstrates how to set up an identity provider in an Android app. When `forcedroid createwithtemplate` prompts for the repo URI, enter `AndroidIDPTemplate`.
    - **MobileSyncExplorerKotlinTemplate**: Provides a comprehensive example of Mobile Sync usage. When `forcedroid createwithtemplate` prompts for the repo URI, enter `MobileSyncExplorerKotlinTemplate`.
    - **AndroidNativeLoginTemplate**: Demonstrates how to set up native login. When `forcedroid createwithtemplate` prompts for the repo URI, enter `AndroidNativeLoginTemplate`.
