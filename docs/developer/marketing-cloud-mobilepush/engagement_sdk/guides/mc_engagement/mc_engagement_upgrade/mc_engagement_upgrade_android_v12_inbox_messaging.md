---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb3fdd67a171cad3be80b1cdaf7accad048b729ddd6799f14e17381054ca2a2c
title: Inbox Messaging in Android Apps That Use SDK Version 12
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v12_inbox_messaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v12_inbox_messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 528435881b25ed2f3aa6e6320860af5ff39a21cd930def435a7c557ceb5c60e6
products:
  - Marketing Cloud Engagement
---
# Inbox Messaging in Android Apps That Use SDK Version 12

In version 12 of the SDK, Inbox messaging moves to the Inbox feature module (`com.salesforce.marketingcloud.inboxfeature`). `MarketingCloudSdk` no longer provides the `InboxMessageManager`. Before you upgrade your Inbox code, [update the configuration code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v12.md) in your app.

## Overview

This migration involves these key changes:

- **Package name changes:** Inbox classes moved to `com.salesforce.marketingcloud.inboxfeature` and `com.salesforce.marketingcloud.inboxmodels`. See [Update Imports in Android Apps That Use SDK Version 12](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v12_update_imports.md).
- **New configuration pattern:** You configure Inbox with `InboxFeatureConfig` when you configure the SDK. The Inbox settings were removed from `MarketingCloudConfig`.
- **Updated listeners:** `InboxResponseListener` and `InboxRefreshListener` callbacks include the server that the result came from.
- **Updated message properties:** Text properties are now styled text, push content moved to `notificationMessage`, and an action replaces the message URL.
- **Updated analytics:** Inbox open tracking moved from `AnalyticsManager` to `InboxMessageManager`.

## Get the Inbox Message Manager

Get the `InboxMessageManager` from `InboxFeature.requestSdk`. The Inbox feature module runs only when you pass `inboxFeatureModuleConfig`. If the module fails to initialize, the SDK doesn't call the `requestSdk` callback, and `InboxFeature.getInstance()` throws an `IllegalStateException`. Check `InboxFeature.isReady()` before you show your Inbox UI.

```kotlin
import com.salesforce.marketingcloud.inboxfeature.InboxFeature

InboxFeature.requestSdk { inboxFeature ->
  val inboxMessageManager = inboxFeature.getInboxMessageManager()
  // Use the inbox message manager
}
```

**note:** Don't call `trackMessageInteractionEvent` for Marketing Cloud Engagement messages. That method is for Marketing Cloud Next messages only.

## Configuration

In version 11, you enabled Inbox and automatic read-on-open on `MarketingCloudConfig.Builder`. In version 12, both settings are on `InboxFeatureConfig.Builder`, and the setters and their matching getters were removed from `MarketingCloudConfig`.

| Version 11                                                                                | Version 12                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `MarketingCloudConfig.Builder.setInboxEnabled`. Default `false`.                          | `InboxFeatureConfig.Builder.setInboxEnabled`. Default `true`. Pass the `InboxFeatureConfig` object as `inboxFeatureModuleConfig` (in Java, `setInboxFeatureModuleConfig`). Without it, the SDK doesn't initialize the Inbox feature module or move stored version 11 messages. |
| `MarketingCloudConfig.Builder.setMarkMessageReadOnInboxNotificationOpen`. Default `true`. | `InboxFeatureConfig.Builder.setMarkMessageReadOnInboxNotificationOpen`. Default `true`.                                                                                                                                                                                        |
| `InboxMessageManager.enableInbox`, `disableInbox`, and `isInboxEnabled`                   | `InboxFeature.enableInbox`, `disableInbox`, and `isInboxEnabled`. Also available on `InboxMessageManager`. The SDK saves the run-time choice, and it overrides `setInboxEnabled`.                                                                                              |

**note:** If your app called `disableInbox()` at run time in version 11, that choice isn't carried over to version 12. After the upgrade, Inbox follows the `setInboxEnabled` value in `InboxFeatureConfig`, which defaults to `true`. To keep Inbox turned off for users who turned it off, store that choice in your app and pass it to `setInboxEnabled` when you configure the SDK. Alternatively, call `disableInbox()` again after the upgrade. Messages already stored on the device are kept either way.

## Method Mapping

The method names on `InboxMessageManager` are the same as in version 11. What changed is how you get the manager, the listener signatures, threading, and some behavior.

