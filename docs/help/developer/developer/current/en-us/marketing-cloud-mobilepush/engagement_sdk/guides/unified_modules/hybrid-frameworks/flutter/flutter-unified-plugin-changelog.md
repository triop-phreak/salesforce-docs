---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06d3a64a17e78edc650bd02ba703ed2b808ff16cbce00081a5d0d22f8e94455
title: Flutter Unified Plugin Changelog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/flutter-unified-plugin-changelog.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/flutter-unified-plugin-changelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf57caf630238d38418f973d2f31407a66ad6273f766019b151cfb0818024b82
products:
  - Marketing Cloud Engagement
---
# Flutter Unified Plugin Changelog

This changelog contains information about releases of the Flutter unified plugins (`sfmc_*` packages), including package versions, native SDK compatibility, and key changes. Each release lists only the packages that changed in that release.

## Latest Release - Version 2.0.1

_Released December 11, 2026_

Version 2.0.1 adds iOS Swift Package Manager (SPM) support. Every `sfmc_*` plugin can now be installed with SPM or CocoaPods. CocoaPods remains the default and is unchanged. There are no Android changes, and the native SDK versions are the same as in version 2. For more information, see [Configure Flutter for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-ios.md).

### All iOS Plugins

- Adds Swift Package Manager support. SPM is opt-in and requires Flutter 3.24 or later and Xcode 15 or later.
- Package versions in this release: `sfmc_marketingcloudsdk` 2.0.1; `sfmc_core`, `sfmc_push`, `sfmc_iam`, and `sfmc_mobileappmessaging` 1.2.1; and `sfmc_inbox` 1.0.1.

## Version 2

_Released December 4, 2026_

Version 2 of the Flutter unified plugins is a major release built on version 12 of the native SDKs. Inbox moves out of `sfmc_marketingcloudsdk` into the new `sfmc_inbox` feature package. If your app uses inbox messages, update your inbox code when you upgrade. For more information, see [Upgrade to Flutter Version 2](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-flutter-unified-plugin-v2.md).

Version 2 uses Android `sfmcsdk` 3.3.+, `marketingcloudsdk` 12.0.+, `pushfeaturemodule` 2.1.+, `inappmessagingfeaturemodule` 1.1.+, `inboxfeaturemodule` 1.0.+, and `mobileappmessagingsdk` 1.3.+, and iOS `MarketingCloud-SFMCSdk` ~> 5.0.0, `MarketingCloudSDK` ~> 12.0.0, `SFPushFeatureSDK` ~> 3.0.0, `SFInAppMessagingFeatureSDK` ~> 2.0.0, `SFInboxFeatureSDK` ~> 1.0.0, and `SFMobileAppMessagingSDK` ~> 3.0.0.

### `sfmc_inbox` 1.0.0

- New optional feature package for inbox messages. Inbox events arrive on the `InboxModule.events` stream, and the new `InboxModule.refreshEvents` stream reports each source's refresh outcome.

### `sfmc_marketingcloudsdk` 2.0.0

- **Breaking change:** Removes the inbox APIs. Use `sfmc_inbox` instead.

### `sfmc_core`, `sfmc_push`, `sfmc_iam`, and `sfmc_mobileappmessaging` 1.2.0

- Support for version 12 of the native SDKs.

<details>
<summary>Version 1 Releases</summary>

### Version 1.1.0

_Released August 25, 2026_

Version 1.1.0 uses the same native SDK versions as version 1.0.0.

#### `sfmc_iam` 1.1.0

- Adds `IamModule.setInAppMessageDecisionHandler()` so that your app can decide whether to show each in-app message. To restore the default behavior of always showing messages, pass `null`.
- Adds the `IamModule.inAppMessageEvents` stream, which broadcasts `InAppMessageEvent` objects with an `InAppMessageEventType` of `shouldShow`, `didShow`, or `didClose`.
- Adds the `InAppMessage`, `InAppMessageMedia`, and `InAppMessageButton` models.
- Adds `IamModule.setInAppMessageFont()` and `IamModule.setStatusBarColor()` (Android only) to customize in-app messages.

#### `sfmc_marketingcloudsdk` 1.1.0

- Adds the `setSignedString()` and `getSignedString()` methods for device and contact authentication. Requires the feature to be enabled on your account.
- Adds the `enableLocation()`, `disableLocation()`, `isLocationEnabled()`, and `getLastKnownLocation()` (iOS) methods, and the `startWatchingLocation()`, `stopWatchingLocation()`, and `isWatchingLocation()` methods (iOS).
- Adds the `enableProximityMessaging()`, `disableProximityMessaging()`, and `isProximityMessagingEnabled()` methods (Android only).
- On Android, location and proximity calls now throw a `PlatformException` (`LOCATION_ERROR` or `PROXIMITY_ERROR`) when the SDK fails, instead of completing silently.
- The deprecated `getAttributes()` and `getContactKey()` methods now delegate to `sfmc_core`.

#### All Android Modules

- Adds consumer R8 and ProGuard rules so that the SDK classes that the plugins depend on aren't removed when your app's release build is shrunk or obfuscated.

### Version 1.0.0

_Released June 19, 2026_

Initial release of the Flutter unified plugins.

- `sfmc_core`: Identity, custom attributes, structured events, SDK logging, and state diagnostics.
- `sfmc_push`: Push registration, enable and disable, token retrieval, and a push token stream.
- `sfmc_iam`: In-app messaging module request and programmatic display.
- `sfmc_marketingcloudsdk`: Marketing Cloud Engagement inbox, tags, attributes, device ID, contact key, analytics, logging, registration callbacks, and inbox response listeners.
- `sfmc_mobileappmessaging`: Mobile App Messaging module request, device ID, analytics, and registration callbacks and events.

Version 1.0.0 uses Android `sfmcsdk` 3.1.+, `marketingcloudsdk` 11.0.+, `pushfeaturemodule` 2.0.+, `inappmessagingfeaturemodule` 1.0.+, and `mobileappmessagingsdk` 1.1.+, and iOS `MarketingCloud-SFMCSdk` ~> 4.0.0, `MarketingCloudSDK` ~> 11.0.0, `SFPushFeatureSDK` ~> 2.0.0, `SFInAppMessagingFeatureSDK` ~> 1.0.0, and `SFMobileAppMessagingSDK` ~> 2.0.0.

</details>
