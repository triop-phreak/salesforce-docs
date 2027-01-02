---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a1f537cc179e9e013442bdd4f7f647f9bb826347d8f1173cb3891ffb3310303
title: iOS Architecture
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/reference-ios-architecture.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/reference-ios-architecture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93da85d16974210537263dc8ba7317cb22950217116f5eb2dc3d2ea114accc72
products:
  - Mobile App
---
# iOS Architecture

Mobile SDK is essentially a single library that includes the following modules:

- `SalesforceSDKCommon`—Implements utilities and custom data types used across other iOS components.
- `SalesforceAnalytics`—Implements a logging and instrumentation framework for Mobile SDK.
- `SalesforceSDKCore`—Implements OAuth authentication, passcode, and networking.
- `SmartStore`—Mobile SDK offline secure storage solution.
- `MobileSync`—Mobile SDK offline synchronization solution.

The following iOS architectures depend on the iOS native library but are maintained in separate GitHub repos:

- [React Native](https://github.com/forcedotcom/SalesforceMobileSDK-ReactNative)—Native bridges to Mobile SDK features. For use only in React Native apps.
- [Hybrid](https://github.com/forcedotcom/SalesforceMobileSDK-iOS-Hybrid)—Defines the Mobile SDK Cordova plugin for Mobile SDK features. For use only in hybrid apps.

If you use forceios to create native apps, CocoaPods incorporates the required modules based on the app type you specify. If you create native apps with a clone of the SalesforceMobileSDK-iOS git repo, your project uses these modules as dynamic libraries.

**See Also**

- [Logging and Analytics](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/analytics-intro.md)
