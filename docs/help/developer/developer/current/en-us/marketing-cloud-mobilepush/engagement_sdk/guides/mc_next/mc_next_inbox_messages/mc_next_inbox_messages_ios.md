---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e30fe532ca9640a50fcb5f90faabb539959798c92a72eb84b5efbc546758f9ba
title: Implement Mobile Inbox on iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_inbox_messages/mc_next_inbox_messages_ios.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages_ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f8a31ff04c88fadd4ff451fb970c542670c4a557a7773e069adc02cc1a6d699
products:
  - Marketing Cloud Engagement
---
# Implement Mobile Inbox on iOS

Add Mobile Inbox to an iOS app that uses the Mobile App Messaging SDK. Your app configures the Inbox feature module, gets messages from the SDK, displays them in its own Inbox UI, and reports read, delete, open, and tap activity.

For an overview of how Mobile Inbox works, see [Mobile Inbox](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages.md).

## Before You Begin

- Integrate version 3.0.0 or later of the Mobile App Messaging SDK, and add the `InboxFeatureSDK` module. See [Integrate the Mobile App Messaging SDK with CocoaPods](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_ios/mc_next_integrate_ios_cocoapods.md), [Swift Package Manager](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_ios/mc_next_integrate_ios_spm.md), or [manual integration](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_integrate_ios/mc_next_integrate_ios_manual.md).
- To send Inbox activity to Marketing Cloud Next, turn on analytics. Call `setAnalyticsEnabled(true)` on `MobileAppMessagingConfigBuilder`.

## Configure the Inbox Feature Module

The Inbox feature module isn't part of the Mobile App Messaging configuration. Configure Mobile App Messaging, create an `InboxFeatureConfig` object with `InboxFeatureConfigBuilder`, and pass both to `ConfigBuilder`.

```swift
import SFMCSDK
import MobileAppMessagingSDK
import InboxFeatureSDK

let mamConfiguration = MobileAppMessagingConfigBuilder(appId: mamAppID)
    .setAccessToken(mamAccessToken)
    .setMAMUrl(mamURL)
    .setTenantId(mamTenantId)
    .setAnalyticsEnabled(true)
    .build()

let inboxConfiguration = InboxFeatureConfigBuilder()
    .setMarkMessageReadOnInboxNotificationOpen(true)
    .setUnreadMessageBadgeEnabled(true)
    .build()

let config = ConfigBuilder()
    .setMAM(config: mamConfiguration)
    .setInboxFeature(config: inboxConfiguration)
    .build()

SFMCSdk.initializeSdk(config)
```

| Setting                                     | Description                                                                                                                                                                                        |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `setMarkMessageReadOnInboxNotificationOpen` | When `true` (default), the SDK marks the matching message as read when the user taps an Alert + Inbox notification from Marketing Cloud Engagement. Applies only to apps that also use MobilePush. |
| `setUnreadMessageBadgeEnabled`              | When `true` (default), the SDK adds the unread Inbox message count to the app icon badge. When `false`, your app manages the badge for Inbox messages.                                             |

For more information about the badge count, see [Manage the App Icon Badge on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_push_notifications/mc_next_push_notifications_ios_badging.md).

## Identify the User

Inbox messages from Marketing Cloud Next belong to the identified user. Set the party identification number when the user signs in.

```swift
import SFMCSDK

SFMCSdk.identity.edit { model in
    model.partyIdentificationNumber = "USER_PARTY_ID"
    return model
}
```

Changing the identity doesn't fetch new messages, so call `refreshMessages` after you change it. For more information, see [Set the Party Identifier](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_register_contacts_devices/mc_next_register_contacts_devices_party_id.md).

## Get the Inbox Feature

Call every Inbox method inside `InboxFeature.requestSdk`. The callback receives `nil` until the Inbox feature module is operational.

```swift
import InboxFeatureSDK

InboxFeature.requestSdk { inbox in
    guard let inbox else { return }
    let messages = inbox.getAllMessages()
}
```

While the module isn't operational or Mobile Inbox is turned off:

- Methods that get messages return an empty array, and count methods return `0`.
- Methods that mark messages as read or deleted return `false`.
- The SDK ignores tracking calls.
- `refreshMessages` completes with `false`.

## Get Messages

Active messages are within their start and end dates and aren't deleted.

