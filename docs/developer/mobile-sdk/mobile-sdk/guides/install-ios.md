---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee914ddc2852bec70986e97ccd10bcefb858c71fd91050af0ca0072a775f090e
title: iOS Preparation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/install-ios.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/install-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e22c7986f14b78d09799d6ad16a24171de0104553bdcbc4f237e3013eaa4aa17
products:
  - Mobile App
---
# iOS Preparation

To create Mobile SDK apps for iOS, you must install the necessary Apple software. If you plan to use forceios, you also install CocoaPods.

In Mobile SDK 4.0 and later, the forceios script uses CocoaPods to import Mobile SDK modules. Apps created with forceios run in a CocoaPod-driven workspace. The CocoaPods utility enhances debugging by making Mobile SDK source code available in your workspace. Also, with CocoaPods, updating to a new Mobile SDK version is painless. You merely update the podfile and then run `pod update` in a terminal window.

Follow these instructions to make sure you’re fully prepared for Mobile SDK development on iOS.

- Regardless of the type of iOS app you’re developing, make sure that you’re up to speed with the iOS native requirements listed at [iOS Basic Requirements](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-requirements.md).
- (Optional) To use forceios:

  - To install forceios, see [Mobile SDK npm Packages](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/install-npmjs.md).
  - Forceios requires you to install CocoaPods. See _Getting Started_ at [guides.cocoapods.org](https://guides.cocoapods.org).

**note:** The forceios npm utility is provided as an optional convenience. CocoaPods, node.js, and npm are required for forceios but are not required for Mobile SDK iOS development. To learn how to create Mobile SDK iOS native projects without forceios, see [Creating an iOS Swift Project Manually](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-new-native-project-manual.md).

**See Also**

- [Use CocoaPods with Mobile SDK](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-cocoapods.md)
- [Refreshing Mobile SDK Pods](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-pods-refresh.md)
