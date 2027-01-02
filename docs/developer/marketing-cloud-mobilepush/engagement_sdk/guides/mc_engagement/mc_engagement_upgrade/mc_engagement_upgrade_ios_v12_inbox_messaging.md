---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43d4d8104007200e089be1bf01affb73ec1468f54be1b0edbdeb325f95e16c76
title: Inbox Messaging in iOS Apps That Use SDK Version 12
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v12_inbox_messaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v12_inbox_messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec02eb4c1578bbafc834a7906c9dcb199952c8e5f67d9bff58c452f8c7600e39
products:
  - Marketing Cloud Engagement
---
# Inbox Messaging in iOS Apps That Use SDK Version 12

In version 12 of the SDK, Inbox messaging moves to the `InboxFeatureSDK` module. The MobilePush module no longer provides Inbox reads, counts, or methods that mark messages as read or deleted. Before you upgrade your Inbox code, [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v12.md) in your app.

## Overview

This migration involves these key changes:

- **New module and import:** Inbox methods are on `InboxFeature` in the `InboxFeatureSDK` module. See [Update Imports in iOS Apps That Use SDK Version 12](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v12_update_imports.md).
- **New configuration pattern:** You configure Inbox with `InboxFeatureConfigBuilder` when you initialize the SDK.
- **Updated notifications:** `InboxResponseDelegate` replaces the `NSNotificationCenter` Inbox notifications.
- **Updated message properties:** Methods return `InboxMessage` objects instead of dictionaries.
- **New analytics method:** To record an Inbox message open, call `trackMessageOpenEvent(_:)`.

## Configuration

In version 11, you enabled Inbox with `setInboxEnabled` on `MarketingCloudSdkConfigBuilder`, and automatic read-on-open with `setMarkMessageReadOnInboxNotificationOpen` on `PushConfigBuilder`. In version 12, configure Inbox with `InboxFeatureConfigBuilder`.

| Version 11                                                    | Version 12                                                                                                                                                                                                           |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `MarketingCloudSdkConfigBuilder.setInboxEnabled`              | To include the Inbox feature module, pass an `InboxFeatureConfig` object to `setInboxFeature` at initialization. To turn Inbox on or off at run time, use `InboxFeature.setInboxEnabled(_:)` and `isInboxEnabled()`. |
| `PushConfigBuilder.setMarkMessageReadOnInboxNotificationOpen` | `InboxFeatureConfigBuilder.setMarkMessageReadOnInboxNotificationOpen(_:)`. The default is `true`.                                                                                                                    |
| —                                                             | `InboxFeatureConfigBuilder.setUnreadMessageBadgeEnabled(_:)`. When `true`, the SDK adds the unread Inbox message count to the app icon badge. When `false`, your app manages the badge for Inbox messages.           |

```swift
let inboxConfiguration = InboxFeatureConfigBuilder()
    .setMarkMessageReadOnInboxNotificationOpen(true)
    .setUnreadMessageBadgeEnabled(true)
    .build()

let config = ConfigBuilder()
    .setEngagement(config: engagementConfiguration)
    .setInboxFeature(config: inboxConfiguration)
    .build()

SFMCSdk.initializeSdk(config)
```

**note:** If your app called `setInboxEnabled(false)` at run time in version 11, version 12 doesn't carry over that choice. After the upgrade, Inbox is turned on. To keep Inbox turned off for users who turned it off, store that choice in your app and call `setInboxEnabled(false)` again after the upgrade. A run-time choice made in version 12 is saved and applies on later launches. Either way, the SDK keeps the messages already stored on the device. The SDK moves them to the Inbox feature module and shows them whenever Inbox is turned on.

## Get the Inbox Feature

Call every Inbox method inside `InboxFeature.requestSdk`. The callback receives `nil` until the Inbox feature module is operational.

While the module isn't operational or Inbox is turned off:

- Methods that get messages return an empty array, and count methods return `0`.
- Methods that mark messages as read or deleted return `false`.
- `refreshMessages` completes with `false`.

```swift
import SFMCSDK
import MarketingCloudSDK
import InboxFeatureSDK

InboxFeature.requestSdk { inbox in
    guard let inbox else { return }
    let messages = inbox.getAllMessages()
}
```

Messages are `InboxMessage` objects, not dictionaries. The message identifier is `messageId`, which replaces the dictionary key `id`.

## Method Mapping