| Method                      | Returns          | Description                       |
| --------------------------- | ---------------- | --------------------------------- |
| `getAllMessages()`          | `[InboxMessage]` | Active messages, read and unread. |
| `getUnreadMessages()`       | `[InboxMessage]` | Active messages that aren't read. |
| `getReadMessages()`         | `[InboxMessage]` | Active messages that are read.    |
| `getDeletedMessages()`      | `[InboxMessage]` | Messages that are deleted.        |
| `getAllMessagesCount()`     | `Int`            | The number of active messages.    |
| `getUnreadMessagesCount()`  | `Int`            | The number of unread messages.    |
| `getReadMessagesCount()`    | `Int`            | The number of read messages.      |
| `getDeletedMessagesCount()` | `Int`            | The number of deleted messages.   |

Build your Inbox UI from `getAllMessages()`, and sort messages by `sendDate`. The SDK doesn't provide a table view data source.

## Mark Messages as Read or Deleted

| Method                                                      | Returns | Description                                                                    |
| ----------------------------------------------------------- | ------- | ------------------------------------------------------------------------------ |
| `markMessageRead(id:)` or `markMessageRead(message:)`       | `Bool`  | Marks a message as read. A deleted message stays deleted.                      |
| `markMessageDeleted(id:)` or `markMessageDeleted(message:)` | `Bool`  | Deletes a message. If a message is both read and deleted, deleted wins.        |
| `markAllMessagesRead()`                                     | `Bool`  | Marks all messages as read. Returns `false` when there are no unread messages. |
| `markAllMessagesDeleted()`                                  | `Bool`  | Deletes all messages. Returns `false` when there's nothing to delete.          |

The SDK stores read and deleted status on the device. If the SDK data is reset, for example when the user deletes and reinstalls the app, the status is reset too.

## Refresh Messages

To reload messages from Marketing Cloud Next, call `refreshMessages`. To protect the server, the SDK throttles refresh requests. A refresh completes with `success` set to `false` and a `producer` of `MessageProducer.mobileAppMessaging` in these cases:

- Your app requests a refresh too soon after the previous one.
- Mobile Inbox is turned off.
- The Inbox feature module isn't operational.
- The server returns a `429` response.

The completion handler runs once, on the main queue. If the SDK refuses the refresh before it starts, the completion handler runs on the calling thread.

```swift
InboxFeature.requestSdk { inbox in
    guard let inbox else { return }
    inbox.refreshMessages { success, producer in
        // success is false on throttle, 429, disabled, or not operational
    }
}
```

To get notified about successful downloads, register an `InboxResponseDelegate` with `registerInboxResponseDelegate(_:)`. The SDK keeps the delegate until you call `unregisterInboxResponseDelegate`. The SDK doesn't report failures to the delegate. Implement `inboxMessagesDidChange(_:source:)` to reload your Inbox UI.

```swift
func inboxMessagesDidChange(_ messages: [InboxMessage], source: MessageProducer) {
    // Main queue, after the SDK stores the messages from Mobile App Messaging
}
```

The `messages` array is empty when the server returns no messages, or when the messages belong to a user other than the current identity.

When an Inbox push notification arrives while the app is in the foreground, call `refreshMessages` so that the list matches the server.

## Display Message Content

Each message is an `InboxMessage` object. Optional properties are `nil` when the server doesn't send them.

