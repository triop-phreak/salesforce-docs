---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ceabbee36cfcc815d460815a97c94a0d1b333fc9bd180dd5421901dfac75186
title: Upgrade Steps for Version 1
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/migrate-to-unified-flutter-plugin-steps.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-unified-flutter-plugin-steps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8039903991b7ebbfca0e50744764579fa2f324cb974cada42855fa101d4b663e
products:
  - Marketing Cloud Engagement
---
# Upgrade Steps for Version 1

Upgrade your app from the Marketing Cloud Engagement-specific or Marketing Cloud Next-specific Flutter plugins to version 1 of the Flutter unified plugins.

## Swap Dependencies

1. Remove the previous plugin package.

```
flutter pub remove sfmc
```

2. Add the core package and the unified product package for each product that you use. Pin the version 1 releases so that the inbox APIs on this page stay available. Version 2 moves inbox to a separate package.

```
flutter pub add sfmc_core:1.1.0
flutter pub add sfmc_marketingcloudsdk:1.1.0
flutter pub add sfmc_mobileappmessaging:1.1.0
```

3. To use the push or in-app messaging feature packages, add their version 1 releases to your configuration.

```
flutter pub add sfmc_push:1.1.0
flutter pub add sfmc_iam:1.1.0
```

4. For iOS apps, reinstall your pods.

```
cd ios
pod install
```

## Update the Initialization Model

1. Replace static `SFMCSdk` and `MobileAppMessaging` usage with module initialization through `requestSdk()`.
2. Initialize required modules at app startup and reuse those instances.

```
import 'package:sfmc_core/sfmc_core.dart';
import 'package:sfmc_marketingcloudsdk/sfmc_marketingcloudsdk.dart';
import 'package:sfmc_push/sfmc_push.dart';
import 'package:sfmc_iam/sfmc_iam.dart';

await SFMCSdkModule.requestSdk();
await MarketingCloudSdk.requestSdk();
await PushModule.requestSdk();
await IamModule.requestSdk();
```

## Update Dart Call Sites

1. Update method calls based on module ownership and method renames.

| Previous Flutter Plugin Usage                                                                 | Flutter Unified Plugin Usage                                       | Module                                           |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------ |
| `setContactKey`, `getContactKey`                                                              | `setProfileId`, `getProfileId`                                     | `SFMCSdkModule`                                  |
| `setAttribute`, `clearAttribute`, `getAttributes`, `trackEvent`                               | `setAttribute`, `clearAttribute`, `getAttributes`, `track` (moved) | `SFMCSdkModule`                                  |
| `getSystemToken`                                                                              | `getPushToken`                                                     | `PushModule`                                     |
| `addTag`, `removeTag`, `getTags`                                                              | same methods (moved)                                               | `MarketingCloudSdk`                              |
| `getMessages`, `setMessageRead`, `deleteMessage`                                              | `getAllMessages`, `markMessageRead`, `markMessageDeleted`          | `MarketingCloudSdk`                              |
| `refreshInbox(callback)`                                                                      | `refreshInbox()` (no callback. Returns `Future<bool>`)             | `MarketingCloudSdk`                              |
| `analytics`, `piAnalytics`, `registration`                                                    | module-specific methods                                            | `MarketingCloudSdk`                              |
| `MobileAppMessaging.getDeviceId`, `isAnalyticsEnabled`, `enableAnalytics`, `disableAnalytics` | same methods (moved)                                               | `MobileAppMessaging` (`sfmc_mobileappmessaging`) |
| `MobileAppMessaging.registerForRegistrationEvents(callback)`                                  | `setRegistrationCallback()` + `registrationEvents` stream          | `MobileAppMessaging`                             |

2. Find references to previous plugin call sites and update them.

```
rg "SFMCSdk\\.|MobileAppMessaging\\."
rg "setContactKey|getContactKey|getSystemToken|setMessageRead|deleteMessage|logSdkState|registerForRegistrationEvents"
```

3. Rename essential methods:

- Change `getSystemToken` to `getPushToken`.
- Change `getMessages` to `getAllMessages`.
- Change `setMessageRead` to `markMessageRead`.
- Change `deleteMessage` to `markMessageDeleted`.

4. Apply these additional required call-site updates:

