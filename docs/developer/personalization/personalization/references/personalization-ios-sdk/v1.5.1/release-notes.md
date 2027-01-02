---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 171416412f295b0fe0c13417d744bc7762cbf1cb3fc8235b4b8aba9f776f8b76
title: Marketing Cloud Personalization iOS SDK Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/release-notes.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb87ea4ab6c75d5da2462fa83ea63596c04eccb38011db54ecd46c19d064a242
products:
  - Salesforce Personalization
---
# Marketing Cloud Personalization iOS SDK Release Notes

## 1.5.1

_Released October 2026_

- Breaking compatibility change: Raised the minimum supported iOS version from 12.0 to 15.0 which is a breaking compatibility change. Apps that adopt SDK 1.5.1 must set their deployment target to iOS 15 or later. The SDK no longer supports deployment to iOS 12, 13, or 14. For more information, see [Apple’s SDK and system requirements](https://developer.apple.com/xcode/system-requirements/).
- Fixed handling of campaign preview and test URLs in UIKit scene and SwiftUI apps when Evergage swizzling is enabled. Your app must explicitly forward scene URLs through [Evergage(Swizzling) handleOpenURL:](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/Evergage-Swizzling.md#handleopenurl). For more information, see [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.md).
- Replaced the legacy testing and design mode alerts with alerts that are compatible with scenes. The SDK applies the selected test experience before it displays the confirmation.
- Fixed an issue where in-app campaigns didn't appear in UIKit scene and SwiftUI apps during startup or after a scene change. Messages that are waiting for the app window now appear when the window becomes available.
- When an app has multiple windows, the SDK now prefers the key window in a foreground scene to determine the orientation and status bar appearance for in-app campaigns.
- Behavioral change: The SDK now validates that every `EVGProduct` in an `EVGLineItem` has a non-nil `price` before it sends the event.
  - The SDK drops any `EVGLineItem` whose `EVGProduct` is missing a price and logs an `EVGLogLevelError` to the console that identifies the product ID.
  - For `addToCart:` and `removeFromCart:`, which take a single `EVGLineItem`, the event isn't sent if the line item is invalid.
  - For `viewCart:` and purchase:, which take an `EVGOrder` that contains line items, invalid line items are dropped. If all line items in the order are invalid, the SDK doesn't send the event.
  - Revenue-only orders, which have a `totalValue` and no `lineItems`, aren't affected.
  - Set `EVGProduct.price` before you pass a `LineItem` to any of these methods.
- Added UIKit scene lifecycle migration guidance to the documentation, including the iOS 15 minimum and SwiftUI URL forwarding. Full multi-window routing isn't included in this update.

## 1.5.0

_Released April 2026_

- Added the [`Evergage isServerConfigLoaded`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/Evergage.md#isserverconfigloaded) property to check whether server configuration is loaded and events are campaign-eligible.
- Added the [`EVGNotificationServerConfigLoaded`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/Evergage.md#isserverconfigloaded) notification to alert your app when the server configuration is ready and campaigns are active.
- Updated the [Mobile Data Campaigns Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/mobile-data-campaigns.md#register-campaign-handlers-after-server-configuration-loads) to include the recommended pattern to defer campaign handler registration until the SDK server is fully configured.
- Event capture is now gated behind [`[Evergage startWithClientConfiguration:]`](api-reference/Evergage.md#startwithclientconfiguration) to support a consent-first initialization and strengthen privacy compliance.
  - Tracking calls made before initialization are no longer recorded, ensuring no device identifiers or events are captured before user consent.
  - Lifecycle events such as App Launch, App Install, and App Upgrade are now triggered automatically when `start` is invoked.
  - Push token registration is deferred until the SDK starts. If tokens are received beforehand, the SDK automatically recovers and registers them when `start` is invoked. This approach makes sure that push notification functionality remains unaffected as long as SDK is started within the same session.

## 1.4.2

_Released March 2026_

- Resolved App Store Connect validation errors for arm64e architecture by rebuilding the project with Xcode 16 (iOS SDK 26).
- This update contains no functional changes or API modifications.

## 1.4.1

_Released September 2024_

- Added a privacy manifest file
- Removed support for iOS versions below 12 due to the latest Xcode build system requirements
- Improved detection of iOS simulators on Apple Silicon machines
- Updated documentation for Firebase key configuration

## 1.4.0

_Released August 2023_

- Added [`[EVGContext removeFromCart:]`](api-reference/EVGContext.md#removefromcart) and [`[EVGContext viewCart:]`](api-reference/EVGContext.md#viewcart)

## 1.3.3

_Released June 2023_

- OS:
  - Removed support for iOS < 11, due to latest Xcode build system
- Updated documentation:
  - Added details to [`[Evergage globalContext]`](api-reference/Evergage.md#globalcontext)
  - Added Firebase details to [Push Notifications Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/push-notifications.md) and [`[Evergage(Swizzling) setFirebaseToken:]`](api-reference/Evergage-Swizzling.md#setfirebasetoken)
  - User consent should be obtained before calling [`[Evergage startWithClientConfiguration:]`](api-reference/Evergage.md#startwithclientconfiguration)
- Push notifications:
  - Support automatically fetching token in more recent [Firebase Cloud Messaging](https://firebase.google.com/docs/cloud-messaging) versions
  - Verify user has granted notification permissions via [UNNotificationSettings](https://developer.apple.com/documentation/usernotifications/unnotificationsettings) before accepting any push tokens

## 1.3.2

_Released June 2021_

- Removed support for iOS 7 and 8. The minimum supported iOS version is now iOS 9.
- Increased robustness of the UI around In-App Message campaigns for building-against/running-on iOS 13 and newer
- ZIP distributable now contains both static and dynamic variants of new XCFramework, also supporting simulator on Apple Silicon
- Podspec requires CocoaPods version 1.10+ for XCFramework support
- Documentation updates, including the [Integration Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/integration.md)

## 1.3.1

_Released December 2019_

- Includes module maps for Swift

## 1.3.0

_Released December 2018_

- New feature: mobile push notification campaigns, supporting APNS and Firebase Messaging, see the [Push Notifications Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/push-notifications.md)
- Automatically gather time zone, to support time zone specific scheduling of push notification campaigns
- Expanded app-defined [`EVGClientConfiguration`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGClientConfigurationBlock.md) provided on [`[Evergage startWithClientConfiguration:]`](api-reference/Evergage.md#startwithclientconfiguration)
- Ability to disable most Swizzling, see [`[Evergage(Swizzling) swizzlingEnabled]`](api-reference/Evergage-Swizzling.md#swizzlingenabled)
- Support accumulating time viewed via [`[EVGContext viewCategory:]`](api-reference/EVGContext.md#viewcategory) and [`[EVGContext viewTag:]`](api-reference/EVGContext.md#viewtag), as was already done for [`[EVGContext viewItem:]`](api-reference/EVGContext.md#viewitem) and [`[EVGContext viewItemDetail:]`](api-reference/EVGContext.md#viewitemdetail)
- Support optional different action name in view APIs, via
  - [`[EVGContext viewItem:actionName:]`](api-reference/EVGContext.md#viewitemactionname)
  - [`[EVGContext viewItemDetail:actionName:]`](api-reference/EVGContext.md#viewitemdetailactionname)
  - [`[EVGContext viewCategory:actionName:]`](api-reference/EVGContext.md#viewcategoryactionname)
  - [`[EVGContext viewTag:actionName:]`](api-reference/EVGContext.md#viewtagactionname)
- Added [`[EVGItem location]`](item-references/EVGItem.md#location), [`[EVGItem rating]`](item-references/EVGItem.md#rating), [`[EVGItem numRatings]`](item-references/EVGItem.md#numratings)

## 1.2.2

_Released July 2017_

- Reduce harmless compiler warnings from using the SDK across integration styles (zip/pod ObjC/Swift).

## 1.2.1

_Released July 2017_

- Fix: After [`[Evergage reset]`](api-reference/Evergage.md#reset), the SDK needs to once again automatically fetch the initial configuration from the server
- Improved control over expiration of configurations fetched from the server
- Documentation updates

## 1.2.0

_Released May 2016_

- New feature: In-App Message campaigns
- Ability to control testing non-published campaigns via URLs, see [Testing Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/testing.md#test-urls-on-device)
- Added [`EVGContext`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/api-reference/EVGContext.md), [`[Evergage globalContext]`](api-reference/Evergage.md#globalcontext), and [`[Evergage reset]`](api-reference/Evergage.md#reset)
- Documentation updates

## 1.1.8

_Released January 2016_

- Now supports CocoaPods

## 1.1.5

_Released November 2015_

First GA public release

- Network: Queueing, connectivity monitoring
- Tracking: APIs, app lifecycle monitoring ("foreground", "background", etc)
- Mobile Data campaigns
- Mapping screens to actions, see [Tracking Guide](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/tracking.md#code-less-screen-upload-and-action-mapping)
