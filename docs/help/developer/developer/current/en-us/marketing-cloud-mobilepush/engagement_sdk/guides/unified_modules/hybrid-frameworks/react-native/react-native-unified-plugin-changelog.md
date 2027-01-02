---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcf1e9b9c6db4b313e18abf3019321055872d06aa286cf5ca209b0f313ba5a8f
title: React Native Unified Plugin Changelog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/react-native/react-native-unified-plugin-changelog.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/react-native-unified-plugin-changelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f61307cf6ebb5338915e02796f0f7f39c678a38815419d78ef09db878ab9de45
products:
  - Marketing Cloud Engagement
---
# React Native Unified Plugin Changelog

This changelog contains information about releases of the React Native unified plugins (`@sfmc/react-native-*` packages), including package versions, native SDK compatibility, and key changes. Each release lists only the packages that changed in that release.

## Latest Release - Version 2

_Released December 4, 2026_

Version 2 of the React Native unified plugins is a major release built on version 12 of the native SDKs. Inbox moves to the new `@sfmc/react-native-inbox` feature package. If your app uses inbox messages, update your inbox code when you upgrade. For more information, see [Upgrade to React Native Version 2](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-react-native-unified-plugin-v2.md).

Version 2 uses Android `sfmcsdk` 3.3.+, `marketingcloudsdk` 12.0.+, `pushfeaturemodule` 2.1.+, `inappmessagingfeaturemodule` 1.1.+, `inboxfeaturemodule` 1.0.+, and `mobileappmessagingsdk` 1.3.+, and iOS `MarketingCloud-SFMCSdk` ~> 5.0.0, `MarketingCloudSDK` ~> 12.0.0, `SFPushFeatureSDK` ~> 3.0.0, `SFInAppMessagingFeatureSDK` ~> 2.0.0, `SFInboxFeatureSDK` ~> 1.0.0, and `SFMobileAppMessagingSDK` ~> 3.0.0.

### `@sfmc/react-native-inbox` 1.0.0

- New feature package for inbox messages. The inbox response event is now supported on both Android and iOS, and the new `sfmc_inbox_refresh` event reports each source's refresh outcome.

### `@sfmc/react-native-marketingcloudsdk` 2.0.0

- **Breaking change:** Removes the inbox APIs, types, and event. Use `@sfmc/react-native-inbox` instead.

### `@sfmc/react-native-push` 1.2.0

- Removes the unused `NotificationMessage` TypeScript definition. No push API returned or accepted it. If you imported it, use the types exported by the API that provides the payload.

### `@sfmc/react-native-mobileappmessaging` 1.2.0

- On iOS, reports the React Native wrapper name and version to the native Mobile App Messaging SDK.

### `@sfmc/react-native-sfmc-core` 1.2.0 and `@sfmc/react-native-iam` 1.2.0

- Support for version 12 of the native SDKs.

<details>
<summary>Version 1 Releases</summary>

### Version 1.1.0

#### `@sfmc/react-native-marketingcloudsdk` 1.1.0

- Applies a default `React` tag on the first `requestSdk()` call in each app process. To opt out, call `removeTag('React')`.
- Adds the `enableLocation()`, `disableLocation()`, and `isLocationEnabled()` methods.
- Adds the `startWatchingLocation()`, `stopWatchingLocation()`, `isWatchingLocation()`, and `getLastKnownLocation()` methods.
- Adds the `enableProximityMessaging()`, `disableProximityMessaging()`, and `isProximityMessagingEnabled()` methods (Android only).
- Adds the `setSignedString()` and `getSignedString()` methods for signed-string registration security.
- **Breaking change:** Removes the deprecated `getAttributes()` and `getContactKey()` methods. Use `getAttributes()` and `getProfileId()` in `@sfmc/react-native-sfmc-core` instead.

#### `@sfmc/react-native-iam` 1.1.0

- Adds the `setFont()` and `setStatusBarColor()` methods to customize in-app messages.
- Adds the `setInAppMessageDecisionHandler()` method so that your app can decide whether to show each in-app message.
- Performance improvements and bug fixes.

#### `@sfmc/react-native-push` 1.1.0

- Adds push APIs that were missing in version 1.0.0.

#### `@sfmc/react-native-mobileappmessaging` 1.1.0

- Adds Android consumer ProGuard rules so that R8 and ProGuard minification in your app doesn't strip SDK classes.
- Performance improvements and bug fixes.

#### `@sfmc/react-native-sfmc-core` 1.1.0

- **Breaking change:** Removes the unused `EventManager`, `ApplicationEvent`, `IdentityEvent`, and `BillingEvent` event types. Use `CustomEvent`, `EngagementEvent`, or `SystemEvent` instead.
- Adds Android consumer ProGuard rules so that R8 and ProGuard minification in your app doesn't strip SDK classes.
- Performance improvements and bug fixes.

### Version 1.0.1

#### `@sfmc/react-native-sfmc-core` 1.0.1

- Fixes React Native autolinking on iOS.

### Version 1.0.0

Initial release of the React Native unified plugins. The release includes five packages built for React Native 0.85.1 with the New Architecture (TurboModules).

- `@sfmc/react-native-sfmc-core`: Identity, custom attributes, structured events, and logging.
- `@sfmc/react-native-push`: Push registration and notifications.
- `@sfmc/react-native-iam`: In-app messaging readiness and programmatic display.
- `@sfmc/react-native-marketingcloudsdk`: Marketing Cloud Engagement inbox, tags, attributes, analytics, registration, location, and proximity.
- `@sfmc/react-native-mobileappmessaging`: Mobile App Messaging analytics and registration.

Version 1.0.0 requires React 19, React Native 0.85.1 (New Architecture only), iOS 15.1 or later, and Android minSdk 26. It uses Android `sfmcsdk` 3.1.+, `marketingcloudsdk` 11.0.+, and `mobileappmessagingsdk` 1.1.+, and iOS `MarketingCloud-SFMCSdk` ~> 4.0.0, `MarketingCloudSDK` ~> 11.0.0, `SFPushFeatureSDK` ~> 2.0.0, `SFInAppMessagingFeatureSDK` ~> 1.0.0, and `SFMobileAppMessagingSDK` ~> 2.0.0.

</details>
