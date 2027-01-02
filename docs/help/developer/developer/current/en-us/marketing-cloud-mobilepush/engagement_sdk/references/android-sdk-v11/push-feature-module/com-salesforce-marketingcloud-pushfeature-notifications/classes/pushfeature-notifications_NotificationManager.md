---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a128ffcd0da6dbbf06bb77800940f7d2b8560d1521049f3c391aa81f9a55a2ee
title: NotificationManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature-notifications/classes/pushfeature-notifications_NotificationManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature-notifications_NotificationManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 899b8c88307bb4744a8264a79e60892f0ec88a5bcf0613280cf2dd5f979ce36f
products:
  - Marketing Cloud Engagement
---
# NotificationManager

## Package

`com.salesforce.marketingcloud.pushfeature.notifications`

## Overview

An abstract class for managing push notifications in the Salesforce Marketing Cloud SDK.

**Module:** Push Feature Module v2.0.0  
**SDK:** Salesforce Marketing Cloud Unified SDK 11.0.0  
**Platform:** androidJvm

---

## Constructor

### NotificationManager()

```kotlin
NotificationManager()
```

Default constructor with no parameters.

---

## Methods

### areNotificationsEnabled

```kotlin
fun areNotificationsEnabled(): Boolean
```

Returns whether notifications are currently enabled.

**Returns:** `Boolean` - true if notifications are enabled, false otherwise

---

### enableNotifications

```kotlin
fun enableNotifications()
```

Enables push notifications.

---

### disableNotifications

```kotlin
fun disableNotifications()
```

Disables push notifications.

---

### showNotificationMessage

```kotlin
fun showNotificationMessage(message: NotificationMessage)
```

Displays a notification message.

**Parameters:**

- `message`: `NotificationMessage` - The NotificationMessage to display

---

### setShouldShowNotificationListener

```kotlin
fun setShouldShowNotificationListener(listener: NotificationManager.ShouldShowNotificationListener?)
```

Sets a listener to determine if a notification should be displayed.

**Parameters:**

- `listener`: `NotificationManager.ShouldShowNotificationListener?` - The ShouldShowNotificationListener instance (nullable)

---

### registerNotificationMessageDisplayedListener

```kotlin
fun registerNotificationMessageDisplayedListener(listener: NotificationManager.NotificationMessageDisplayedListener)
```

Registers a listener for notification display events.

**Parameters:**

- `listener`: `NotificationManager.NotificationMessageDisplayedListener` - The NotificationMessageDisplayedListener to register

---

### unregisterNotificationMessageDisplayedListener

```kotlin
fun unregisterNotificationMessageDisplayedListener(listener: NotificationManager.NotificationMessageDisplayedListener)
```

Removes a previously registered listener.

**Parameters:**

- `listener`: `NotificationManager.NotificationMessageDisplayedListener` - The NotificationMessageDisplayedListener to unregister

---

## Nested Types

### Companion

```kotlin
object Companion
```

Static companion object.

#### DEFAULT_CHANNEL_ID

```kotlin
const val DEFAULT_CHANNEL_ID: String
```

The channel ID of the default notification channel that the SDK creates.

#### DEFAULT_FOREGROUND_CHANNEL_ID

```kotlin
const val DEFAULT_FOREGROUND_CHANNEL_ID: String
```

The channel ID of the default foreground notification channel that the SDK creates.

#### TAG

```kotlin
const val TAG: String
```

The log tag for `NotificationManager`.

#### addMessage

```kotlin
fun addMessage(intent: Intent, message: NotificationMessage): Intent
```

Adds a `NotificationMessage` to an `Intent`.

**Parameters:**

- `intent`: `Intent` - The intent to add the message to
- `message`: `NotificationMessage` - The notification message to add

**Returns:** `Intent` - The intent with the message added

#### cancelNotificationMessage

```kotlin
fun cancelNotificationMessage(context: Context, message: NotificationMessage?)
```

Cancels the notification associated with the provided message.

**Parameters:**

- `context`: `Context` - The application context
- `message`: `NotificationMessage?` - The message whose notification to cancel (nullable)

#### createDefaultNotificationChannel(context)

```kotlin
fun createDefaultNotificationChannel(context: Context): String
```

Creates the default notification channel that the SDK uses, only if the channel doesn't exist.

**Parameters:**

- `context`: `Context` - The application context

**Returns:** `String` - The channel ID of the created notification channel

#### createDefaultNotificationChannel(context, forceRecreate)

```kotlin
fun createDefaultNotificationChannel(context: Context, forceRecreate: Boolean): String
```

Creates the default notification channel that the SDK uses.

**Parameters:**

- `context`: `Context` - The application context
- `forceRecreate`: `Boolean` - If `true`, the SDK creates the channel even if it already exists. If you localize the SDK's default channel name string, `R.string.mcsdk_default_notification_channel_name`, pass `true` when the device language changes.

**Returns:** `String` - The channel ID of the created notification channel

#### createForegroundNotificationChannel

```kotlin
fun createForegroundNotificationChannel(context: Context): String
```

Creates the foreground notification channel that the SDK uses, only if the channel doesn't exist.

**Parameters:**

- `context`: `Context` - The application context

**Returns:** `String` - The channel ID of the created notification channel

#### extractMessage

```kotlin
fun extractMessage(intent: Intent): NotificationMessage?
```

Extracts the `NotificationMessage` from an `Intent`.

**Parameters:**

- `intent`: `Intent` - The intent used to launch an Android component from a push open

**Returns:** `NotificationMessage?` - The notification message, or `null` if the intent doesn't contain one

#### getDefaultNotificationBuilder