- Replace analytics boolean setters with explicit methods:
- Change `setAnalyticsEnabled(true|false)` to `enableAnalytics()` / `disableAnalytics()`.
- Change `setPiAnalyticsEnabled(true|false)` to `enablePiAnalytics()` / `disablePiAnalytics()`.
- Replace identity APIs:
  - Change `setContactKey` to `setProfileId` and change `getContactKey` to `getProfileId` on `SFMCSdkModule`.
- Update logging and SDK state handling:
  - Change `SFMCSdk.enableLogging()` and `disableLogging()` to `SFMCSdkModule.setLogging(LogLevel.debug|LogLevel.none)`.
  - Change `logSdkState()` to `SFMCSdkModule.getSdkState()` and log the returned value in your app.
- Update `refreshInbox` call sites to drop the callback argument. It now returns `Future<bool>` directly.
- Adopt new inbox tracking by using `MarketingCloudSdk.trackInboxMessageOpened(id)`. This method doesn't have an equivalent in the non-unified plugin.

## Update the Event Model

1. Update `CustomEvent` calls. The `category` argument is removed. Use the dedicated event classes instead.

```
// Previous Plugin
// SFMCSdk.trackEvent(CustomEvent('Purchase', attributes: {'Total': 1234}));

// Unified
await SFMCSdkModule.track(CustomEvent(name: 'Purchase', attributes: {'Total': 1234}));
```

2. Validate event attribute value types. Unified event attributes support these value types:

- `String`
- `num`
- `bool`

3. Convert unsupported payload values from the previous plugin before tracking.

   If payloads from the previous plugin contain nested objects, arrays, or `null`, convert them to supported value types.

4. Remove unsupported event patterns from the previous plugin:

- `EventCategory.identity` custom events have no direct equivalent in the unified model. Use `setProfileId` and `setAttribute` instead.
- `CartEvent`, `OrderEvent`, and `CatalogObjectEvent` exist in the unified plugin but are deprecated in favor of `CustomEvent`. If you keep using them, note that their `subtype` values use short codes, for example, `'comment'`, instead of the previous plugin's descriptive factory names (for example, `"Comment Catalog Object"`).

## Update Event Listeners

1. Move callback-based listeners to `Stream` subscriptions.

```
import 'package:sfmc_marketingcloudsdk/sfmc_marketingcloudsdk.dart';
import 'package:sfmc_mobileappmessaging/sfmc_mobileappmessaging.dart' as mam;
import 'package:sfmc_push/sfmc_push.dart';
import 'package:sfmc_iam/sfmc_iam.dart';

// Engagement registration changes:
final regSub = MarketingCloudSdk.registrationEvents.listen((reg) {
  print('registration: $reg');
});

// Marketing Cloud Next registration changes:
final mamRegSub = mam.MobileAppMessaging.registrationEvents.listen((reg) {
  print('mam registration: $reg');
});

// Push token refresh:
final tokenSub = PushModule.pushTokenStream.listen((token) {
  print('new token: $token');
});

// In-App Messaging lifecycle:
final iamSub = IamModule.inAppMessageEvents.listen((event) {
  switch (event.type) {
    case InAppMessageEventType.shouldShow:
      break;
    case InAppMessageEventType.didShow:
      break;
    case InAppMessageEventType.didClose:
      break;
  }
});

// Always cancel subscriptions when no longer needed:
regSub.cancel();
mamRegSub.cancel();
tokenSub.cancel();
iamSub.cancel();
```

2. Enable the registration callback before subscribing.

   Call `setRegistrationCallback()` on `MarketingCloudSdk` or `MobileAppMessaging` before subscribing to their respective `registrationEvents` streams.

3. Apply platform listener caveats:

- The inbox response listener, `registerInboxResponseListener`, uses the previous callback-list pattern instead of a `Stream`.
- Location-watching APIs (`startWatchingLocation`, `stopWatchingLocation`, `isWatchingLocation`, and `getLastKnownLocation`) work only with iOS apps.
- Proximity messaging APIs (`enableProximityMessaging`, `disableProximityMessaging`, and `isProximityMessagingEnabled`) work only with Android apps.

4. Determine when to display an in-app message.

   Use this capability only if your app needs to allow or suppress in-app messages based on runtime logic.

```
IamModule.setInAppMessageDecisionHandler((message) {
  // Return (or resolve) true to display, false to suppress.
  return message.title != 'Suppress me';
});

// Clear the handler (restore default "always show"):
IamModule.setInAppMessageDecisionHandler(null);
```

## Update Platform-Specific Configurations

