---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff3cb5f0aa66143e529d71d4c6f67719e1f4a52d49cec6b2b7b33f1190fb5882
title: Upgrade Steps for Version 2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/react-native/migrate-to-react-native-unified-plugin-v2-steps.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-react-native-unified-plugin-v2-steps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94a5ede2f5ac1ef32854dd3fd0ad7f7a23ad9093695cccccbc30fd60ea664d3c
products:
  - Marketing Cloud Engagement
---
# Upgrade Steps for Version 2

Upgrade your app from version 1 of the React Native unified plugins to version 2.

## Upgrade Dependencies

1. Upgrade the unified packages that your app uses: `@sfmc/react-native-marketingcloudsdk` to 2.0.0, and `@sfmc/react-native-push`, `@sfmc/react-native-iam`, and `@sfmc/react-native-mobileappmessaging` to 1.2.0.

```
yarn add @sfmc/react-native-marketingcloudsdk@^2.0.0
yarn add @sfmc/react-native-push@^1.2.0
yarn add @sfmc/react-native-iam@^1.2.0
yarn add @sfmc/react-native-mobileappmessaging@^1.2.0
```

2. If your app uses inbox messages, add the inbox package.

```
yarn add @sfmc/react-native-inbox
```

The push, in-app messaging, and inbox packages are independent, opt-in feature packages. Explicitly add each feature package that your app uses.

