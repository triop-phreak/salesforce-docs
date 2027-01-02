---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34e9dfd08c50e73ab2cce6ccdbb4a3ceb471c0afa78975a761ba5009a66f39d0
title: NotificationCustomizationOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature-notifications/classes/pushfeature-notifications_NotificationCustomizationOptions.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature-notifications_NotificationCustomizationOptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4619f2cc3ce5cfbf60ba401ded492a75e07a86e80e79ab3b044b7c8ff127f6ca
products:
  - Marketing Cloud Engagement
---
# NotificationCustomizationOptions

## Package

`com.salesforce.marketingcloud.pushfeature.notifications`

## Description

This class manages notification customization settings for the SDK. It offers two approaches for customizing push notifications:

**Option 1 - Guided Approach**: Provide a small icon resource ID at minimum. Optionally add a `NotificationLaunchIntentProvider` for click handling or a `NotificationChannelIdProvider` for per-message channel assignment.

**Option 2 - Full Control**: Supply a `NotificationBuilder` to manage the complete notification setup, including:

- Creating the `NotificationCompat.Builder`
- Setting the notification channel
- Routing intents through SDK analytics via `NotificationManager.redirectIntentForAnalytics`

The SDK handles notification display in both scenarios.

## Class Declaration

```kotlin
class NotificationCustomizationOptions
```

## Properties

### channelIdProvider

```kotlin
val channelIdProvider: NotificationManager.NotificationChannelIdProvider?
```

Provider for determining notification channel IDs on a per-message basis.

### launchIntentProvider

```kotlin
val launchIntentProvider: NotificationManager.NotificationLaunchIntentProvider?
```

Provider for customizing the intent when a notification is clicked.

### notificationBuilder

```kotlin
val notificationBuilder: NotificationManager.NotificationBuilder?
```

Custom builder for complete control over notification creation.

### smallIconResId

```kotlin
val smallIconResId: Int
```

Resource ID for the notification's small icon.

## Nested Types

### Companion

```kotlin
object Companion
```

Companion object for the NotificationCustomizationOptions class. Use its `create` functions to build an instance of `NotificationCustomizationOptions`.

#### TAG

```kotlin
const val TAG: String
```

The log tag for `NotificationCustomizationOptions`.

#### create(smallIconResId)

```kotlin
fun create(@DrawableRes smallIconResId: Int): NotificationCustomizationOptions
```

Creates a `NotificationCustomizationOptions` instance from a small icon resource ID. This overload is the simplest approach to notifications in the SDK. The SDK handles everything else, including channel selection.

**Parameters:**

- `smallIconResId`: `Int` - The resource ID of the notification's small icon

**Returns:** `NotificationCustomizationOptions`

#### create(smallIconResId, launchIntentProvider, channelIdProvider)

```kotlin
fun create(
    @DrawableRes smallIconResId: Int,
    launchIntentProvider: NotificationManager.NotificationLaunchIntentProvider?,
    channelIdProvider: NotificationManager.NotificationChannelIdProvider?
): NotificationCustomizationOptions
```

Creates a `NotificationCustomizationOptions` instance from a small icon resource ID and optional launch intent and channel ID providers.

If you provide a `channelIdProvider`, the provider chooses the channel for each message. If you pass `null`, the SDK uses its default channel.

Starting with Engagement SDK 12.0.0 and Mobile App Messaging SDK 1.3.0, if you pass `null`, the SDK uses the channel in `NotificationMessage.channelId` if that channel exists on the device. Otherwise, it uses its default channel. If you provide a `channelIdProvider`, the SDK doesn't automatically apply `NotificationMessage.channelId`.

**Parameters:**

- `smallIconResId`: `Int` - The resource ID of the notification's small icon
- `launchIntentProvider`: `NotificationManager.NotificationLaunchIntentProvider?` - The provider for the intent that runs when a user taps the notification (nullable)
- `channelIdProvider`: `NotificationManager.NotificationChannelIdProvider?` - The provider for the notification channel ID of each message (nullable)

**Returns:** `NotificationCustomizationOptions`

#### create(notificationBuilder)

```kotlin
fun create(notificationBuilder: NotificationManager.NotificationBuilder): NotificationCustomizationOptions
```

Creates a `NotificationCustomizationOptions` instance from a `NotificationManager.NotificationBuilder` only. With this option, you handle the complete notification setup. The SDK doesn't choose a notification channel, so set the channel on the builder that you return. Starting with Engagement SDK 12.0.0 and Mobile App Messaging SDK 1.3.0, the SDK also doesn't apply `NotificationMessage.channelId` when you use a builder.

**Parameters:**

- `notificationBuilder`: `NotificationManager.NotificationBuilder` - The builder that creates each notification

**Returns:** `NotificationCustomizationOptions`

## See Also

- `NotificationManager.Companion.getDefaultNotificationBuilder`
- `NotificationManager.Companion.createDefaultNotificationChannel`
