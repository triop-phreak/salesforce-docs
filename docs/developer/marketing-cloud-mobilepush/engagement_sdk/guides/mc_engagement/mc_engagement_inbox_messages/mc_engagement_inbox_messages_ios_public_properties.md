---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ad4f722cf5af463dcabf9fdcba37a1bd7d5a39d1a6abd0a6621774a9e41abd6
title: Public Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_inbox_messages/mc_engagement_inbox_messages_ios_public_properties.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_ios_public_properties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6acac9dbed4ae09b030832b673841d43c80d0901e6316ebd24299d7532e4ea8
products:
  - Marketing Cloud Engagement
---
# Public Properties

The SDK offers convenience methods for retrieving inbox messages. The methods and the message properties depend on your SDK version.


**SDK v12**


In version 12, call these methods on the `InboxFeature` object that `InboxFeature.requestSdk` passes to its callback, as shown in [Implement Inbox Messaging on iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_inbox_messages_ios.md):

- `getAllMessages()`
- `getUnreadMessages()`
- `getReadMessages()`
- `getDeletedMessages()`

Each method returns an array of `InboxMessage` objects. `getAllMessages()` returns only active messages: messages that aren't deleted and that are inside their start and end dates. If inbox messaging is turned off, the methods return an empty array. To get counts, call `getAllMessagesCount()`, `getUnreadMessagesCount()`, `getReadMessagesCount()`, or `getDeletedMessagesCount()`.

### Message Properties

Read the properties on each `InboxMessage` object. Don't subscript the message as a dictionary. Optional properties are `nil` when the server doesn't send them.

| Property              | Type               | Notes                                                                                                                                                                                                                        |
| --------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `messageId`           | String             | The unique message identifier. Replaces the `id` dictionary key.                                                                                                                                                             |
| `messageType`         | `InboxMessageType` | `legacy` for Inbox 1.0, `advanced` for Inbox 2.0, or `pcti` for Copy Push Notification to Inbox. Replaces `inboxMessageType`.                                                                                                |
| `source`              | String?            | The name of the module that the message came from.                                                                                                                                                                           |
| `audienceType`        | String             | `DEVICE` for Marketing Cloud Engagement messages.                                                                                                                                                                            |
| `subject`             | `InboxText?`       | The message subject. Use `subject?.text`.                                                                                                                                                                                    |
| `subtitle`            | `InboxText?`       | The inbox subtitle. Use `subtitle?.text`. Replaces `inboxSubtitle`.                                                                                                                                                          |
| `message`             | `InboxText?`       | The message body. Use `message?.text`. Replaces `inboxMessage`.                                                                                                                                                              |
| `action`              | `InboxAction`      | The message action. Replaces `url`. For Marketing Cloud Engagement messages, `action.type` is `OTHER`, with the URL in `action.value`, or `NONE` if there's no URL.                                                          |
| `media`               | `InboxMedia?`      | The message media, with `url`, `altText`, `mimeType`, and `type` (`IMAGE`, `VIDEO`, `AUDIO`, or `OTHER`). To find the exact format, check `mimeType`. For example, a GIF has the type `IMAGE` and the MIME type `image/gif`. |
| `notificationMessage` | [String: Any]?     | The push payload, for messages delivered by push, including Copy Push Notification to Inbox messages.                                                                                                                        |
| `custom`              | String?            | Custom data sent with the message.                                                                                                                                                                                           |
| `customKeys`          | [String: Any]?     | Custom key-value pairs. If a key is duplicated, the SDK uses the last value.                                                                                                                                                 |
| `sound`               | String?            | The sound name sent with the message.                                                                                                                                                                                        |
| `read`                | Bool               | The read status.                                                                                                                                                                                                             |
| `deleted`             | Bool               | The deleted status.                                                                                                                                                                                                          |
| `countInBadge`        | Bool               | Whether the unread message counts toward the app icon badge. Defaults to `true` when the server doesn't send it.                                                                                                             |
| `startDate`           | Date?              | The message start date, in UTC. Replaces `startDateUtc`.                                                                                                                                                                     |
| `endDate`             | Date?              | The message end date, in UTC. Replaces `endDateUtc`.                                                                                                                                                                         |
| `sendDate`            | Date?              | The date the message was sent, in UTC. Replaces `sendDateUtc`.                                                                                                                                                               |