```kotlin
fun getDefaultNotificationBuilder(
    context: Context,
    message: NotificationMessage,
    channelId: String,
    @DrawableRes smallIconResId: Int
): NotificationCompat.Builder
```

Builds a `NotificationCompat.Builder` with the defaults that the SDK typically uses. The builder sets:

- Title text
- Alert text
- Small icon
- Large icon
- Big image
- Sound (only on devices running versions earlier than Android 8.0 [Oreo])

To receive open analytics when a user taps the notification, call `NotificationCompat.Builder.setContentIntent` and wrap the `PendingIntent` with `redirectIntentForAnalytics`.

**Parameters:**

- `context`: `Context` - The context that the SDK provides
- `message`: `NotificationMessage` - The message that the SDK provides
- `channelId`: `String` - The notification channel ID. If this channel doesn't exist, the notification isn't displayed on devices running Android 8.0 (Oreo) or later.
- `smallIconResId`: `Int` - The resource ID of the notification's small icon

**Returns:** `NotificationCompat.Builder`

#### redirectIntentForAnalytics

```kotlin
fun redirectIntentForAnalytics(
    context: Context,
    openIntent: PendingIntent,
    message: RemoteMessage,
    autoCancel: Boolean
): PendingIntent?

fun redirectIntentForAnalytics(
    context: Context,
    openIntent: PendingIntent,
    message: NotificationMessage,
    autoCancel: Boolean
): PendingIntent

fun redirectIntentForAnalytics(
    context: Context,
    openIntent: PendingIntent,
    message: NotificationMessage,
    autoCancel: Boolean,
    bundle: Bundle?
): PendingIntent
```

Returns a `PendingIntent` that redirects to the SDK's internal service to handle notification-opened analytics. After the SDK logs the analytic, it redirects the app to the provided `openIntent`.

**Parameters:**

- `context`: `Context` - The context to use to create the `PendingIntent`
- `openIntent`: `PendingIntent` - The intent to use when a user taps the notification
- `message`: `RemoteMessage` or `NotificationMessage` - The message associated with the notification
- `autoCancel`: `Boolean` - If `true`, the notification is cleared from the notification shade after a user taps it
- `bundle`: `Bundle?` - Optional extras (nullable)

**Returns:** `PendingIntent` (`PendingIntent?` for the `RemoteMessage` overload)

---

### NotificationBuilder

```kotlin
fun interface NotificationBuilder
```

Provides custom notification building. Used in `NotificationCustomizationOptions` during SDK initialization via `PushFeatureConfig.notificationCustomizationOptions`.

If you provide a builder, it must be complete. The SDK uses it as-is to display the notification. To make sure that your builder is complete, see the Android documentation for `NotificationCompat.Builder`.

With a builder, the SDK doesn't choose a notification channel. Set the channel on the builder that you return. Starting with Engagement SDK 12.0.0 and Mobile App Messaging SDK 1.3.0, the SDK also doesn't apply `NotificationMessage.channelId` when you use a builder.

#### setupNotificationBuilder

```kotlin
abstract fun setupNotificationBuilder(context: Context, notificationMessage: NotificationMessage): NotificationCompat.Builder
```

Provides the notification builder that the SDK uses to display a notification message.

**Parameters:**

- `context`: `Context` - The application context
- `notificationMessage`: `NotificationMessage` - The notification message to display

**Returns:** `NotificationCompat.Builder` - The complete builder for the notification

---

### NotificationChannelIdProvider

```kotlin
fun interface NotificationChannelIdProvider
```

Provides notification channel IDs on a per-message basis. Used in `NotificationCustomizationOptions`.

When you provide a channel ID provider, the provider chooses the channel for each message.

Starting with Engagement SDK 12.0.0 and Mobile App Messaging SDK 1.3.0, a message can specify a channel in `NotificationMessage.channelId`. The SDK doesn't automatically apply it when you provide a channel ID provider. To use the channel that the message specifies, read `notificationMessage.channelId` in your provider.

#### getNotificationChannelId

```kotlin
abstract fun getNotificationChannelId(context: Context, notificationMessage: NotificationMessage): String
```

Returns the ID of the notification channel to use for a notification message.

**Parameters:**

- `context`: `Context` - The application context
- `notificationMessage`: `NotificationMessage` - The notification message to display

**Returns:** `String` - The ID of the notification channel to use

---

### NotificationLaunchIntentProvider

```kotlin
fun interface NotificationLaunchIntentProvider
```

Provides intents for notification launches.

#### getNotificationPendingIntent

```kotlin
abstract fun getNotificationPendingIntent(context: Context, notificationMessage: NotificationMessage): PendingIntent?
```

Provides a `PendingIntent` for the destination to open when a user taps a notification. The SDK sets this value as the notification's content intent.

**Parameters:**

- `context`: `Context` - The application context
- `notificationMessage`: `NotificationMessage` - The notification message to display

**Returns:** `PendingIntent?` - The intent to use when a user taps the notification (nullable)

---

### NotificationMessageDisplayedListener

```kotlin
fun interface NotificationMessageDisplayedListener
```

Listens for notification display events.

#### onNotificationMessageDisplayed

```kotlin
abstract fun onNotificationMessageDisplayed(message: NotificationMessage)
```

Called when the SDK displays a notification message.

**Parameters:**

- `message`: `NotificationMessage` - The notification message that was displayed

---

### ShouldShowNotificationListener

```kotlin
fun interface ShouldShowNotificationListener
```

Queries whether a notification should be shown.

#### shouldShowNotification

```kotlin
abstract fun shouldShowNotification(message: NotificationMessage): Boolean
```

Called before the SDK displays a notification message, to decide whether to display it.

**Parameters:**

- `message`: `NotificationMessage` - The notification message to display

**Returns:** `Boolean` - `true` to display the notification, `false` to suppress it