3. If you pin native SDK versions in your Android root project, for example with `sfmcSdkVersion` or `marketingCloudSdkVersion` in `ext`, update the pinned versions to match the version 2 native SDK versions. See [Package Mapping](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-react-native-unified-plugin-v2.md#package-mapping).

4. For iOS apps, add the Salesforce Marketing Cloud CocoaPods specs repository to the top of your `ios/Podfile`. The version 12 iOS pods, including `SFInboxFeatureSDK`, are published to this repository.

```
source 'https://github.com/salesforce-marketingcloud/cocoapods-specs.git'
source 'https://cdn.cocoapods.org/'
```

5. Update the Marketing Cloud native SDK pods. Your `Podfile.lock` keeps the version 1 native pods locked, so `pod install` alone can fail with version conflicts. Include every Marketing Cloud pod that your app installs.

```
cd ios
# This example is for an app that uses Marketing Cloud Engagement only.
# Also list SFPushFeatureSDK, SFInAppMessagingFeatureSDK, and
# SFMobileAppMessagingSDK if your app installs them.
pod update MarketingCloud-SFMCSdk MarketingCloudSDK --repo-update
```

## Update Inbox Call Sites

1. Initialize the inbox module with `requestSdk()`, and use it for all inbox calls. In version 1, you called inbox methods on the Marketing Cloud Engagement module.

```
// Version 1
// import { MarketingCloudSdkModule } from '@sfmc/react-native-marketingcloudsdk';
// const mc = await MarketingCloudSdkModule.requestSdk();
// const messages = await mc.getAllMessages();

// Version 2
import { InboxModule } from '@sfmc/react-native-inbox';
import type { InboxApi } from '@sfmc/react-native-inbox';

const inbox: InboxApi = await InboxModule.requestSdk();
const messages = await inbox.getAllMessages();
```

`requestSdk()` caches the initialized SDK instance, so calling it again returns the same module instance.

2. Move each inbox method call from the Marketing Cloud Engagement module to the inbox module. The method names and signatures are unchanged.

| Version 1 Usage (`MarketingCloudSdkModule`)                                                         | Version 2 Usage (`InboxModule`) |
| --------------------------------------------------------------------------------------------------- | ------------------------------- |
| `refreshInbox()`                                                                                    | `refreshInbox()`                |
| `getAllMessages()`, `getUnreadMessages()`, `getReadMessages()`, `getDeletedMessages()`              | Same methods (moved)            |
| `getMessageCount()`, `getUnreadMessageCount()`, `getReadMessageCount()`, `getDeletedMessageCount()` | Same methods (moved)            |
| `markMessageRead(id)`, `markMessageDeleted(id)`                                                     | Same methods (moved)            |
| `markAllMessagesRead()`, `markAllMessagesDeleted()`                                                 | Same methods (moved)            |
| `trackInboxMessageOpened(message)`                                                                  | Same method (moved)             |
| `registerInboxResponseListener()`, `unregisterInboxResponseListener()`                              | Same methods (moved)            |

3. Find references to inbox call sites and inbox types from the Marketing Cloud Engagement package, and update them.

```
rg "refreshInbox|getAllMessages|getUnreadMessages|getReadMessages|getDeletedMessages"
rg "MessageCount|markMessageRead|markMessageDeleted|markAllMessages|trackInboxMessageOpened"
rg "InboxResponseListener|sfmc_mc_inbox_response"
rg "InboxMessage|InboxResponseEvent" --glob '*.ts' --glob '*.tsx'
```

4. Update type imports. The `InboxMessage` and `InboxResponseEvent` types are no longer exported from `@sfmc/react-native-marketingcloudsdk`.

```
// Version 1
// import type { InboxMessage } from '@sfmc/react-native-marketingcloudsdk';

// Version 2
import type { InboxMessage, InboxResponseEvent } from '@sfmc/react-native-inbox';
```

5. (Optional) Adopt the inbox APIs that are new in version 2.

- `markMessageReadWithMessage(message)` and `markMessageDeletedWithMessage(message)`: Mark a message by passing the message object instead of its ID.
- `trackMessageInteraction(message, interaction)`: Track a tap on the message's main call to action (`{ type: 'cta' }`) or on a specific button (`{ type: 'button', buttonId }`).
- `setInboxEnabled(enabled)` and `isInboxEnabled()`: Enable, disable, or check the inbox feature at runtime.

For more information, see the [Inbox reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inbox.html).

## Update Inbox Error Handling

Handle rejected promises from inbox methods. In version 1, inbox methods resolved with empty arrays or `0` when inbox wasn't available. In version 2, these promise-returning methods reject with an error instead: `InboxModule.requestSdk()`, `refreshInbox()`, the message list and count getters, and `isInboxEnabled()`.

| Error Code            | Cause                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `E_INBOX_INIT_FAILED` | An inbox instance was delivered, but initialization failed, the instance is unusable, or it was torn down. |
| `E_INBOX_UNAVAILABLE` | The core SDK is ready but has no inbox feature configuration, or the React Native module was invalidated.  |
| `E_INBOX_ERROR`       | The native inbox SDK returned an error while it processed the request.                                     |

Wrap inbox calls in `try`/`catch`, or add a `.catch()` handler.

```
try {
  const inbox = await InboxModule.requestSdk();
  const messages = await inbox.getAllMessages();
} catch (error) {
  // E_INBOX_INIT_FAILED, E_INBOX_UNAVAILABLE, or E_INBOX_ERROR
  console.warn('Inbox unavailable', error);
}
```

Keep these error-handling caveats in mind.

- The mutation, tracking, enable and disable, and listener methods still return `void`. You can't catch their native failures with `try`/`catch` or `.catch()`. Wait for `requestSdk()` to succeed before you call them.
- A request made before `SFMCSdk.configure(...)` finishes waits for the core SDK to be ready instead of rejecting. No timeout is applied, so if SDK configuration never completes, the promise can remain pending. If your app can run without the SDK, add your own timeout.

## Update the Inbox Message Model

1. Update code that reads `InboxMessage` fields. The version 2 `InboxMessage` type aligns with the version 12 native inbox models.

| Version 1 Field                            | Version 2 Field                          | Notes                                                                                                           |
| ------------------------------------------ | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `title`, `alert`                           | `subject`, `message`                     | Removed. Use `subject` and `message` for content. These fields aren't one-to-one replacements.                  |
| `inboxMessage`, `inboxSubtitle`            | `message`, `subtitle`                    | `inboxMessage` is renamed to `message`. `inboxSubtitle` is removed. Use `subtitle`.                             |
| `url`                                      | `action`                                 | Removed. For actions, read `action.value` together with `action.type`, for example `"WEB_URL"` or `"APP_URL"`.  |
| `media { url, altText }`                   | `media { url, altText, type, mimeType }` | `media.type` and `media.mimeType` are new.                                                                      |
| `customKeys` (`{ [key: string]: string }`) | `customKeys` (`{ [key: string]: any }`)  | Values are no longer limited to strings.                                                                        |
| `messageType` (number)                     | `messageType` (`InboxMessageType`)       | Compare against `InboxMessageType.LEGACY` (0), `InboxMessageType.ADVANCED` (1), or `InboxMessageType.PCTI` (2). |
| Not available                              | `buttons`                                | New. A list of `InboxButton` objects, each with an `id`, `index`, `text`, and `action`.                         |
| Not available                              | `source`                                 | New. The module that delivered the message: `"MCE"`, `"MAM"`, `"INBOX"`, or `"UNKNOWN"`.                        |
| Not available                              | `audienceType`, `countInBadge`           | New.                                                                                                            |

If your app reads removed properties from untyped JavaScript, they return `undefined`. Check reads against the new message type and source definitions rather than the removed properties. The new `countInBadge` field is iOS only and is `undefined` on Android.

These fields are unchanged: `id`, `subject`, `subtitle`, `sound`, `custom`, `read`, `deleted`, `startDateUtc`, `endDateUtc`, `sendDateUtc`, and `notificationMessage`.

2. Replace numeric `messageType` comparisons with the exported `InboxMessageType` constant.

```
import { InboxMessageType } from '@sfmc/react-native-inbox';

if (message.messageType === InboxMessageType.PCTI) {
  // Handle Push-Copy-To-Inbox message
}
```

## Update the Inbox Event Listener

1. Move the inbox listener from the Marketing Cloud Engagement emitter to the inbox module emitter, and rename the event from `sfmc_mc_inbox_response` to `sfmc_inbox_response`.

```
// Version 1
// const sub = MarketingCloudSdkModule.getEmitter().addListener('sfmc_mc_inbox_response', ({ messages }) => { /* ... */ });
// mc.registerInboxResponseListener();

// Version 2
import { InboxModule } from '@sfmc/react-native-inbox';

const inbox = await InboxModule.requestSdk();
const sub = InboxModule.getEmitter().addListener('sfmc_inbox_response', (event) => {
  console.log('Inbox changed:', event.messages.length, 'messages from', event.source);
});
inbox.registerInboxResponseListener();

// Always remove listeners on unmount:
sub.remove();
inbox.unregisterInboxResponseListener();
```

2. Review these listener changes.

- The inbox response event is now emitted on both Android and iOS. In version 1, it was Android only and had no effect on iOS. Validate any platform-specific workarounds that you added.
- The event object is `InboxResponseEvent`, which now includes a `source` field that identifies the module that triggered the update (`"MCE"`, `"MAM"`, `"INBOX"`, or `"UNKNOWN"`).
- In version 1, the event contained the full inbox. In version 2, `messages` contains only the batch that one source delivered, exactly as the native SDK reports it. If your app uses more than one source, for example MCE and MAM, you receive a separate event for each source, and a batch can be partial or empty. Don't render the inbox directly from `event.messages`. Call `getAllMessages()` when the event arrives.
- One native response listener is shared by all JavaScript subscribers. Repeated `registerInboxResponseListener()` calls reuse it, and one `unregisterInboxResponseListener()` call stops events for every subscriber. When multiple screens consume inbox events, register and unregister from a shared owner.
- Subscribe to the event before you call `registerInboxResponseListener()` so that no change is missed.
- On Android and iOS, the new `sfmc_inbox_refresh` event reports each source's refresh outcome as an `InboxRefreshEvent` (`{ success, source }`). `refreshInbox()` resolves with the first refresh outcome, not after every source finishes.

## Remove Unused Push Types

Remove imports of the `NotificationMessage` type from `@sfmc/react-native-push`. The type is no longer exported. No push API returned or accepted it. If you imported it, use the types exported by the API that provides the payload.

To find these imports, run this command from your project root.

```
rg "NotificationMessage" --glob '*.ts' --glob '*.tsx'
```

## Update Native Configuration

1. Move the inbox configuration from the Engagement configuration to the inbox feature module configuration.

- Android: In `MainApplication.kt`, remove `.setInboxEnabled(true)` from `MarketingCloudConfig.builder()`, and add an `inboxFeatureModuleConfig` block.
- iOS: In `AppDelegate.swift`, remove `.setInboxEnabled(...)` and `.setMarkMessageReadOnInboxNotificationOpen(...)` from `MarketingCloudSdkConfigBuilder`, and add an inbox feature configuration with `InboxFeatureConfigBuilder`.

For more information, see:

- Marketing Cloud Next: [Integrate the Android SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_android/mc_next_integrate_android.md) and [Configure the iOS SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_ios/mc_next_integrate_ios_configure.md)
- Marketing Cloud Engagement: [Integrate the Android SDK](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_android/engagement_sdk_guide_integrate_android.md) and [Configure the iOS SDK](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_ios/mc_engagement_integrate_ios_configure.md)

2. Update Android native initialization.

```
import com.salesforce.marketingcloud.MarketingCloudConfig
import com.salesforce.marketingcloud.inboxfeature.config.InboxFeatureConfig
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdk
import com.salesforce.marketingcloud.sfmcsdk.SFMCSdkModuleConfig

SFMCSdk.configure(this, SFMCSdkModuleConfig.build {
    engagementModuleConfig = MarketingCloudConfig.builder()
        .setApplicationId(BuildConfig.MC_APP_ID)
        .setAccessToken(BuildConfig.MC_ACCESS_TOKEN)
        .setMarketingCloudServerUrl(BuildConfig.MC_SERVER_URL)
        .setMid(BuildConfig.MC_MID)
        // Remove: .setInboxEnabled(true)
        .build(this@MainApplication)

    // pushFeatureModuleConfig and inAppMessagingFeatureModuleConfig are unchanged.

    // New in version 2: Inbox is a standalone feature module.
    inboxFeatureModuleConfig = InboxFeatureConfig.builder().apply {
        setInboxEnabled(true)
        setMarkMessageReadOnInboxNotificationOpen(true)
    }.build()
}) { initStatus ->
    Log.i("SFMC", "SFMC SDK initialization status: $initStatus")
}
```

3. Update iOS native initialization.

```
import SFMCSDK
import MarketingCloudSDK
import PushFeatureSDK
import InAppMessagingFeatureSDK
import InboxFeatureSDK // New in version 2

var configBuilder = ConfigBuilder()

if let appEndpoint = URL(string: appEndpointURL) {
    let engagementConfig = MarketingCloudSdkConfigBuilder(appId: appID)
        .setAccessToken(accessToken)
        .setMarketingCloudServerUrl(appEndpoint)
        .setMid(mid)
        // Remove: .setInboxEnabled(true)
        // Remove: .setMarkMessageReadOnInboxNotificationOpen(true)
        .setLocationEnabled(true)
        .setAnalyticsEnabled(true)
        .build()
    configBuilder = configBuilder.setEngagement(config: engagementConfig)
}

// New in version 2: Inbox is a standalone feature module.
let inboxConfig = InboxFeatureConfigBuilder()
    .setMarkMessageReadOnInboxNotificationOpen(true)
    .setUnreadMessageBadgeEnabled(true)
    .build()
configBuilder = configBuilder.setInboxFeature(config: inboxConfig)

// Push and in-app messaging configuration is unchanged.

SFMCSdk.initializeSdk(configBuilder.build()) { status in
    // Inspect the ModuleInitStatus for each module, including .inboxFeature
}
```

If you enable the SDK-managed unread inbox badge with `setUnreadMessageBadgeEnabled(true)`, call `setApplicationControlsBadging(false)` on `PushFeatureConfigBuilder` so that the SDK can update the app badge.

4. (Optional) If your app uses location or proximity messaging, enable these features at SDK configuration time. The runtime methods `enableLocation()` and `enableProximityMessaging()` have no effect unless the feature is enabled in the native configuration.

- Android: In `MarketingCloudConfig.builder()`, call `.setGeofencingEnabled(true)` for `enableLocation()`, and call `.setProximityEnabled(true)` with `.setProximityNotificationOptions(...)` for `enableProximityMessaging()`. Declare and request the `ACCESS_FINE_LOCATION`, `ACCESS_BACKGROUND_LOCATION`, `BLUETOOTH_SCAN`, and `BLUETOOTH_CONNECT` permissions.
- iOS: In `MarketingCloudSdkConfigBuilder`, call `.setLocationEnabled(true)`. Add `NSLocationWhenInUseUsageDescription`, `NSLocationAlwaysAndWhenInUseUsageDescription`, and the `location` background mode to `Info.plist`. Proximity messaging is Android only.

5. Find native initialization files, and verify your final setup.

```
rg "setInboxEnabled|setMarkMessageReadOnInboxNotificationOpen|InboxFeatureConfig" android ios
```

## See Also

- [Upgrade Checklist for Version 2](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migration-checklist-v2.md)
- [Inbox reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inbox.html)