| Property                           | Type               | Description                                                                                                                                                                                                                                              |
| ---------------------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `messageId`                        | `String`           | The unique message identifier.                                                                                                                                                                                                                           |
| `messageType`                      | `InboxMessageType` | `advanced` for a Mobile Inbox message, or `pcti` for a Copy Push Notification to Inbox message. Messages from Marketing Cloud Engagement can also be `legacy`.                                                                                           |
| `source`                           | `String?`          | The name of the module that the message came from.                                                                                                                                                                                                       |
| `audienceType`                     | `String`           | `DEVICE` (default) or `USER`. The SDK passes through unknown values.                                                                                                                                                                                     |
| `subject`, `subtitle`, `message`   | `InboxText?`       | The message title, subtitle, and body. Read the `text` property.                                                                                                                                                                                         |
| `action`                           | `InboxAction`      | The message action. See [Handle Actions and Buttons](#handle-actions-and-buttons).                                                                                                                                                                       |
| `buttons`                          | `[InboxButton]?`   | The message buttons. Each button has an `id`, `index`, `text`, and `action`. `nil` when the message has no buttons.                                                                                                                                      |
| `custom`                           | `String?`          | Custom data sent with the message.                                                                                                                                                                                                                       |
| `customKeys`                       | `[String: Any]?`   | Custom key-value pairs. If a key appears multiple times, the last value wins.                                                                                                                                                                            |
| `sound`                            | `String?`          | The sound name sent with the message.                                                                                                                                                                                                                    |
| `media`                            | `InboxMedia?`      | The message media, with `url`, `altText`, `mimeType`, and `type` properties. `type` is `IMAGE`, `VIDEO`, `AUDIO`, or `OTHER`. Use `mimeType` for the exact format. For example, an animated GIF has a `type` of `IMAGE` and a `mimeType` of `image/gif`. |
| `notificationMessage`              | `[String: Any]?`   | The raw push payload, when the message was delivered by a push notification.                                                                                                                                                                             |
| `read`, `deleted`                  | `Bool`             | The read and deleted status.                                                                                                                                                                                                                             |
| `countInBadge`                     | `Bool`             | Whether the message counts toward the app icon badge. Defaults to `true` when the server doesn't send it.                                                                                                                                                |
| `startDate`, `endDate`, `sendDate` | `Date?`            | The message dates, in UTC. Messages outside their start and end dates aren't included in active lists.                                                                                                                                                   |

## Handle Actions and Buttons

The message action is `message.action`. Each button in `message.buttons` has its own `action`. The action's `type` is a raw string. For Marketing Cloud Next messages, `type` can be any value defined on `InboxActionType`. The SDK passes through unknown values, so include a `default` case when you handle the type.

| Constant                      | Value          | `action.value`                                                                                 |
| ----------------------------- | -------------- | ---------------------------------------------------------------------------------------------- |
| `InboxActionType.none`        | `NONE`         | No action. Also used when there's no URL.                                                      |
| `InboxActionType.webUrl`      | `WEB_URL`      | A web URL.                                                                                     |
| `InboxActionType.appUrl`      | `APP_URL`      | A deep link in your app.                                                                       |
| `InboxActionType.landingPage` | `LANDING_PAGE` | A landing page URL.                                                                            |
| `InboxActionType.clipboard`   | `CLIPBOARD`    | Text to copy to the clipboard.                                                                 |
| `InboxActionType.other`       | `OTHER`        | An action that the server couldn't classify. For Marketing Cloud Engagement messages, the URL. |

Messages from Marketing Cloud Engagement use only `NONE` (no URL) or `OTHER` (`action.value` is the URL).

## Track Opens and Taps

The SDK reports read and delete actions automatically when you call `markMessageRead`, `markMessageDeleted`, `markAllMessagesRead`, or `markAllMessagesDeleted`. To record other activity, call these methods:

- `trackMessageOpenEvent(_:)` records that the user opened a message. It doesn't mark the message as read. To mark the message as read, also call `markMessageRead(message:)`.
- `trackMessageInteractionEvent(_:interaction:)` records a tap on the message action or on a button. Use this method only for Marketing Cloud Next messages. For `.cta`, pass `id: nil`. The SDK ignores any ID that you pass. For `.button`, pass the `id` of the `InboxButton`.

This example records an open and marks the message as read, and then records a tap on the message action and on a button. In the example, `message` is the `InboxMessage` that the user opened, and `button` is the `InboxButton` that the user tapped.

```swift
import InboxFeatureSDK

InboxFeature.requestSdk { inbox in
    guard let inbox else { return }

    // The user opens a message
    inbox.trackMessageOpenEvent(message)
    inbox.markMessageRead(message: message)

    // The user taps the message action
    inbox.trackMessageInteractionEvent(
        message,
        interaction: InboxMessageInteraction(type: .cta, id: nil)
    )

    // The user taps a button
    inbox.trackMessageInteractionEvent(
        message,
        interaction: InboxMessageInteraction(type: .button, id: button.id)
    )
}
```

The SDK sends Inbox analytics only when `setAnalyticsEnabled(true)` is set on `MobileAppMessagingConfigBuilder`. While Mobile Inbox is turned off, the SDK ignores tracking calls.

## Turn Mobile Inbox On or Off at Run Time

To turn Mobile Inbox on or off, call `setInboxEnabled(_:)`. To check the current state, call `isInboxEnabled()`.

```swift
InboxFeature.requestSdk { inbox in
    guard let inbox else { return }
    inbox.setInboxEnabled(false)
    let enabled = inbox.isInboxEnabled()
}
```

Turning off Mobile Inbox cancels any refresh that's waiting to run. The SDK keeps the messages that it already downloaded.

## Reference Documentation

- [InboxFeature](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html)
- [Inbox Message Details](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/SFMCSdk/12.0/Inbox%20Message%20Details.html)

## See Also

- [Mobile Inbox](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages.md)
- [Push Notifications for iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_push_notifications/mc_next_push_notifications_ios.md)
- [Manage the App Icon Badge on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_push_notifications/mc_next_push_notifications_ios_badging.md)
- [Enable and Use Analytics on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_next_analytics/mc_next_analytics_ios.md)
- [Implement Mobile Inbox on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_inbox_messages_android.md)
