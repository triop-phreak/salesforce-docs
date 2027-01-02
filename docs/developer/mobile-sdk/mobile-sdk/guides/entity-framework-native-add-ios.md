---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d1bcec68485f2230e71188dfb5ee52dace5ef40f018130f83927dc760afcc3f
title: Adding Mobile Sync to Existing iOS Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-native-add-ios.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-add-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa66658c46467410a89d8011ff5dbd6f30fa3980173892f6a4326a606de2cadd
products:
  - Mobile App
---
# Adding Mobile Sync to Existing iOS Apps

You can easily upgrade existing iOS projects to support Mobile Sync: Just use forceios to create a new project, then add in your assets. However, if you’d like to know the steps for upgrading older Mobile Sync apps to Mobile SDK 6.0 or later, you’re in the right place.

In Mobile SDK 4.0, Mobile Sync moved out of Mobile SDK core into its own library. Mobile Sync relies on SmartStore, so forceios automatically adds SmartStore to your project. In addition, native iOS projects in Mobile SDK 6.0 and later require a `MobileSyncSDKManager` object to initialize the app.

Instead of making the updates piece by piece, we recommend that you create a new native project, then copy your assets into that project. You can create the new shell project either manually using template source files, or with forceios. To create the project manually, see [Creating an iOS Swift Project Manually](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/ios-new-native-project-manual.md).

The native template app uses the `MobileSyncSDKManager` class by default and imports the correct libraries for you, plus many other updates. See [https://github.com/forcedotcom/SalesforceMobileSDK-Templates/blob/master/iOSNativeTemplate/iOSNativeTemplate/AppDelegate.m](https://github.com/forcedotcom/SalesforceMobileSDK-Templates/blob/master/iOSNativeTemplate/iOSNativeTemplate/AppDelegate.m)