| Version 11                                                                                          | Version 12                                               | Notes                                                                                                                                     |
| --------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `getMessages()`                                                                                     | `getMessages(): List<InboxMessage>`                      | `@WorkerThread`. Returns active messages: within their start and end dates and not deleted. Returns an empty list if Inbox is turned off. |
| `getUnreadMessages()`, `getReadMessages()`, `getDeletedMessages()`                                  | Same names, return `List<InboxMessage>`                  | `@WorkerThread`.                                                                                                                          |
| `getMessageCount()`, `getUnreadMessageCount()`, `getReadMessageCount()`, `getDeletedMessageCount()` | Same names, return `Int`                                 | `@WorkerThread`. Return `0` if Inbox is turned off.                                                                                       |
| `setMessageRead(InboxMessage)` or `setMessageRead(String)`                                          | `setMessageRead(message)` or `setMessageRead(messageId)` | No return value. A deleted message stays deleted and isn't marked as read. In version 11, it was marked as read.                          |
| `deleteMessage(InboxMessage)` or `deleteMessage(String)`                                            | `deleteMessage(message)` or `deleteMessage(messageId)`   | No return value.                                                                                                                          |
| `markAllMessagesRead()`                                                                             | `markAllMessagesRead()`                                  | Skips deleted messages. In version 11, deleted messages were also marked as read.                                                         |
| `markAllMessagesDeleted()`                                                                          | `markAllMessagesDeleted()`                               | —                                                                                                                                         |
| `refreshInbox(InboxRefreshListener)`                                                                | `refreshInbox(InboxRefreshListener?)`                    | The listener has a new `source` parameter. See [Refresh Messages](#refresh-messages).                                                     |
| `registerInboxResponseListener` and `unregisterInboxResponseListener`                               | Same names                                               | The listener has a new `source` parameter. Listeners stay registered while Inbox is turned off.                                           |
| —                                                                                                   | `unregisterInboxRefreshListener(listener)`               | New. Call it when the listener's owner is destroyed.                                                                                      |
| `AnalyticsManager.trackInboxOpenEvent(message)`                                                     | `trackMessageOpenEvent(message)`                         | Records an open. Doesn't mark the message as read. `trackInboxOpenEvent` was removed.                                                     |
| `InboxResponseListener.onInboxMessagesChanged(messages)`                                            | `onInboxMessagesChanged(messages, source)`               | Runs on the main thread, once per source, for successful fetches only.                                                                    |
| `InboxRefreshListener.onRefreshComplete(successful)`                                                | `onRefreshComplete(successful, source)`                  | Runs on the main thread, including when the SDK refuses the refresh.                                                                      |

## Refresh Messages

As in version 11, the SDK throttles refreshes that your app requests. A refresh completes with `successful = false` in these cases:

- The refresh is requested inside the throttle window.
- A refresh is already running.
- The server returns a `429` or `5xx` response.
- Inbox is turned off.

When the SDK refuses the refresh itself, for example because Inbox is turned off, `source` is `Event.Producer.INBOX_FEATURE_MODULE`.

The SDK calls the listener at most once for each server per `refreshInbox` call: `Event.Producer.MCE_MODULE` for Marketing Cloud Engagement, and `Event.Producer.MAM_MODULE` if your app also uses Marketing Cloud Next. The SDK calls the listener on the main thread, including when it refuses the refresh. In version 11, the SDK answered a refused refresh synchronously on the calling thread.

```kotlin
import com.salesforce.marketingcloud.inboxfeature.InboxFeature
import com.salesforce.marketingcloud.inboxfeature.InboxMessageManager

private val refreshListener = InboxMessageManager.InboxRefreshListener { successful, source ->
  // successful is false on throttle, 429, 5xx, disabled, or not operational
}

fun refresh() {
  InboxFeature.requestSdk { inboxFeature ->
    val inboxMessageManager = inboxFeature.getInboxMessageManager()
    inboxMessageManager.refreshInbox(refreshListener)
  }
}
```

Replace the version 11 single-argument listeners with the two-argument version 12 listeners. The SDK calls `InboxResponseListener` on the main thread after each successful fetch, including fetches that the SDK starts when the app comes into the foreground. The `messages` parameter contains only the messages from that `source`, so call `getMessages()` to get the complete list. The SDK doesn't report failures to this listener.

```kotlin
private val responseListener = InboxMessageManager.InboxResponseListener { messages, source ->
  // Main thread. Reload your inbox list.
}

fun startListening() {
  InboxFeature.requestSdk { inboxFeature ->
    val inboxMessageManager = inboxFeature.getInboxMessageManager()
    inboxMessageManager.registerInboxResponseListener(responseListener)
  }
}

// In a ViewModel, call this from onCleared. In an Activity, call it from onDestroy.
fun stopListening() {
  InboxFeature.requestSdk { inboxFeature ->
    val inboxMessageManager = inboxFeature.getInboxMessageManager()
    inboxMessageManager.unregisterInboxResponseListener(responseListener)
    inboxMessageManager.unregisterInboxRefreshListener(refreshListener)
  }
}
```

The SDK keeps a reference to the refresh listener after the refresh, so call `unregisterInboxRefreshListener` when the listener's owner is destroyed.

### Alert + Inbox Messages

- When an Alert + Inbox push notification arrives, the SDK adds the message to the Inbox right away. If the app is in the foreground, the SDK also starts a refresh, so an open Inbox list updates automatically, as in version 11.
- Until that refresh completes, the message has a `notificationMessage` with the push title, alert, and subtitle, but no `subject`. To show the push title, use the fallback in [Message Properties](#message-properties). The refresh replaces the message with the full server copy. The message `id` and its read and deleted status stay the same.
- Copy Push Notification to Inbox messages aren't added until the next refresh.
- When `setMarkMessageReadOnInboxNotificationOpen` is `true` (default), the SDK marks the matching message as read when the user taps an Inbox push notification from Marketing Cloud Engagement.

## Message Properties

Version 11 and version 12 both return `InboxMessage` objects, but the class moved packages and the text properties changed. Text properties are now `InboxStyledText`. Read their `text` property. Push content that was at the top level in version 11 is now only in `notificationMessage`.

| Version 11                                                                                       | Version 12                                             | Notes                                                                                                                                  |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| `id: String`                                                                                     | `id: String`                                           | Unchanged.                                                                                                                             |
| `subject: String?`                                                                               | `subject: InboxStyledText?`                            | Use `subject?.text`.                                                                                                                   |
| `subtitle: String?` (push subtitle)                                                              | `subtitle: InboxStyledText?` (Inbox subtitle)          | The meaning changed. The push subtitle is `notificationMessage?.subtitle`.                                                             |
| `inboxSubtitle: String?`                                                                         | Removed                                                | Use `subtitle?.text`.                                                                                                                  |
| `inboxMessage: String?`                                                                          | `inboxMessage: InboxStyledText?`                       | The message body. Use `inboxMessage?.text`.                                                                                            |
| `title: String?`                                                                                 | Removed                                                | Use `notificationMessage?.title`.                                                                                                      |
| `alert: String?`                                                                                 | Removed                                                | Use `notificationMessage?.alert`.                                                                                                      |
| `url: String?`                                                                                   | `action: InboxAction`                                  | For Marketing Cloud Engagement messages, `action.type` is `OTHER` (`action.value` is the URL) or `NONE` (no URL).                      |
| `notificationMessage: notifications.NotificationMessage?` (Copy Push Notification to Inbox only) | `notificationMessage: pushmodels.NotificationMessage?` | Read-only. Now also set for Alert + Inbox messages. `null` for Inbox-only messages, messages with no push alert, and deleted messages. |
| `messageType: Int?`                                                                              | `messageType: InboxMessageType`                        | A non-null enum: `LEGACY`, `ADV`, or `PCTI`. Use `.index` for the version 11 `Int` value.                                              |
| `media: Media?`                                                                                  | `media: InboxMedia?`                                   | `url` is now non-null. `altText` is unchanged.                                                                                         |
| `sound: String?`                                                                                 | `sound: String?`                                       | Unchanged. Use this property, not `notificationMessage.sound`.                                                                         |
| `custom: String?`, `customKeys: Map<String, String>?`                                            | Same                                                   | Unchanged.                                                                                                                             |
| `startDateUtc`, `endDateUtc`, `sendDateUtc: Date?`                                               | Same                                                   | Unchanged.                                                                                                                             |
| `read`, `deleted: Boolean`                                                                       | Same                                                   | Read-only for your app. Setting them changes only the local object. Use `setMessageRead` and `deleteMessage`.                          |
| —                                                                                                | `source: Event.Producer`                               | `MCE_MODULE` for Marketing Cloud Engagement messages, `MAM_MODULE` for Marketing Cloud Next messages.                                  |
| —                                                                                                | `audienceType: String`                                 | `DEVICE` for Marketing Cloud Engagement messages.                                                                                      |
| —                                                                                                | `buttons: List<InboxButton>?`                          | Marketing Cloud Next messages only.                                                                                                    |

**`subtitle` changed meaning.** In version 11, `subtitle` held the push notification subtitle, and `inboxSubtitle` held the Inbox subtitle. In version 12, `subtitle` holds the Inbox subtitle only, and the push subtitle is `notificationMessage?.subtitle`. Because `subtitle` is now an `InboxStyledText`, your code stops compiling. Don't only add `.text`, because the value now means something else.

**`notificationMessage` is set for more messages.** In version 11, `notificationMessage` was set only for Copy Push Notification to Inbox messages. In version 12, it's also set for Alert + Inbox messages. It's `null` for Inbox-only messages, for messages with no push alert, and for deleted messages. Don't check `notificationMessage != null` to detect Copy Push Notification to Inbox messages. Check `messageType == InboxMessage.InboxMessageType.PCTI` instead. An Alert + Inbox message has a `messageType` of `LEGACY` or `ADV`.

```kotlin
val title = message.subject?.text ?: message.notificationMessage?.title
val subtitle = message.subtitle?.text ?: message.notificationMessage?.subtitle
val body = message.inboxMessage?.text ?: message.notificationMessage?.alert
```

In Java, `subject`, `subtitle`, and `inboxMessage` are fields of type `InboxStyledText`. Read `message.subject.text` after a null check.

### Push Content in notificationMessage

`notificationMessage` is a read-only `com.salesforce.marketingcloud.pushmodels.NotificationMessage` object. Unlike the `InboxMessage` text properties, its text properties are plain strings, so don't read `.text`.

| Property                   | Type                          | Description                                       |
| -------------------------- | ----------------------------- | ------------------------------------------------- |
| `id`                       | `String`                      | The message ID.                                   |
| `requestId`                | `String?`                     | The request ID.                                   |
| `alert`                    | `String`                      | The push alert text. Never `null`.                |
| `title`                    | `String?`                     | The push title.                                   |
| `subtitle`                 | `String?`                     | The push subtitle.                                |
| `sound`                    | `NotificationMessage.Sound`   | `CUSTOM`, `DEFAULT`, or `NONE`.                   |
| `soundName`                | `String?`                     | The sound name when `sound` is `CUSTOM`.          |
| `url`                      | `String?`                     | The message URL.                                  |
| `mediaUrl`, `mediaAltText` | `String?`                     | The push media.                                   |
| `customKeys`               | `Map<String, String>`         | Custom key-value pairs.                           |
| `custom`                   | `String?`                     | The custom value.                                 |
| `richFeatures`             | `RichFeatures?`               | Rich push content, when the message has it.       |
| `propertyBag`              | `String?`                     | The property bag value, when the message has one. |
| `type`                     | `NotificationMessage.Type`    | Always `OTHER` for Inbox messages.                |
| `trigger`                  | `NotificationMessage.Trigger` | Always `DOWNLOAD` for Inbox messages.             |

In Java, these properties are fields. For example, use `message.notificationMessage.title`, not `getTitle()`. Check `message.notificationMessage` for `null` first.

The class moved from `com.salesforce.marketingcloud.notifications` to `com.salesforce.marketingcloud.pushmodels`. Its `Region` and `RichFeatures` types also moved to `com.salesforce.marketingcloud.pushmodels.Region` and `com.salesforce.marketingcloud.pushmodels.rich.RichFeatures`.

If a message arrived without a sound, `notificationMessage.sound` is `CUSTOM` with an empty `soundName`. To check whether a sound was sent, use `InboxMessage.sound`.

### Existing Messages

The first time the Inbox feature module initializes after the upgrade, the SDK moves stored version 11 messages, including their read and deleted status, to the Inbox feature module. No code changes are required. A stored Copy Push Notification to Inbox or Alert + Inbox message keeps its push title, alert, and subtitle in `notificationMessage`, and its Inbox subtitle in `subtitle`. The SDK moves messages only when you pass `inboxFeatureModuleConfig`.

## Open Analytics

`AnalyticsManager.trackInboxOpenEvent` was removed. Call `trackMessageOpenEvent` on the `InboxMessageManager` instead. This method records that the user opened a Marketing Cloud Engagement Inbox message. It doesn't mark the message as read. To mark the message as read, call `setMessageRead`, or rely on `setMarkMessageReadOnInboxNotificationOpen` for notification taps.

```kotlin
import com.salesforce.marketingcloud.inboxfeature.InboxFeature

InboxFeature.requestSdk { inboxFeature ->
  val inboxMessageManager = inboxFeature.getInboxMessageManager()
  inboxMessageManager.trackMessageOpenEvent(message)
  inboxMessageManager.setMessageRead(message)
}
```

## Other Behavior Changes

- **Background queries:** The methods that get messages and counts are annotated `@WorkerThread`. Call them off the main thread.
- **Deleted is final:** A deleted message can't be marked as read, and `markAllMessagesRead` skips deleted messages. In version 11, a deleted message could be marked as read.
- **Read and deleted sync:** As in version 11, the SDK sends the read and deleted status of Marketing Cloud Engagement messages to the server with a status update.
- **Disabled Inbox:** While Inbox is turned off, the `InboxMessageManager` stays available. Methods that get messages return empty results. The SDK ignores read, delete, and tracking calls, and `refreshInbox` completes with `successful = false`. Listeners stay registered. The SDK keeps stored messages and shows them again when you turn Inbox back on.

For more information, see [Implement Inbox Messaging on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_inbox_messages/mc_engagement_inbox_messages_android.md).
