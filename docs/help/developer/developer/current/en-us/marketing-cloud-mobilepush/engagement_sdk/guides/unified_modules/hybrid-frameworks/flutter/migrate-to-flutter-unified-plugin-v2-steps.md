---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bf004a73217cc3e4cbb85becf008259fa93b85ddc518c9f2ee450e68dbc3f7b
title: Upgrade Steps for Version 2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/unified_modules/hybrid-frameworks/flutter/migrate-to-flutter-unified-plugin-v2-steps.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/migrate-to-flutter-unified-plugin-v2-steps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54808c2fe9bcae7d2b2ff1c4acd8b4f912ac735d03d80d401e0075828f31f363
products:
  - Marketing Cloud Engagement
---
# Upgrade Steps for Version 2

Upgrade your app from version 1 of the Flutter unified plugins to version 2.

## Upgrade Dependencies

1. In `pubspec.yaml`, upgrade the unified packages that your app uses: `sfmc_marketingcloudsdk` to 2.0.0, and `sfmc_push`, `sfmc_iam`, and `sfmc_mobileappmessaging` to 1.2.0.

```
dependencies:
  sfmc_marketingcloudsdk: ^2.0.0
  sfmc_mobileappmessaging: ^1.2.0
  sfmc_push: ^1.2.0
  sfmc_iam: ^1.2.0
```

2. If your app uses inbox messages, add the inbox package.

```
flutter pub add sfmc_inbox
```

3. For iOS apps that use CocoaPods, add the Salesforce Marketing Cloud CocoaPods specs repository to the top of your `ios/Podfile`. The version 12 iOS pods, including `SFInboxFeatureSDK`, are published to this repository. If your app uses Swift Package Manager (SPM), skip this step and the `pod update` command in the next step. If you're moving your app from CocoaPods to SPM as part of this upgrade, skip both and follow [Move an Existing CocoaPods App to Swift Package Manager](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-ios.md#move-an-existing-cocoapods-app-to-swift-package-manager) instead.

```
source 'https://github.com/salesforce-marketingcloud/cocoapods-specs.git'
source 'https://cdn.cocoapods.org/'
```

4. Fetch packages, and then update the Marketing Cloud native SDK pods. Your `Podfile.lock` keeps the version 1 native pods locked, so `pod install` alone can fail with version conflicts. Include every Marketing Cloud pod that your app installs.

```
flutter pub get
cd ios
# This example is for an app that uses Marketing Cloud Engagement only.
# Also list SFPushFeatureSDK, SFInAppMessagingFeatureSDK, and
# SFMobileAppMessagingSDK if your app installs them.
pod update MarketingCloud-SFMCSdk MarketingCloudSDK --repo-update
```

For Android apps, no additional steps are required. Gradle resolves the inbox feature module from the Marketing Cloud Maven repository.

## Update Inbox Call Sites

1. Replace static inbox calls on `MarketingCloudSdk` with calls on the `InboxApi` instance that's returned by `InboxModule.requestSdk()`. Initialize the module at app startup, and reuse the instance.

```
// Version 1
// import 'package:sfmc_marketingcloudsdk/sfmc_marketingcloudsdk.dart';
// final messages = await MarketingCloudSdk.getAllMessages();

// Version 2
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
final messages = await inbox.getAllMessages();
```

Concurrent `requestSdk()` calls share one native request, and the result is cached after it succeeds. A failed request isn't cached, so you can call `requestSdk()` again to retry.

2. Update method calls based on module ownership and signature changes.

