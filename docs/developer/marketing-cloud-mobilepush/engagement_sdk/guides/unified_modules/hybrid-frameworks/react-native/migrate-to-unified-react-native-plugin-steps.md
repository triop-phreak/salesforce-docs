---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0c293389d110e22928a9ce4929b1e46deba73b7fa8d7bee7c859278439c9f12
title: Upgrade Steps for Version 1
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/react-native/migrate-to-unified-react-native-plugin-steps.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-unified-react-native-plugin-steps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b5c77ec910eaa9e5b9791a8ada95d9f2d739a0951487aa5166b212baa837344
products:
  - Marketing Cloud Engagement
---
# Upgrade Steps for Version 1

Use these steps to upgrade your app from the Engagement-specific React Native plugin to version 1 of the React Native unified plugins.

## Swap Dependencies

1. Remove the Marketing Cloud Engagement-specific package.

```
yarn remove react-native-marketingcloudsdk
```

2. Add the unified product package. Pin the version 1 release so that the inbox APIs on this page stay available. Version 2 moves inbox to a separate package.

```
yarn add @sfmc/react-native-marketingcloudsdk@1.1.0
```

3. To use the push or IAM feature packages, add their version 1 releases to your configuration.

```
yarn add @sfmc/react-native-push@1.1.0
yarn add @sfmc/react-native-iam@1.1.0
```

4. Reinstall iOS pods.

```
cd ios
pod install
```

## Update the Initialization Model

1. Replace static `MCReactModule` usage with module initialization through `requestSdk()`.
2. Initialize required modules at app startup and reuse those instances.

```
import { SFMCSdkModule } from '@sfmc/react-native-sfmc-core';
import { PushModule } from '@sfmc/react-native-push';
import { MCModule } from '@sfmc/react-native-marketingcloudsdk';

const [sfmc, push, mc] = await Promise.all([
  SFMCSdkModule.requestSdk(),
  PushModule.requestSdk(),
  MCModule.requestSdk(),
]);
```

`requestSdk()` caches the initialized SDK instance, so calling it again returns the same module instance.

## Update JavaScript and TypeScript Call Sites

1. Update method calls based on module ownership and method renames.

| Engagement-specific React Native usage           | React Native unified plugin usage                         | Module          |
| ------------------------------------------------ | --------------------------------------------------------- | --------------- |
| `setContactKey`, `getContactKey`                 | `setProfileId`, `getProfileId`                            | `SFMCSdkModule` |
| `setAttribute`, `getAttributes`, `track`         | same methods (moved)                                      | `SFMCSdkModule` |
| `getSystemToken`                                 | `getPushToken`                                            | `PushModule`    |
| `getMessages`, `setMessageRead`, `deleteMessage` | `getAllMessages`, `markMessageRead`, `markMessageDeleted` | `MCModule`      |
| `tags`, `analytics`, `registration`              | `module-specific methods`                                 | `MCModule`      |

2. Find references to previous plugin call sites and update them.

```
rg "MCReactModule\\."
rg "setContactKey|getContactKey|getSystemToken|setMessageRead|deleteMessage"
```

3. Apply essential method renames:

- `getSystemToken` -> `getPushToken`
- `setMessageRead` -> `markMessageRead`
- `deleteMessage` -> `markMessageDeleted`

4. Apply these additional required call-site updates:

- Replace analytics boolean setters with explicit methods:
  - `setAnalyticsEnabled(true|false)` -> `enableAnalytics()` / `disableAnalytics()`
  - `setPiAnalyticsEnabled(true|false)` -> `enablePiAnalytics()` / `disablePiAnalytics()`
- Replace identity APIs:
  - `setContactKey` / `getContactKey` -> `setProfileId` / `getProfileId`
- Update logging and SDK state handling:
  - `enableLogging` / `disableLogging` -> `setLogging('DEBUG'|'NONE')` (or module-specific logging APIs)
  - `logSdkState()` -> `getSdkState()` and log the returned object in your app.

## Update the Event Model

1. Replace event classes from the previous plugin with unified event objects that use `objType`.

```
// Previous Plugin
// MCReactModule.track(new CustomEvent('Purchase', { Total: 1234 }));

// Unified
sfmc.track({ objType: 'CustomEvent', name: 'Purchase', attributes: { Total: 1234 } });
```

2. Validate event attribute value types. Unified event attributes supports these value types:

- `string`
- `number`
- `boolean`

3. Convert unsupported payload values from the previous plugin before tracking.

If payload from the previous plugin contain nested objects, arrays, or `null`, convert them to supported value types.

