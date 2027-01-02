---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99cb9492c31c1643a7c59c576775a21998fa7f00bd561784c120a7b77a566b89
title: Integrate the SDK for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_integrate_ios/mc_engagement_integrate_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a78eeaf96dca56acb5a7731695f9f8bef4187607db8a95e48afd7af0c7904c93
products:
  - Marketing Cloud Engagement
---
# Integrate the SDK for iOS

Integrate the Salesforce Engagement SDK into your iOS app to enable push notifications and user engagement features.

## Prerequisites

Before you integrate the SDK, complete these prerequisites:

- Install Xcode 12 or later
- [Configure your app in Marketing Cloud Engagement](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_mce_configure.md) and obtain the `App ID`, `Access Token`, `App Endpoint`, and `MID` values

## Integration Steps

Follow these steps to integrate the SDK into your iOS app.

1. Install the dependencies for the SDK. Choose one of these methods for managing the dependencies:
   - [Install with CocoaPods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_cocoapods.md)
   - [Install with Swift Package Manager](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_spm.md)
   - [Install Manually](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_manual.md)
2. [Configure the SDK in your app](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_integrate_ios_configure.md).

## Prepare Your App for iOS 27

To build and run your app on iOS 27, update your Xcode project settings and app lifecycle code.

**note:** Your SDK integration code stays the same for iOS 27. These updates come from requirements in iOS 27 and Xcode 27, not from the Salesforce Engagement SDK.

1. **Adopt the UIScene lifecycle.** iOS 27 requires the scene-based lifecycle, and apps that don't adopt it fail to build. If your app uses only `AppDelegate`, keep SDK initialization in `AppDelegate`, and add a `SceneDelegate` class. Move only the window and root view controller setup into `scene(_:willConnectTo:options:)`. In `Info.plist`, add a `UIApplicationSceneManifest` entry that points to your `SceneDelegate` class. In `AppDelegate`, add `application(_:configurationForConnecting:options:)`, and return a `UISceneConfiguration` that references the scene delegate.
2. **Raise the deployment target.** Xcode 27 and later don't support iOS deployment targets earlier than 15.0. Set `IPHONEOS_DEPLOYMENT_TARGET` to 15.0 or later on the app target and on any Notification Service or Content extensions.
3. **Remove outdated `UIRequiredDeviceCapabilities` values.** Older Xcode templates added `armv7` or `armv7s` to this key. All devices that run iOS 15 and later are arm64 only, so these values prevent your app from installing on current devices. Replace the values with `arm64`, or remove the key.
4. **Align the CocoaPods deployment target.** If you use CocoaPods and your `Podfile` declares `platform :ios, '12.0'` or any version earlier than 15.0, raise that value. Or add a `post_install` hook that sets the `IPHONEOS_DEPLOYMENT_TARGET` of each pod target to match the app. Otherwise, Xcode shows "deployment target overrides" warnings, and simulator builds for iOS 27 reject the pod frameworks.
5. **Clean and rebuild.** After you make these changes, in Xcode, select **Product > Clean Build Folder** (Cmd+Shift+K). If Xcode still shows outdated deployment target warnings, delete the project's DerivedData folder. Xcode caches parsed build settings and can show the previous values until you clear the cache.

## Additional Configuration

After you complete the basic integration, configure these additional features:

- Add a [privacy manifest](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_privacy_manifest.md) to your app to comply with the requirements of the App Store.
- If your app uses [iOS Data Protection](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/engagement_sdk_guide_integrate_ios_data_protection.md), understand how it affects the SDK.
