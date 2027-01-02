---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4cdb2b0e8f621806d97b455e1c69df565db773dbb69aa286c30941618925454
title: NotificationMessage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels/classes/pushmodels_NotificationMessage.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels_NotificationMessage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3c57b03bc55f63a35a3ae196fc871b5928d6b0ba810c2e4dae3334a7bf0b863
products:
  - Marketing Cloud Engagement
---
# NotificationMessage

**Package:** `com.salesforce.marketingcloud.pushmodels`

**Module:** Push Models Module v1.0.2

A data class representing a notification message in the Salesforce Marketing Cloud Unified SDK.

## Declaration

```kotlin
data class NotificationMessage : Parcelable
```

## Nested Types

### Sound

```kotlin
enum Sound : Enum<NotificationMessage.Sound>
```

Enumeration representing sound options for notifications.

**Entries:**

- `CUSTOM`
- `DEFAULT`
- `NONE`

### Trigger

```kotlin
enum Trigger : Enum<NotificationMessage.Trigger>
```

Enumeration representing trigger types for notifications.

**Entries:**

- `PUSH`
- `GEOFENCE`
- `BEACON`
- `DOWNLOAD`

### Type

```kotlin
enum Type : Enum<NotificationMessage.Type>
```

Enumeration representing notification message types.

**Entries:**

- `OPEN_DIRECT`
- `CLOUD_PAGE`
- `OTHER`

## Properties

### alert

```kotlin
@JvmField
val alert: String
```

The alert text for the notification.

### channelId

```kotlin
@JvmField
val channelId: String?
```

**Available since:** Engagement SDK 12.0.0 and Mobile App Messaging SDK 1.3.0. This property isn't available in version 11 of the SDK.

Optional Android notification channel ID from the FCM data key `_ci`. The value is `null` if the payload doesn't include `_ci`.

The value is case-sensitive, and the SDK preserves it exactly as received, including empty strings and whitespace. The SDK doesn't validate or normalize the value, and it never creates a notification channel for it.

If you don't configure a `NotificationManager.NotificationChannelIdProvider`, the Push Feature Module uses `android.app.NotificationManager.getNotificationChannel` to look up this exact ID. The SDK uses the channel only if it already exists on the device. If the channel doesn't exist or the lookup fails, the SDK uses its default channel.

If you configure a `NotificationManager.NotificationChannelIdProvider`, the provider chooses the channel, and the SDK doesn't automatically use this ID. Your provider can read this value.

### context

```kotlin
@JvmField
val context: String?
```

Optional context information for the notification.

### custom

```kotlin
@JvmField
val custom: String?
```

Optional custom data string.

### customKeys

```kotlin
@JvmField
val customKeys: Map<String, String>
```

Map of custom key-value pairs.

### id

```kotlin
@JvmField
val id: String
```

Unique identifier for the notification message.

### mediaAltText

```kotlin
@JvmField
val mediaAltText: String?
```

Optional alternative text for media content.

### mediaUrl

```kotlin
@JvmField
val mediaUrl: String?
```

Optional URL for media content.

### payload

```kotlin
@JvmField
val payload: Map<String, String>?
```

Optional map containing payload data.

### propertyBag

```kotlin
@JvmField
val propertyBag: String?
```

Optional property bag string.

### region

```kotlin
@JvmField
val region: Region?
```

Optional region information.

### requestId

```kotlin
@JvmField
val requestId: String?
```

Optional request identifier.

### richFeatures

```kotlin
@JvmField
val richFeatures: RichFeatures?
```

Optional rich notification features.

### sound

```kotlin
@JvmField
val sound: NotificationMessage.Sound
```

Sound configuration for the notification.

### soundName

```kotlin
@JvmField
val soundName: String?
```

Optional custom sound name.

### subtitle

```kotlin
@JvmField
val subtitle: String?
```

Optional subtitle text.

### title

```kotlin
@JvmField
val title: String?
```

Optional title text.

### trigger

```kotlin
@JvmField
val trigger: NotificationMessage.Trigger
```

Trigger type for the notification.

### type

```kotlin
@JvmField
val type: NotificationMessage.Type
```

Type of the notification message.

### url

```kotlin
@JvmField
val url: String?
```

Optional URL associated with the notification.

### visibility

```kotlin
@JvmField
val visibility: Visibility?
```

**Available since:** Engagement SDK 12.0.0 and Mobile App Messaging SDK 1.3.0. This property isn't available in version 11 of the SDK.

Optional lock-screen visibility from the payload key `_vs`. The SDK applies it with `NotificationCompat.Builder.setVisibility`. The value is `null` if the payload doesn't include `_vs`, and the builder's default visibility, typically private, stays in effect.

On Android 8 and later, the notification channel's `lockscreenVisibility` setting is the upper limit. A notification can be more hidden than its channel, but never more visible. The SDK default channel uses `Notification.VISIBILITY_PRIVATE`, so `Visibility.PUBLIC` has no lock-screen effect unless you route the message to a channel that uses `Notification.VISIBILITY_PUBLIC`. To route messages to a channel, use a `NotificationManager.NotificationChannelIdProvider`.