4. Remove unsupported event patterns from the previous plugin:

- `IdentityEvent` has no direct equivalent in the unified model. Use core identity APIs instead.
- `CustomEvent` category argument is not supported in unified event objects.

## Update Event Listeners

1. Move listener logic to module emitters.

```
import { MCModule } from '@sfmc/react-native-marketingcloudsdk';
import { PushModule } from '@sfmc/react-native-push';
import { IamModule, IamEvent } from '@sfmc/react-native-iam';

// Engagement registration changes:
const regSub = MCModule.getEmitter().addListener('sfmc_mc_registration', (reg) => {
  console.log('registration', reg);
});

// Push token refresh (Android):
const tokenSub = PushModule.getEmitter().addListener('sfmc_push_token_refreshed', (token) => {
  console.log('new token', token);
});

// In-App Messaging lifecycle:
const willShow = IamModule.getEmitter().addListener(IamEvent.WillShowMessage, (msg) => { /* ... */ });
const didShow  = IamModule.getEmitter().addListener(IamEvent.DidShowMessage,  (msg) => { /* ... */ });
const didClose = IamModule.getEmitter().addListener(IamEvent.DidCloseMessage, (msg) => { /* ... */ });

// Always remove listeners on unmount:
regSub.remove(); tokenSub.remove(); willShow.remove(); didShow.remove(); didClose.remove();
```

2. Enable registration callback before subscribing.

Call `setRegistrationCallback()` before subscribing to registration events.

3. Apply platform listener caveats:

- IAM event constants are exported via `IamEvent`.
- Engagement and push event names are subscribed using string event names.
- Push token refresh listener is Android-only.
- Inbox response listener behavior differs by platform; validate behavior on both Android and iOS.

4. (Optional) Gate whether an in-app message displays.

Use this only if your app needs to allow or suppress in-app messages based on runtime logic.

```
IamModule.setInAppMessageDecisionHandler((message) => {
  // return (or resolve) true to display, false to suppress
  return message.title !== 'Suppress me';
});

// Clear the handler (restore default "always show"):
IamModule.setInAppMessageDecisionHandler(null);
```

## Update Native Configuration (Android and iOS)

1. Update both native platforms to the module-based unified configuration model.

- Android: move `MainApplication.kt` setup to module-based config blocks.
  For more information about Android configuration, see [Integrate the Android SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_android/mc_next_integrate_android.md#initialize-the-sdk) (Marketing Cloud Next) and [Integrate the Android SDK](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_android/engagement_sdk_guide_integrate_android.md) (Marketing Cloud Engagement).
- iOS: move `AppDelegate.swift` setup to module-based config blocks.
  For more information about iOS configuration, see [Integrate the iOS SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_ios/mc_next_integrate_ios.md) (Marketing Cloud Next) and [Integrate the SDK for iOS](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_ios/mc_engagement_integrate_ios.md) (Marketing Cloud Engagement).
- Reapply existing notification, URL-handling, and delegate customization in the new module configuration.

2. Update Android native initialization using module-based configuration.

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
        .build(this@MainApplication)

    pushFeatureModuleConfig = PushFeatureConfig.builder()
        .setNotificationCustomizationOptions(/* your notification options */)
        .setUrlHandler(/* your UrlHandler */)
        .setShouldShowNotificationListener(/* your ShouldShowNotificationListener */)
        .build()

    inAppMessagingFeatureModuleConfig = InAppMessagingFeatureConfig.builder()
        .setUrlHandler(/* your UrlHandler */)
        .build()
}) { initStatus ->
    Log.i("SFMC", "SFMC SDK initialization status: $initStatus")
}
```

3. Update iOS native initialization using module-based configuration.

```
// The SFMCSDK module is included in the dependency packages for the SDK. Don't install it
// separately or list it in your podfile.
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
    // inspect [ModuleInitStatus] per module
}
```

4. Verify mandatory platform configuration requirements.

- React Native New Architecture is enabled.
- Android build minimums match the required versions. For example, minSdk and compileSdk.
- Android 13+ push permission (`POST_NOTIFICATIONS`) is requested for push flows.
- iOS deployment target and Xcode minimums match the unified plugin requirements.
- Keep all existing notification, URL-handling, and delegate forwarding logic when porting to module-based initialization.

For more information, see [Prerequisites](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-hybrid-react-native-plugin.md#prerequisites).

5. Find native initialization files and verify your final setup.

```
rg "SFMCSdk|MarketingCloudConfig|ConfigBuilder" android ios
```

## See Also

[Upgrade Checklist for Version 1](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migration-checklist.md)