| Version 11 (`MarketingCloudSDK`)                                                                   | Version 12 (`InboxFeature`)                  | Notes                                                                                                                     |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `sfmc_getAllMessages`                                                                              | `getAllMessages() -> [InboxMessage]`         | Returns active messages: within their start and end dates and not deleted. Returns an empty array if Inbox is turned off. |
| `sfmc_getUnreadMessages`                                                                           | `getUnreadMessages() -> [InboxMessage]`      | —                                                                                                                         |
| `sfmc_getReadMessages`                                                                             | `getReadMessages() -> [InboxMessage]`        | —                                                                                                                         |
| `sfmc_getDeletedMessages`                                                                          | `getDeletedMessages() -> [InboxMessage]`     | —                                                                                                                         |
| `sfmc_getAllMessagesCount`                                                                         | `getAllMessagesCount() -> Int`               | —                                                                                                                         |
| `sfmc_getUnreadMessagesCount`                                                                      | `getUnreadMessagesCount() -> Int`            | —                                                                                                                         |
| `sfmc_getReadMessagesCount`                                                                        | `getReadMessagesCount() -> Int`              | —                                                                                                                         |
| `sfmc_getDeletedMessagesCount`                                                                     | `getDeletedMessagesCount() -> Int`           | —                                                                                                                         |
| `sfmc_markMessageWithIdRead:`                                                                      | `markMessageRead(id:) -> Bool`               | A deleted message stays deleted.                                                                                          |
| `sfmc_markMessageWithIdDeleted:`                                                                   | `markMessageDeleted(id:) -> Bool`            | If a message is both read and deleted when the status syncs, deleted wins.                                                |
| `sfmc_markMessageRead:` (dictionary)                                                               | `markMessageRead(message:) -> Bool`          | Pass the `InboxMessage` object, not a dictionary.                                                                         |
| `sfmc_markMessageDeleted:` (dictionary)                                                            | `markMessageDeleted(message:) -> Bool`       | —                                                                                                                         |
| `sfmc_markAllMessagesRead`                                                                         | `markAllMessagesRead() -> Bool`              | Returns `false` when there are no unread messages.                                                                        |
| `sfmc_markAllMessagesDeleted`                                                                      | `markAllMessagesDeleted() -> Bool`           | Returns `false` when there's nothing to delete.                                                                           |
| `sfmc_refreshMessages`                                                                             | `refreshMessages(_:)`                        | See [Refresh Messages](#refresh-messages).                                                                                |
| `SFMCInboxMessagesRefreshCompleteNotification` and `SFMCInboxMessagesNewInboxMessagesNotification` | `registerInboxResponseDelegate(_:)`          | See [Refresh Messages](#refresh-messages).                                                                                |
| Table view data source and delegate (removed in version 9)                                         | Build your own list from `getAllMessages()`  | Still not provided.                                                                                                       |
| —                                                                                                  | `trackMessageOpenEvent(_:)`                  | Records an open. Doesn't mark the message as read.                                                                        |
| —                                                                                                  | `setInboxEnabled(_:)` and `isInboxEnabled()` | Turn Inbox on or off at run time. Turning off Inbox doesn't delete downloaded messages.                                   |

## Refresh Messages

To reload Inbox messages, call `refreshMessages`. To protect the server, the SDK throttles refresh requests. The refresh completes with `false` and `MessageProducer.engagement` when the SDK throttles the request, when Inbox is turned off, or when the module isn't operational.

The completion handler runs once, on the main queue, for both success and failure. If the SDK refuses the refresh before it starts, the completion handler runs on the calling thread. The SDK reports a server `429` response through the completion handler, not through the delegate.

```swift
inbox.refreshMessages { success, producer in
    // success is false on throttle, 429, disabled, or not operational
}
```

Replace the version 11 `NSNotificationCenter` Inbox notifications with an `InboxResponseDelegate`. To get notified about successful downloads, register an object that conforms to `InboxResponseDelegate`, and implement `inboxMessagesDidChange(_:source:)`. The SDK keeps the delegate until you call `unregisterInboxResponseDelegate`. The SDK doesn't report failures to the delegate.

```swift
InboxFeature.requestSdk { inbox in
    inbox?.registerInboxResponseDelegate(self)
}

func inboxMessagesDidChange(_ messages: [InboxMessage], source: MessageProducer) {
    // Runs on the main queue. Reload your inbox list.
}
```

The `messages` array can be empty when the server returns no messages.

## Alert + Inbox Messages

- The push payload doesn't contain every Inbox field. The full message is available after a refresh.
- When `setMarkMessageReadOnInboxNotificationOpen` is `true` (default), the SDK marks the message as read when the user opens the Inbox notification.
- When an Alert + Inbox notification arrives while the app is in the foreground, call `refreshMessages` so that the list matches the server.
- When an Alert + Inbox notification arrives, the badge count increases by two: one for the alert and one for the Inbox message.

## Message Properties

Version 11 returned `[String: Any]` dictionaries. Version 12 returns `InboxMessage` objects. Read properties on the object instead of subscripting a dictionary.

| Version 11 dictionary key                                                          | Version 12                            | Notes                                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                               | `messageId: String`                   | The server message ID. Required.                                                                                                                                                                                                          |
| `inboxMessageType` (`1`, `2`, `3`)                                                 | `messageType: InboxMessageType`       | `legacy`, `advanced`, or `pcti`.                                                                                                                                                                                                          |
| `subject`                                                                          | `subject: InboxText?`                 | Use `subject?.text`.                                                                                                                                                                                                                      |
| `inboxSubtitle`                                                                    | `subtitle: InboxText?`                | Use `subtitle?.text`.                                                                                                                                                                                                                     |
| `inboxMessage`                                                                     | `message: InboxText?`                 | The message body. Use `message?.text`.                                                                                                                                                                                                    |
| `alert`                                                                            | Removed                               | Use the `alert` value in `notificationMessage`.                                                                                                                                                                                           |
| `subtitle`                                                                         | Removed                               | Use the `subtitle` value in `notificationMessage`.                                                                                                                                                                                        |
| `title`                                                                            | Removed                               | Use the `title` value in `notificationMessage`.                                                                                                                                                                                           |
| `url`                                                                              | `action: InboxAction`                 | For Marketing Cloud Engagement messages, `action.type` is `OTHER` (`action.value` is the URL) or `NONE` (no URL). Marketing Cloud Engagement messages don't use `WEB_URL`, `APP_URL`, `LANDING_PAGE`, or `CLIPBOARD`.                     |
| `custom`                                                                           | `custom: String?`                     | —                                                                                                                                                                                                                                         |
| `custom` keys                                                                      | `customKeys: [String: Any]?`          | Custom key-value pairs. If a key appears more than once, the last value wins.                                                                                                                                                             |
| `notificationMessage`                                                              | `notificationMessage: [String: Any]?` | Present for messages delivered by push notification, including Copy Push Notification to Inbox messages.                                                                                                                                  |
| `read`                                                                             | `read: Bool`                          | —                                                                                                                                                                                                                                         |
| `deleted`                                                                          | `deleted: Bool`                       | —                                                                                                                                                                                                                                         |
| —                                                                                  | `countInBadge: Bool`                  | Whether the message counts toward the app icon badge. Defaults to `true` when the server doesn't send it.                                                                                                                                 |
| `sound`                                                                            | `sound: String?`                      | —                                                                                                                                                                                                                                         |
| `startDateUtc`                                                                     | `startDate: Date?`                    | Messages before this date aren't included in active lists.                                                                                                                                                                                |
| `endDateUtc`                                                                       | `endDate: Date?`                      | Messages after this date aren't included in active lists.                                                                                                                                                                                 |
| `sendDateUtc`                                                                      | `sendDate: Date?`                     | Sort messages by this date, as you did with `sendDateUtc`.                                                                                                                                                                                |
| —                                                                                  | `source: String?`                     | The name of the module that the message came from.                                                                                                                                                                                        |
| —                                                                                  | `audienceType: String`                | `DEVICE` (default).                                                                                                                                                                                                                       |
| `mediaUrl`                                                                         | `media: InboxMedia?`                  | Has `url` (non-null), `altText`, `mimeType`, and `type` (`IMAGE`, `VIDEO`, `AUDIO`, or `OTHER`) properties. For the exact format, check `mimeType`. For example, an animated GIF has a `type` of `IMAGE` and a `mimeType` of `image/gif`. |
| `contentType`, `messageDeleted`, `messageHash`, `requestId`, `statusDirty`, `name` | Removed                               | These properties were internal or replaced.                                                                                                                                                                                               |

## Open Analytics

`trackMessageOpenEvent` records that the user opened a Marketing Cloud Engagement Inbox message. It doesn't mark the message as read. To mark the message as read, call `markMessageRead(message:)`, or rely on `setMarkMessageReadOnInboxNotificationOpen` for notification taps.

```swift
inbox.trackMessageOpenEvent(message)
inbox.markMessageRead(message: message)
```

**note:** Don't call `trackMessageInteractionEvent` for Marketing Cloud Engagement messages. That method is for Marketing Cloud Next messages only.

For more information, see [Implement Inbox Messaging on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_inbox_messages/mc_engagement_inbox_messages_ios.md).