Version 12 removes the `alert`, `subtitle`, and `title` keys from version 11. Use the `alert`, `subtitle`, and `title` values in `notificationMessage` instead. The internal keys `contentType`, `messageDeleted`, `messageHash`, `requestId`, `statusDirty`, and `name` aren't part of the `InboxMessage` model.

For more information, see the [InboxFeature reference](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/appledocs/InboxFeatureSdk/1.0/Classes/InboxFeature.html). For the full list of version 12 changes, see [Inbox Messaging in iOS Apps That Use SDK Version 12](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement_upgrade/mc_engagement_upgrade_ios_v12_inbox_messaging.md).

### Sort Inbox Messages by Sent Date

To sort inbox messages in your inbox implementation, use the value of `sendDate`.


**SDK v11 and earlier**


In SDK version 11 and earlier, the SDK offers these convenience methods for retrieving inbox messages:

- [getAllMessages](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/marketingcloudsdk.html#getallmessages)
- [getUnreadMessages](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/marketingcloudsdk.html#getunreadmessages)
- [getReadMessages](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/marketingcloudsdk.html#getreadmessages)
- [getDeletedMessages](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/marketingcloudsdk.html#getdeletedmessages)

### Message Properties

Each method returns an array of dictionaries. Each dictionary within the array represents a message. This table lists the properties returned in these dictionaries.

| Key                   | Data Type      | Notes                                                                                                                                                                                                                                                        |
| --------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `alert`               | String?        | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `contentType`         | String?        | For internal SDK use. Don't use in consuming applications.                                                                                                                                                                                                   |
| `custom`              | String?        | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `deleted`             | Boolean        | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `endDateUtc`          | Date?          | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `id`                  | String?        | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `inboxMessage`        | String?        | Available in SDK v9 and later.                                                                                                                                                                                                                               |
| `inboxMessageType`    | Int?           | Classifies inbox messages using integer values to represent different types. A value of `1` indicates an Inbox 1.0 message, `2` signifies an Inbox 2.0 message, and `3` represents a Copy Push Notification to Inbox message. Available in SDK v9 and later. |
| `inboxSubtitle`       | String?        | Only present when `inboxMessageType` is 2. Available in SDK v9 and later.                                                                                                                                                                                    |
| `messageDeleted`      | String?        | For internal SDK use. Don't use in consuming applications.                                                                                                                                                                                                   |
| `messageHash`         | String?        | For internal SDK use. Don't use in consuming applications.                                                                                                                                                                                                   |
| `name`                | String?        | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `notificationMessage` | [String: Any]? | The message content for a Copy Push Notification to Inbox message. Only present when `inboxMessageType` is 3. Available in SDK v9 and later.                                                                                                                 |
| `read`                | Boolean        | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `requestId`           | String?        | For internal SDK use. Don't use in consuming applications.                                                                                                                                                                                                   |
| `sound`               | String?        | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `startDateUtc`        | Date?          | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `statusDirty`         | String?        | For internal SDK use. Don't use in consuming applications.                                                                                                                                                                                                   |
| `subject`             | String?        | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `subtitle`            | String?        | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `title`               | String?        | Available in SDK v8 and later.                                                                                                                                                                                                                               |
| `url`                 | String?        | Available in SDK v8 and later.                                                                                                                                                                                                                               |

### Sort Inbox Messages by Sent Date

To sort inbox messages in your inbox implementation, use the value of `sendDateUtc` from the inbox message returned by `getAllMessages` and other getters.