| Version 1 Usage (`MarketingCloudSdk`)                                                               | Version 2 Usage (`InboxApi`)                                                                     | Change                                                                                              |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `refreshInbox()`                                                                                    | `refreshInbox()`                                                                                 | Moved. Still returns `Future<bool>`.                                                                |
| `getAllMessages()`, `getUnreadMessages()`, `getReadMessages()`, `getDeletedMessages()`              | Same methods                                                                                     | Moved.                                                                                              |
| `getMessageCount()`, `getUnreadMessageCount()`, `getReadMessageCount()`, `getDeletedMessageCount()` | Same methods                                                                                     | Moved. The return type changes from `Future<int?>` to `Future<int>`.                                |
| `markMessageRead(id)`, `markMessageDeleted(id)`                                                     | Same methods                                                                                     | Moved.                                                                                              |
| `markAllMessagesRead()`, `markAllMessagesDeleted()`                                                 | Same methods                                                                                     | Moved.                                                                                              |
| `trackInboxMessageOpened(id)`                                                                       | `trackInboxMessageOpened(message)`                                                               | Moved. Takes an `InboxMessage` instead of a message ID.                                             |
| `registerInboxResponseListener(listener)`, `unregisterInboxResponseListener(listener)`              | `registerInboxResponseListener()`, `unregisterInboxResponseListener()`, and `InboxModule.events` | Moved. Takes no arguments. See [Update the Inbox Event Listener](#update-the-inbox-event-listener). |

3. Find references to inbox call sites and types from the Marketing Cloud Engagement package, and update them.

```
rg "MarketingCloudSdk\.(refreshInbox|get\w*Messages|get\w*MessageCount|mark\w*|trackInboxMessageOpened|\w*InboxResponseListener)"
rg "InboxMessage|InboxMedia|NotificationMessage|InboxResponseListener" --glob '*.dart'
```

4. Update imports. The `InboxMessage`, `InboxMedia`, and `NotificationMessage` types and the `InboxResponseListener` typedef are no longer exported from `sfmc_marketingcloudsdk`. Import the inbox types from `sfmc_inbox`.

```
import 'package:sfmc_inbox/sfmc_inbox.dart';
```

5. Update `trackInboxMessageOpened` call sites to pass the message object.

```
// Version 1
// await MarketingCloudSdk.trackInboxMessageOpened(message.id!);

// Version 2
await inbox.trackInboxMessageOpened(message);
```

6. (Optional) Adopt the inbox APIs that are new in version 2.

- `markMessageReadWithMessage(message)` and `markMessageDeletedWithMessage(message)`: Mark a message by passing the message object instead of its ID.
- `trackMessageInteraction(message, interaction)`: Track a tap on the message's main call to action (`InboxInteractionType.cta`) or on a specific button (`InboxInteractionType.button` with a `buttonId`).
- `setInboxEnabled(enabled)` and `isInboxEnabled()`: Enable, disable, or check the inbox feature at runtime.

For more information, see the [Inbox reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter-inbox.html).

## Update Inbox Error Handling

Handle exceptions from inbox methods. In version 2, `requestSdk()` and the `InboxApi` methods throw a `PlatformException` with one of these codes.

| Error Code            | Cause                                                                                                                                                              |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `E_INBOX_UNAVAILABLE` | The inbox feature isn't configured, or the plugin is detached from the Flutter engine.                                                                             |
| `E_INBOX_INIT_FAILED` | The inbox feature failed to initialize.                                                                                                                            |
| `E_INBOX_ERROR`       | Any other native error.                                                                                                                                            |
| `INVALID_ARGS`        | A required argument is missing or has the wrong type. For example, `trackMessageInteraction()` is called with `InboxInteractionType.button` and a null `buttonId`. |

Wrap inbox calls in `try`/`catch`.

```
import 'package:flutter/services.dart';
import 'package:sfmc_inbox/sfmc_inbox.dart';

try {
  final inbox = await InboxModule.requestSdk()
      .timeout(const Duration(seconds: 10));
  final messages = await inbox.getAllMessages();
} on PlatformException catch (e) {
  // E_INBOX_UNAVAILABLE, E_INBOX_INIT_FAILED, or E_INBOX_ERROR
  debugPrint('Inbox unavailable: ${e.code}');
}
```

On iOS, the native SDK queues `requestSdk()` until `SFMCSdk.initializeSdk` finishes. If the SDK is never initialized, the returned future doesn't complete. If your app can run without the SDK being initialized, add a `timeout`.

## Update the Inbox Message Model

1. Update code that reads `InboxMessage` fields. The version 2 `InboxMessage` type aligns with the version 12 native inbox models.

| Version 1 Field                                | Version 2 Field                                              | Notes                                                                                                                           |
| ---------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `id` (`String?`)                               | `id` (`String`)                                              | Non-nullable. Remove `!` operators and null checks.                                                                             |
| `title`, `alert`                               | `subject`, `message`                                         | Use `subject` for the message title and `message` for the body text.                                                            |
| `inboxMessage`, `inboxSubtitle`                | `message`, `subtitle`                                        | Removed. Use `message` and `subtitle`.                                                                                          |
| `url`                                          | `action`                                                     | The URL is available as `action.value` when `action.type` is `"WEB_URL"` or `"APP_URL"`.                                        |
| `media` (`InboxMedia { url, altText }`)        | `media` (`InboxMedia { url, altText, mediaType, mimeType }`) | `mediaType` and `mimeType` are new.                                                                                             |
| `notificationMessage` (`NotificationMessage?`) | `notificationMessage` (`Map<String, dynamic>?`)              | The `NotificationMessage` class is removed. Read values from the map by key.                                                    |
| `messageType` (`int?`)                         | `messageType` (`int?`)                                       | Unchanged type. Compare against `InboxMessageType.legacy` (0), `InboxMessageType.advanced` (1), or `InboxMessageType.pcti` (2). |
| Not available                                  | `buttons` (`List<InboxButton>?`)                             | New. Each `InboxButton` has a non-null `id`, `index`, `text`, and non-null `action`.                                            |
| Not available                                  | `source` (`String?`)                                         | New. The module that delivered the message: `"MCE"`, `"MAM"`, or `"INBOX"`. Compare against `InboxMessageSource` constants.     |
| Not available                                  | `audienceType`, `countInBadge`                               | New. `countInBadge` is iOS only and is always null on Android.                                                                  |

These fields are unchanged: `subject`, `subtitle`, `sound`, `custom`, `customKeys`, `read`, `deleted`, `startDateUtc`, `endDateUtc`, and `sendDateUtc`. Date fields remain raw UTC `String` values.

2. Replace numeric `messageType` comparisons with the exported `InboxMessageType` constants.

```
if (message.messageType == InboxMessageType.pcti) {
  // Handle Push-Copy-To-Inbox message
}
```

## Update the Inbox Event Listener

1. Replace the callback-based inbox listener with a subscription to the `InboxModule.events` stream. To start the native listener, call `registerInboxResponseListener()`.

```
// Version 1
// await MarketingCloudSdk.registerInboxResponseListener((messages) {
//   print('Inbox updated: ${messages.length} messages');
// });

// Version 2
import 'package:sfmc_inbox/sfmc_inbox.dart';

final inbox = await InboxModule.requestSdk();
await inbox.registerInboxResponseListener();
final sub = InboxModule.events.listen((InboxResponseEvent event) {
  print('Inbox updated from ${event.source}: ${event.messages.length} messages');
});

// Every refresh outcome, one per source
final refreshSub = InboxModule.refreshEvents.listen((InboxRefreshEvent event) {
  print('Refresh from ${event.source}: ${event.success}');
});

// Always cancel subscriptions when no longer needed:
await sub.cancel();
await refreshSub.cancel();
await inbox.unregisterInboxResponseListener();
```

2. Review these listener changes.

- The version 1 listener callback received a `List<InboxMessage>`. The stream emits an `InboxResponseEvent` that carries `messages` and a `source` (`"MCE"`, `"MAM"`, or `"INBOX"`).
- In version 1, the callback received the full inbox. In version 2, `messages` contains only the batch that one source delivered, exactly as the native SDK reports it. If your app uses more than one source, for example MCE and MAM, you receive a separate event for each source, and a batch can be partial or empty. Don't render the inbox directly from `event.messages`. Call `getAllMessages()` when the event arrives.
- One native listener is shared by all `events` subscribers. Calling `unregisterInboxResponseListener()` stops events for every subscriber, so call it only when no part of your app needs inbox updates.
- `InboxModule.refreshEvents` emits one `InboxRefreshEvent` per source, on Android and iOS, after `refreshInbox()`.

## Update Native Configuration

1. Move the inbox configuration from the Engagement configuration to the inbox feature module configuration.

- For Android apps, remove `.setInboxEnabled(true)` from `MarketingCloudConfig.builder()` in your `Application` class, and add an `inboxFeatureModuleConfig` block. For more information, see [Configure Flutter for Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-android.md) and [Integrate the Android SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_android/mc_next_integrate_android.md) (Marketing Cloud Next) or [Integrate the Android SDK](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_android/engagement_sdk_guide_integrate_android.md) (Marketing Cloud Engagement).
- For iOS apps, remove `.setInboxEnabled(...)` and `.setMarkMessageReadOnInboxNotificationOpen(...)` from `MarketingCloudSdkConfigBuilder` in `AppDelegate.swift`, and add an inbox feature configuration with `InboxFeatureConfigBuilder`. For more information, see [Configure Flutter for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/configure-flutter-ios.md) and [Configure the iOS SDK](https://developer.salesforce.com/docs/mc_next/mc_next_integrate_ios/mc_next_integrate_ios_configure.md) (Marketing Cloud Next) or [Configure the iOS SDK](https://developer.salesforce.com/docs/mc_engagement/mc_engagement_integrate_ios/mc_engagement_integrate_ios_configure.md) (Marketing Cloud Engagement).

2. Update Android apps to initialize the inbox feature module.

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
        .build(this@Application)

    // pushFeatureModuleConfig and inAppMessagingFeatureModuleConfig are unchanged.

    // New in version 2: Inbox is a standalone feature module.
    inboxFeatureModuleConfig = InboxFeatureConfig.builder()
        .setInboxEnabled(true)
        .setMarkMessageReadOnInboxNotificationOpen(true)
        .build()
}) { initStatus ->
    Log.i("SFMC", "SFMC SDK initialization status: $initStatus")
}
```

3. Update iOS apps to initialize the inbox feature module.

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

4. Find native initialization files, and verify your final setup.

```
rg "setInboxEnabled|setMarkMessageReadOnInboxNotificationOpen|InboxFeatureConfig" android ios
```

## See Also

- [Upgrade Checklist for Version 2](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/flutter-migration-checklist-v2.md)
- [Inbox reference](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/flutter-inbox.html)