1. Update both native platforms to the module-based unified configuration model.

- For Android apps, move your `Application` class setup to use module-based config blocks.

  For more information, see [Configure Flutter for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-android.md) and [Integrate the Android SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_android/mc_next_integrate_android.md#initialize-the-sdk) (Marketing Cloud Next) or [Integrate the Android SDK](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_android/engagement_sdk_guide_integrate_android.md) (Marketing Cloud Engagement).

- For iOS apps, move your `AppDelegate.swift` setup to use module-based config blocks.

  For more information, see [Configure Flutter for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-ios.md) and [Integrate the iOS SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_ios/mc_next_integrate_ios.md) (Marketing Cloud Next) or [Integrate the SDK for iOS](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_ios/mc_engagement_integrate_ios.md) (Marketing Cloud Engagement).

- Reapply existing notification, URL-handling, and delegate customization in the new module configuration.

2. Update Android apps to initialize using module-based configuration.

```
import com.salesforce.marketingcloud.MarketingCloudConfig
import com.salesforce.marketingcloud.pushfeature.config.PushFeatureConfig
import com.salesforce.marketingcloud.inappmessagingfeature.config.InAppMessagingFeatureConfig
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig

SFMCSdk.configure(this, SFMCSdkModuleConfig.build {
    engagementModuleConfig = MarketingCloudConfig.builder()
        .setApplicationId(BuildConfig.MC_APP_ID)
        .setAccessToken(BuildConfig.MC_ACCESS_TOKEN)
        .setMarketingCloudServerUrl(BuildConfig.MC_SERVER_URL)
        .setMid(BuildConfig.MC_MID)
        .setInboxEnabled(true)
        .build(this@Application)

    pushFeatureModuleConfig = PushFeatureConfig.builder()
        .setNotificationCustomizationOptions(/* your notification options */)
        .setUrlHandler(/* your UrlHandler */)
        .setShouldShowNotificationListener(/* your ShouldShowNotificationListener */)
        .build()

    inAppMessagingFeatureModuleConfig = InAppMessagingFeatureConfig.builder()
        .setUrlHandler(/* your UrlHandler */)
        .build()

    // If you also upgrade Marketing Cloud Next, add its module config
    // alongside engagementModuleConfig (mamModuleConfig).
}) { initStatus ->
    Log.i("SFMC", "SFMC SDK initialization status: $initStatus")
}
```

3. Update iOS apps to initialize using module-based configuration.

   If you also upgrade Marketing Cloud Next, add its builder alongside `setEngagement`.

```
import SFMCSDK
import PushFeatureSDK
import InAppMessagingFeatureSDK
import MarketingCloudSDK

var configBuilder = ConfigBuilder()

if let appEndpoint = URL(string: appEndpointURL) {
    let engagementConfig = MarketingCloudSdkConfigBuilder(appId: appID)
        .setAccessToken(accessToken)
        .setMarketingCloudServerUrl(appEndpoint)
        .setMid(mid)
        .setInboxEnabled(true)
        .setLocationEnabled(true)
        .setAnalyticsEnabled(true)
        .build()
    configBuilder = configBuilder.setEngagement(config: engagementConfig)
}

let pushConfig = PushFeatureConfigBuilder()
    .setApplicationControlsBadging(true)
    .build()
configBuilder = configBuilder.setPushFeature(config: pushConfig)

let iamConfig = InAppMessagingFeatureConfigBuilder().build()
configBuilder = configBuilder.setInAppMessagingFeature(config: iamConfig)

SFMCSdk.initializeSdk(configBuilder.build()) { status in
    // Inspect [ModuleInitStatus] per module.
}
```

4. Verify mandatory platform configuration requirements.

- Flutter, Dart SDK, iOS, and Android minimums match the unified plugin requirements.
- Android build minimums match the required versions. For example, minSdk and compileSdk.
- Android 13+ push permission (`POST_NOTIFICATIONS`) is requested for push flows.
- iOS deployment target minimum matches the unified plugin requirement.
- Keep all existing notification, URL-handling, and delegate forwarding logic when porting to module-based initialization.

  For more information, see [Prerequisites](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-flutter-unified-plugin.md#prerequisites).

5. Find native initialization files and verify your final setup.

```
rg "SFMCSdk|MarketingCloudConfig|ConfigBuilder" android ios
```

## See Also

[Upgrade Checklist for Version 1](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/flutter-migration-checklist.md)
