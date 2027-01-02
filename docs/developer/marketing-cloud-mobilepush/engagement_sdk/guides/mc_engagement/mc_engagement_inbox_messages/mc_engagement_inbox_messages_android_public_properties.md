---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ada04770c4ca4c085b005f01ac242e455c217060f3003e1caa18bbbdbe3d975c
title: Public Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_inbox_messages/mc_engagement_inbox_messages_android_public_properties.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_android_public_properties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b06391663f4100d2c8cb9550f27d0e0b49dac309aeb26d50b750263107a5cb0
products:
  - Marketing Cloud Engagement
---
# Public Properties

The Salesforce Engagement SDK offers convenience methods for retrieving inbox messages. The methods and the message properties depend on your SDK version.


**SDK v12**


In version 12, call these methods on the `InboxMessageManager`. To get the manager, call `getInboxMessageManager()` inside `InboxFeature.requestSdk`, as shown in [Implement Inbox Messaging on Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_android.md).

- `getMessages`
- `getUnreadMessages`
- `getReadMessages`
- `getDeletedMessages`

These methods are annotated `@WorkerThread`, so call them off the main thread. Each method returns a list of [`com.salesforce.marketingcloud.inboxmodels.InboxMessage`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/12.0/inboxmodelsmodule/com.salesforce.marketingcloud.inboxmodels/-inbox-message/index.html) objects, newest first. If your app also uses the Mobile App Messaging SDK, the list includes Marketing Cloud Next messages. To tell them apart, check the `source` property.

### Message Properties

| Property              | Type                  | Nullable | Description                                                                                                                                                        |
| --------------------- | --------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `id`                  | String                | No       | The unique message identifier.                                                                                                                                     |
| `messageType`         | `InboxMessageType`    | No       | `LEGACY` for Inbox 1.0, `ADV` for Inbox 2.0, or `PCTI` for Copy Push Notification to Inbox. Use `.index` for the integer value used in earlier versions.           |
| `source`              | `Event.Producer`      | No       | `MCE_MODULE` for Marketing Cloud Engagement messages.                                                                                                              |
| `audienceType`        | String                | No       | `DEVICE` for Marketing Cloud Engagement messages.                                                                                                                  |
| `subject`             | `InboxStyledText`     | Yes      | The message subject. Read the `text` property.                                                                                                                     |
| `subtitle`            | `InboxStyledText`     | Yes      | The inbox subtitle. Read the `text` property. In version 11 and earlier, this property held the push subtitle.                                                     |
| `inboxMessage`        | `InboxStyledText`     | Yes      | The message body. Read the `text` property.                                                                                                                        |
| `action`              | `InboxAction`         | No       | The message action. For Marketing Cloud Engagement messages, `action.type` is `OTHER`, with the URL in `action.value`, or `NONE` if there's no URL.                |
| `media`               | `InboxMedia`          | Yes      | The message media, with a non-null `url`, `altText`, `mediaType`, and `mimeType`.                                                                                  |
| `notificationMessage` | `NotificationMessage` | Yes      | The push content (title, alert, and subtitle) for Copy Push Notification to Inbox and Alert + Inbox messages. `null` for inbox-only messages and deleted messages. |
| `custom`              | String                | Yes      | Custom data sent with the message.                                                                                                                                 |
| `customKeys`          | `Map<String, String>` | Yes      | Custom key-value pairs.                                                                                                                                            |
| `sound`               | String                | Yes      | The sound name sent with the message.                                                                                                                              |
| `read`                | Boolean               | No       | The read status. To change it, call `setMessageRead`.                                                                                                              |
| `deleted`             | Boolean               | No       | The deleted status. To change it, call `deleteMessage`.                                                                                                            |
| `startDateUtc`        | Date                  | Yes      | The message start date.                                                                                                                                            |
| `endDateUtc`          | Date                  | Yes      | The message end date.                                                                                                                                              |
| `sendDateUtc`         | Date                  | Yes      | The date the message was sent.                                                                                                                                     |

Version 12 removes the `title`, `alert`, and `inboxSubtitle` properties. Use `notificationMessage?.title`, `notificationMessage?.alert`, and `subtitle?.text` instead. The `action` property replaces `url`.

To detect a Copy Push Notification to Inbox message, check `messageType == InboxMessage.InboxMessageType.PCTI`. Don't check whether `notificationMessage` is `null`, because Alert + Inbox messages also have a `notificationMessage`.

For the full list of version 12 changes, see [Inbox Messaging in Android Apps That Use SDK Version 12](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_upgrade/mc_engagement_upgrade_android_v12_inbox_messaging.md).

### Sort Inbox Messages by Sent Date

The methods return messages newest first. To sort inbox messages differently in your custom inbox implementation, use the value of `sendDateUtc`.


**SDK v11 and earlier**


- [`getAllMessages`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages.inbox/-inbox-message-manager/get-messages.html)
- [`getUnreadMessages`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages.inbox/-inbox-message-manager/get-unread-messages.html)
- [`getReadMessages`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages.inbox/-inbox-message-manager/get-read-messages.html)
- [`getDeletedMessages`](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages.inbox/-inbox-message-manager/get-deleted-messages.html)

Each method returns a list of `InboxMessage` Objects. A consuming application can access these properties within each message object.

### Message Properties

| Key                   | Type                  | Nullable | SDK Version Availability |
| --------------------- | --------------------- | -------- | ------------------------ |
| `alert`               | String                | Yes      | Version 8 and later      |
| `custom`              | String                | Yes      | Version 8 and later      |
| `customKeys`          | `Map<String, String>` | Yes      | Version 8 and later      |
| `deleted`             | Boolean               | No       | Version 8 and later      |
| `endDateUtc`          | Date                  | Yes      | Version 8 and later      |
| `id`                  | String                | No       | Version 8 and later      |
| `inboxMessage`        | String                | Yes      | Version 9 and later      |
| `inboxMessageType`    | Int                   | Yes      | Version 9 and later      |
| `inboxSubtitle`       | String                | Yes      | Version 9 and later      |
| `media`               | InboxMessage.Media    | Yes      | Version 8 and later      |
| `notificationMessage` | NotificationMessage   | Yes      | Version 9 and later      |
| `read`                | Boolean               | No       | Version 8 and later      |
| `sendDateUtc`         | Date                  | Yes      | Version 8 and later      |
| `sound`               | String                | Yes      | Version 8 and later      |
| `startDateUtc`        | Date                  | Yes      | Version 8 and later      |
| `subject`             | String                | Yes      | Version 8 and later      |
| `subtitle`            | String                | Yes      | Version 8 and later      |
| `title`               | String                | Yes      | Version 8 and later      |
| `url`                 | String                | Yes      | Version 8 and later      |

The `inboxMessageType` classifies inbox messages using integer values to represent different types. A value of `1` indicates an Inbox 1.0 message, `2` signifies an Inbox 2.0 message, and `3` represents a Copy Push Notification to Inbox message. This attribute applies to Inbox 1.0, Inbox 2.0, and Copy Push Notification to Inbox messages. Additionally, `inboxSubtitle` and `inboxMessage` are available to Inbox 2.0, while `notificationMessage` is specific to Copy Push Notification to Inbox messages.

The remaining properties in the message dictionary, such as `contentType` and `requestId`, are reserved for internal use. Don't use these properties in your app.

### Sort Inbox Messages by Sent Date

To sort inbox messages in your custom inbox implementation, use the value of [sendDateUtc](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages.inbox/-inbox-message/send-date-utc.html) from the Inbox Message returned by [getMessages](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages.inbox/-inbox-message-manager/get-messages.html).


