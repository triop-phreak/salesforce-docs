---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c90315e6c332a26209d1546baec5a0523631345d34f34a698617f8d721c5c8e
title: Integrate the iOS SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_integrate_ios/mc_next_integrate_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ee5e0078f8613076988a430ae25ebe015b0650a5c7a98aea72b0831e3165721
products:
  - Marketing Cloud Engagement
---
# Integrate the iOS SDK

Integrate the Mobile App Messaging SDK into your iOS app to enable push notifications, in-app messages, and other messaging features.

## Prerequisites

Before you integrate the SDK, [configure Apple Push Notification service (APNs) and obtain the necessary security credentials](https://developer.salesforce.com/docs/marketing/before-you-begin/engagement_sdk_guides_before_you_begin_prereqs.md#configure-apple-push-notification-service-for-ios).

## Install SDK Dependencies

Choose an installation method based on your project setup:

- [Install with CocoaPods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_cocoapods.md)
- [Install with Swift Package Manager](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_spm.md)
- [Install Manually](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_manual.md)

## Prepare Your App for iOS 27

To build and run your app on iOS 27, update your Xcode project settings and app lifecycle code.

**note:** Your SDK integration code stays the same for iOS 27. These updates come from requirements in iOS 27 and Xcode 27, not from the Mobile App Messaging SDK.

1. **Adopt the UIScene lifecycle.** iOS 27 requires the scene-based lifecycle, and apps that don't adopt it fail to build. If your app uses only `AppDelegate`, keep SDK initialization in `AppDelegate`, and add a `SceneDelegate` class. Move only the window and root view controller setup into `scene(_:willConnectTo:options:)`. In `Info.plist`, add a `UIApplicationSceneManifest` entry that points to your `SceneDelegate` class. In `AppDelegate`, add `application(_:configurationForConnecting:options:)`, and return a `UISceneConfiguration` that references the scene delegate.

2. **Raise the deployment target.** Xcode 27 and later don't support iOS deployment targets earlier than 15.0. Set `IPHONEOS_DEPLOYMENT_TARGET` to 15.0 or later on the app target and on any Notification Service or Content extensions.

3. **Remove outdated `UIRequiredDeviceCapabilities` values.** Older Xcode templates added `armv7` or `armv7s` to this key. All devices that run iOS 15 and later are arm64 only, so these values prevent your app from installing on current devices. Replace the values with `arm64`, or remove the key.

4. **Align the CocoaPods deployment target.** If you use CocoaPods and your `Podfile` declares `platform :ios, '12.0'` or any version earlier than 15.0, raise that value. Or add a `post_install` hook that sets the `IPHONEOS_DEPLOYMENT_TARGET` of each pod target to match the app. Otherwise, Xcode shows "deployment target overrides" warnings, and simulator builds for iOS 27 reject the pod frameworks.

5. **Clean and rebuild.** After you make these changes, in Xcode, select **Product > Clean Build Folder** (Cmd+Shift+K). If Xcode still shows outdated deployment target warnings, delete the project's DerivedData folder. Xcode caches parsed build settings and can show the previous values until you clear the cache.

## Configure the SDK

After you install the SDK dependencies, [configure the iOS SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios_configure.md) in your app.

## Next Steps

After you integrate and configure the SDK, add support for rich notifications and delivery tracking by [integrating the iOS Extension SDK](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_ios_extension/mc_next_integrate_ios_extension.md).
