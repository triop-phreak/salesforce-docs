---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33d3a26eefba2ce817ea7dd9b9bfe330cdf1265a1c78d59fbdb163f33fa94446
title: InboxMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-messages-inbox/classes/messages-inbox_InboxMessage.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/messages-inbox_InboxMessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d68fc771580460ee31d477504c6d5d9673baf5493c128376b505be73f21e601a
products:
  - Marketing Cloud Engagement
---
# InboxMessage

**Package:** `com.salesforce.marketingcloud.messages.inbox`

**Type:** Data Class (Kotlin)

**SDK Version:** 11.0.0

## Description

The `InboxMessage` class is a data class from the Salesforce Marketing Cloud Unified SDK that represents an inbox message within the marketing cloud messaging system. It encapsulates all the properties and metadata associated with messages stored in the Marketing Cloud inbox.

## Class Declaration

```kotlin
data class InboxMessage(
    val id: String,
    requestId: String? = null,
    messageHash: String? = null,
    val subject: String? = null,
    val title: String? = null,
    val alert: String? = null,
    val sound: String? = null,
    val media: InboxMessage.Media? = null,
    val startDateUtc: Date? = null,
    val endDateUtc: Date? = null,
    val sendDateUtc: Date? = null,
    val url: String?,
    val custom: String? = null,
    val customKeys: Map<String, String>? = null,
    val subtitle: String? = null,
    val inboxMessage: String? = null,
    val inboxSubtitle: String? = null,
    var notificationMessage: NotificationMessage? = null,
    viewCount: Int = 0,
    val messageType: Int?,
    var deleted: Boolean = false
)
```

## Constructor

### Primary Constructor

The class has a single primary constructor with the following parameters:

| Parameter             | Type                   | Default  | Description                       |
| --------------------- | ---------------------- | -------- | --------------------------------- |
| `id`                  | `String`               | Required | Unique identifier for the message |
| `requestId`           | `String?`              | `null`   | Optional request identifier       |
| `messageHash`         | `String?`              | `null`   | Optional message hash             |
| `subject`             | `String?`              | `null`   | Message subject                   |
| `title`               | `String?`              | `null`   | Message title                     |
| `alert`               | `String?`              | `null`   | Alert text                        |
| `sound`               | `String?`              | `null`   | Sound identifier                  |
| `media`               | `InboxMessage.Media?`  | `null`   | Associated media content          |
| `startDateUtc`        | `Date?`                | `null`   | Message start date (UTC)          |
| `endDateUtc`          | `Date?`                | `null`   | Message end date (UTC)            |
| `sendDateUtc`         | `Date?`                | `null`   | Message send date (UTC)           |
| `url`                 | `String?`              | Required | Associated URL                    |
| `custom`              | `String?`              | `null`   | Custom data string                |
| `customKeys`          | `Map<String, String>?` | `null`   | Custom key-value pairs            |
| `subtitle`            | `String?`              | `null`   | Message subtitle                  |
| `inboxMessage`        | `String?`              | `null`   | Inbox-specific message content    |
| `inboxSubtitle`       | `String?`              | `null`   | Inbox-specific subtitle           |
| `notificationMessage` | `NotificationMessage?` | `null`   | Associated notification message   |
| `viewCount`           | `Int`                  | `0`      | Number of times viewed            |
| `messageType`         | `Int?`                 | Required | Type identifier for the message   |
| `deleted`             | `Boolean`              | `false`  | Deletion status flag              |

## Properties

All properties are annotated with `@JvmField` for Java interoperability.

### Immutable Properties (val)

#### `id: String`

Unique message identifier.

#### `subject: String?`

Message subject text.

#### `title: String?`

Message title.

#### `alert: String?`

Alert text for the message.

#### `sound: String?`

Sound identifier associated with the message.

#### `media: InboxMessage.Media?`

Media content associated with the message.

#### `startDateUtc: Date?`

Message start date in UTC.

#### `endDateUtc: Date?`

Message end date in UTC.

#### `sendDateUtc: Date?`

Message send date in UTC.

#### `url: String?`

Associated URL for the message.

#### `custom: String?`

Custom data string.

#### `customKeys: Map<String, String>?`

Custom key-value pairs for additional metadata.

#### `subtitle: String?`

Message subtitle.

#### `inboxMessage: String?`

Inbox-specific message content.

#### `inboxSubtitle: String?`

Inbox-specific subtitle.

#### `messageType: Int?`

Type identifier for the message.

### Mutable Properties (var)

#### `notificationMessage: NotificationMessage?`

Associated notification message object.

#### `deleted: Boolean`

Deletion status flag (default: `false`).

#### `read: Boolean`

Read status of the message (derived property).

## Methods

As a Kotlin data class, `InboxMessage` automatically provides the following methods:

### `copy()`

Creates a copy of the message with optionally modified properties.

```kotlin
fun copy(
    id: String = this.id,
    requestId: String? = this.requestId,
    messageHash: String? = this.messageHash,
    // ... all other parameters
): InboxMessage
```

### `equals(other: Any?): Boolean`

Compares this message with another object for equality.

### `hashCode(): Int`

Generates a hash code for the message.

### `toString(): String`

Returns a string representation of the message.

### Component Functions

Component functions for destructuring declarations (e.g., `component1()`, `component2()`, etc.).

## Nested Types

### InboxMessageType

```kotlin
enum InboxMessageType : Enum<InboxMessage.InboxMessageType>
```

Represents the type of an inbox message.

#### Enum values

- `LEGACY` - The inbox message contains a CloudPage URL.
- `ADV` - The inbox message can contain a URL, which isn't necessarily a CloudPage URL.
- `PCTI` - The inbox message is a Push-Copy-To-Inbox message.

#### Properties

`InboxMessageType` has one property, `index`, which is the index associated with the type.

```kotlin
val index: Int
```

#### Companion

```kotlin
object Companion
```

The companion object has one function, `fromIndex`.

```kotlin
fun fromIndex(index: Int): InboxMessage.InboxMessageType?
```

Retrieves the `InboxMessageType` associated with the given index.

**Parameters:**

- `index` (`Int`) - The index of the type

**Returns:** `InboxMessage.InboxMessageType?`

### Media

```kotlin
data class Media
```

Represents media content associated with an inbox message.

## Related Classes

- **`NotificationMessage`** (`com.salesforce.marketingcloud.notifications`) - Associated notification message type

## See Also

- [Marketing Cloud Android SDK Documentation](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/)
- [Inbox Messaging Guide](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/inbox-messages.html)
