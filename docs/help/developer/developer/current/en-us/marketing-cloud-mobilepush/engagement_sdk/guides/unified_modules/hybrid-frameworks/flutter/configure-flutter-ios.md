---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d6c208ac18b169a54d4236559009b2755cc62dfb0457e2916af63abc9a86fd2
title: Configure Flutter for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/configure-flutter-ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db92807a6fcba089f17021fa2890f9c71f3c00f3ec0349462b3f74eb69d432f7
products:
  - Marketing Cloud Engagement
---
# Configure Flutter for iOS

After you install the unified Flutter plugin packages, finish setting up your iOS development environment.

## Choose How to Install the iOS SDKs

Each `sfmc_*` plugin depends on the Marketing Cloud iOS SDKs. Flutter can install these SDKs with CocoaPods or with Swift Package Manager (SPM).

- **CocoaPods** is the default. Use it if your app already uses CocoaPods, or if you aren't sure which method to choose.
- **Swift Package Manager** is Apple's dependency manager, built into Xcode. With SPM, the plugins don't need CocoaPods, a `Podfile`, or `pod install`. SPM is available starting with the version 2 packages listed in [Install with Swift Package Manager](#install-with-swift-package-manager).

Both methods install the same SDK versions and use the same app code.

**important:** Use one method per app. Don't add the same SDK both ways, for example, the plugins through SPM and `pod 'MarketingCloudSDK'` in your `Podfile`. Linking the SDK twice causes build or runtime errors.

## Install with CocoaPods

Run `flutter pub get` from the project root first. This command generates `.flutter-plugins` and `.flutter-plugins-dependencies`, which CocoaPods needs to resolve plugin symlinks.

```
flutter pub get
```

### Pods for Version 2

**note:** The version 12 native SDK pods, including `SFInboxFeatureSDK`, are hosted in the Marketing Cloud CocoaPods specs repository. Add the Marketing Cloud `source` line to the top of your `ios/Podfile` so that CocoaPods can resolve the SDK.

```
source 'https://github.com/salesforce-marketingcloud/cocoapods-specs.git'
source 'https://cdn.cocoapods.org/'
```

From your app's `ios` directory, install CocoaPods dependencies.

```
cd ios && pod install --repo-update
```

### Pods for Version 1

From your app's `ios` directory, install CocoaPods dependencies.

```
cd ios && pod install
```

## Install with Swift Package Manager

SPM support is built into Flutter but is turned off by default. When you turn it on, Flutter adds the plugins to your Xcode project as Swift packages, and Xcode downloads the Marketing Cloud iOS SDKs from `https://github.com/salesforce-marketingcloud/`. You don't need to run `pod install` or add the Marketing Cloud CocoaPods specs repository. For the Swift package versions, see [Swift Package Versions for Version 2](#swift-package-versions-for-version-2).

Before you begin, make sure that you have:

- Flutter 3.24 or later and Xcode 15 or later.
- These plugin versions or later:
  - `sfmc_marketingcloudsdk` 2.0.1
  - `sfmc_core`, `sfmc_push`, `sfmc_iam`, and `sfmc_mobileappmessaging` 1.2.1
  - `sfmc_inbox` 1.0.1, if your app uses inbox messages

1. Turn on SPM. We recommend turning it on for this app only. Add this setting under the existing `flutter:` section of your app's `pubspec.yaml`. The setting is saved with your project, so your team and your CI builds also use SPM.

   ```
flutter:
     config:
       enable-swift-package-manager: true
```

   To turn on SPM for all Flutter projects on your computer instead, run this command.

   ```
flutter config --enable-swift-package-manager
```

2. Fetch the packages, and then build and run the app.

   ```
flutter pub get
   flutter run
```

3. If your app has a Notification Service or Notification Content extension, add the `MCExtensionSDK` library from the `extension-sdk-ios` Swift package (`https://github.com/salesforce-marketingcloud/extension-sdk-ios`) to each extension target in Xcode. Flutter doesn't manage extension targets, so don't use the `MarketingCloud-ExtensionSDK` pod for them. The steps are the same as for native iOS apps. For more information, see [Integrate the Extension SDK with Swift Package Manager](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_ios_extension/mc_engagement_integrate_ios_extension_configure_service.md#integrate-the-extension-sdk-with-swift-package-manager).

### Move an Existing CocoaPods App to Swift Package Manager

Moving to SPM is optional. Marketing Cloud continues to support CocoaPods through the Marketing Cloud CocoaPods specs repository. If your app still uses CocoaPods for other plugins, you can keep the Marketing Cloud SDKs on CocoaPods too.

1. Make sure that your app meets the prerequisites in [Install with Swift Package Manager](#install-with-swift-package-manager), and then turn on SPM.
2. If none of your other plugins need CocoaPods, remove the CocoaPods setup. If other plugins still use CocoaPods, keep your `Podfile`, but remove any Marketing Cloud pods from it so that the SDK isn't linked twice.

   ```
cd ios
   pod deintegrate
   rm -rf Podfile Podfile.lock Pods
   cd ..
```

3. If your notification extensions use the `MarketingCloud-ExtensionSDK` pod, replace it with the `MCExtensionSDK` Swift package, as described in step 3 of [Install with Swift Package Manager](#install-with-swift-package-manager).
4. Clean and rebuild the app.

   ```
flutter clean
   flutter pub get
   flutter run
```

## Configure APNs

Set up APNs in your Apple Developer account and upload credentials in Marketing Cloud Engagement setup.

You can use either:

- APNs authentication key (`.p8`)
- APNs certificate (`.p12`)

## Configure SDK in App Startup

Configure the SDK in your `AppDelegate.swift` using the multi-module ConfigBuilder pattern.

### SDK Configuration for Version 2

In version 2, inbox is a standalone feature module. If your app uses inbox messages, add an inbox feature configuration with `InboxFeatureConfigBuilder`, and don't call `setInboxEnabled` or `setMarkMessageReadOnInboxNotificationOpen` on `MarketingCloudSdkConfigBuilder`.

```
import SFMCSDK
import MarketingCloudSDK
import InboxFeatureSDK

var configBuilder = ConfigBuilder()

if let appEndpoint = URL(string: appEndpointURL) {
    let engagementConfig = MarketingCloudSdkConfigBuilder(appId: appID)
        .setAccessToken(accessToken)
        .setMarketingCloudServerUrl(appEndpoint)
        .setMid(mid)
        .build()
    configBuilder = configBuilder.setEngagement(config: engagementConfig)
}

let inboxConfig = InboxFeatureConfigBuilder()
    .setMarkMessageReadOnInboxNotificationOpen(true)
    .setUnreadMessageBadgeEnabled(true)
    .build()
configBuilder = configBuilder.setInboxFeature(config: inboxConfig)

// Configure push and in-app messaging as needed.

SFMCSdk.initializeSdk(configBuilder.build()) { status in
    // Inspect the ModuleInitStatus for each module, including .inboxFeature
}
```

If you enable the SDK-managed unread inbox badge with `setUnreadMessageBadgeEnabled(true)`, call `setApplicationControlsBadging(false)` on `PushFeatureConfigBuilder` so that the SDK can update the app badge.

### SDK Configuration for Version 1

In version 1, enable inbox by calling `setInboxEnabled(true)` on `MarketingCloudSdkConfigBuilder`.

### SDK Configuration for All Versions

For detailed SDK configurations, see:

- Marketing Cloud Next: [Configure the iOS SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_ios/mc_next_integrate_ios_configure.md)
- Marketing Cloud Engagement: [Configure the iOS SDK](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_ios/mc_engagement_integrate_ios_configure.md)

## Enable Push Capabilities

In Xcode, enable:

- Push Notifications
- Background Modes with Remote Notifications

For more information, see:

- Marketing Cloud Next: [Enable Push Notifications](https://developer.salesforce.com/docs/mc_next/mc_next_push_notifications/mc_next_push_notifications_ios_enable.md)
- Marketing Cloud Engagement: [Enable Push Notifications](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_push_notifications/mc_engagement_push_notifications_ios_enable.md)

## iOS SDK Versions

### CocoaPods Versions for Version 2

| iOS Pod                      | Version   |
| ---------------------------- | --------- |
| `MarketingCloud-SFMCSdk`     | ~> 5.0.0  |
| `MarketingCloudSDK`          | ~> 12.0.0 |
| `SFPushFeatureSDK`           | ~> 3.0.0  |
| `SFInAppMessagingFeatureSDK` | ~> 2.0.0  |
| `SFInboxFeatureSDK`          | ~> 1.0.0  |
| `SFMobileAppMessagingSDK`    | ~> 3.0.0  |

### Swift Package Versions for Version 2

If you install with SPM, Xcode downloads these packages from `https://github.com/salesforce-marketingcloud/`. Xcode resolves each package up to, but not including, the next minor version.

| Swift Package           | Version |
| ----------------------- | ------- |
| `sfmc-sdk-ios`          | 5.0.0   |
| `MarketingCloudSDK-iOS` | 12.0.0  |
| `push-feature-sdk-ios`  | 3.0.0   |
| `iam-feature-sdk-ios`   | 2.0.0   |
| `inbox-feature-sdk-ios` | 1.0.0   |
| `mam-core-sdk-ios`      | 3.0.0   |

### iOS SDK Versions for Version 1

| iOS Pod                      | Version         |
| ---------------------------- | --------------- |
| `MarketingCloud-SFMCSdk`     | 4.0.0 or later  |
| `MarketingCloudSDK`          | 11.0.0 or later |
| `SFPushFeatureSDK`           | 2.0.0 or later  |
| `SFInAppMessagingFeatureSDK` | 1.0.0 or later  |
| `SFMobileAppMessagingSDK`    | 2.0.0 or later  |
