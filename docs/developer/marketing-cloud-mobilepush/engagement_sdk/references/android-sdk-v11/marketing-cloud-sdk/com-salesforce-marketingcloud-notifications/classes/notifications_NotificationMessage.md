---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e829d9c70876c8d11329961891612373f2fdd9f18157bb41d1882d47ce16c52
title: NotificationMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-notifications/classes/notifications_NotificationMessage.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/notifications_NotificationMessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b884ca927d1053e819569c61880d45c6a24adb4a38c8be40be0e33ad6d6bffe
products:
  - Marketing Cloud Engagement
---
# NotificationMessage

**Package:** `com.salesforce.marketingcloud.notifications`

**Inheritance:** `Parcelable`

A data class representing a notification message in the Salesforce Marketing Cloud SDK.

## Declaration

```kotlin
data class NotificationMessage : Parcelable
```

---

## Nested Types

### Sound

```kotlin
enum Sound : Enum<NotificationMessage.Sound>
```

Enumeration for notification sound types.

The enum has these values:

- `CUSTOM`
- `DEFAULT`
- `NONE`

### Trigger

```kotlin
enum Trigger : Enum<NotificationMessage.Trigger>
```

Enumeration for notification trigger types.

The enum has these values:

- `PUSH`
- `GEOFENCE`
- `BEACON`
- `DOWNLOAD`

### Type

```kotlin
enum Type : Enum<NotificationMessage.Type>
```

Enumeration for notification message types.

The enum has these values:

- `OPEN_DIRECT`
- `CLOUD_PAGE`
- `OTHER`

---

## Properties

### alert

```kotlin
@JvmField
val alert: String
```

The alert message text.

### custom

```kotlin
@JvmField
val custom: String?
```

Custom data associated with the notification (nullable).

### customKeys

```kotlin
@JvmField
val customKeys: Map<String, String>
```

A map of custom key-value pairs.

### id

```kotlin
@JvmField
val id: String
```

The unique identifier for the notification message.

### mediaAltText

```kotlin
@JvmField
val mediaAltText: String?
```

Alternative text for media content (nullable).

### mediaUrl

```kotlin
@JvmField
val mediaUrl: String?
```

URL for media content (nullable).

### payload

```kotlin
@JvmField
val payload: Map<String, String>?
```

Additional payload data as a map (nullable).

### region

```kotlin
@JvmField
val region: Region?
```

The geographic region associated with the notification (nullable).

### requestId

```kotlin
@JvmField
val requestId: String?
```

The request identifier (nullable).

### richFeatures

```kotlin
@JvmField
val richFeatures: RichFeatures?
```

Rich notification features (nullable).

### sound

```kotlin
@JvmField
val sound: NotificationMessage.Sound
```

The sound setting for the notification.

### soundName

```kotlin
@JvmField
val soundName: String?
```

The name of the custom sound file (nullable).

### subtitle

```kotlin
@JvmField
val subtitle: String?
```

The notification subtitle (nullable).

### title

```kotlin
@JvmField
val title: String?
```

The notification title (nullable).

### trigger

```kotlin
@JvmField
val trigger: NotificationMessage.Trigger
```

The trigger type for the notification.

### type

```kotlin
@JvmField
val type: NotificationMessage.Type
```

The type of notification message.

### url

```kotlin
@JvmField
val url: String?
```

URL associated with the notification (nullable).

---

## Functions

### toJson

```kotlin
fun toJson(): JSONObject
```

Converts the notification message to a JSON object.

**Returns:** A `JSONObject` representation of the notification message.
