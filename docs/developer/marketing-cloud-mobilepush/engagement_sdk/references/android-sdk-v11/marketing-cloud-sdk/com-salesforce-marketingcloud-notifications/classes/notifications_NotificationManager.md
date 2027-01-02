---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e768594904c27f48279c959480de824eee8d44dd9f18971431f57f05533b7d8
title: NotificationManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-notifications/classes/notifications_NotificationManager.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/notifications_NotificationManager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fa0447d36b1870d2af49c6bf2e574cc108788e6cf0af4f7748ef6e5dbe1f217
products:
  - Marketing Cloud Engagement
---
# NotificationManager

**Package:** `com.salesforce.marketingcloud.notifications`

**SDK Version:** 11.0.0

## Description

An abstract class for managing push notifications in the Salesforce Marketing Cloud Android SDK.

## Constructor

```kotlin
constructor()
```

## Properties

### DEFAULT_CHANNEL_ID

```kotlin
val DEFAULT_CHANNEL_ID: String = "com.salesforce.marketingcloud.DEFAULT_CHANNEL"
```

The SDK's default notification channel identifier.

### DEFAULT_FOREGROUND_CHANNEL_ID

```kotlin
val DEFAULT_FOREGROUND_CHANNEL_ID: String = "com.salesforce.marketingcloud.DEFAULT_FOREGROUND_CHANNEL"
```

The SDK's default foreground notification channel identifier.

## Methods

### areNotificationsEnabled

```kotlin
abstract fun areNotificationsEnabled(): Boolean
```

Returns the current notification enablement status.

**Returns:** `Boolean` - true if notifications are enabled, false otherwise

---

### enableNotifications

```kotlin
abstract fun enableNotifications()
```

Activates SDK notifications.

---

### disableNotifications

```kotlin
abstract fun disableNotifications()
```

Deactivates SDK notifications.

---

### createDefaultNotificationChannel

```kotlin
open fun createDefaultNotificationChannel(context: Context): String
```

Creates the SDK's default channel if it doesn't exist.

**Parameters:**

- `context: Context` - The application context

**Returns:** `String` - The channel ID

```kotlin
open fun createDefaultNotificationChannel(context: Context, forceRecreate: Boolean): String
```

Creates the SDK's default channel, optionally forcing recreation.

**Parameters:**

- `context: Context` - The application context
- `forceRecreate: Boolean` - If true, recreates the channel even if it exists

**Returns:** `String` - The channel ID

---

### createForegroundNotificationChannel

```kotlin
open fun createForegroundNotificationChannel(context: Context): String
```

Creates the foreground channel if it doesn't exist.

**Parameters:**

- `context: Context` - The application context

**Returns:** `String` - The foreground channel ID

---

### cancelNotificationMessage

```kotlin
open fun cancelNotificationMessage(context: Context, message: NotificationMessage)
```

Dismisses the notification for the specified message.

**Parameters:**

- `context: Context` - The application context
- `message: NotificationMessage` - The notification message to cancel

---

### extractMessage

```kotlin
open fun extractMessage(intent: Intent): NotificationMessage?
```

Retrieves the NotificationMessage from an Intent.

**Parameters:**

- `intent: Intent` - The intent containing the notification message

**Returns:** `NotificationMessage?` - The extracted notification message, or null if not present

---

### getDefaultNotificationBuilder

```kotlin
open fun getDefaultNotificationBuilder(
    context: Context,
    message: NotificationMessage,
    channelId: String,
    smallIconResId: Int
): NotificationCompat.Builder
```

Constructs a Builder with SDK default settings.

**Parameters:**

- `context: Context` - The application context
- `message: NotificationMessage` - The notification message to display
- `channelId: String` - The notification channel ID
- `smallIconResId: Int` - Resource ID for the small icon

**Returns:** `NotificationCompat.Builder` - A configured notification builder

---

### redirectIntentForAnalytics

```kotlin
open fun redirectIntentForAnalytics(
    context: Context,
    openIntent: PendingIntent,
    message: NotificationMessage,
    autoCancel: Boolean
): PendingIntent
```

Creates a PendingIntent that routes through analytics tracking.

**Parameters:**

- `context: Context` - The application context
- `openIntent: PendingIntent` - The original intent to wrap
- `message: NotificationMessage` - The notification message
- `autoCancel: Boolean` - Whether to auto-cancel the notification

**Returns:** `PendingIntent` - A pending intent with analytics tracking

```kotlin
open fun redirectIntentForAnalytics(
    context: Context,
    openIntent: PendingIntent,
    message: NotificationMessage,
    autoCancel: Boolean,
    bundle: Bundle?
): PendingIntent
```

Extended version accepting an optional Bundle parameter.

**Parameters:**

- `context: Context` - The application context
- `openIntent: PendingIntent` - The original intent to wrap
- `message: NotificationMessage` - The notification message
- `autoCancel: Boolean` - Whether to auto-cancel the notification
- `bundle: Bundle?` - Optional bundle with additional data

**Returns:** `PendingIntent` - A pending intent with analytics tracking

---

### registerNotificationMessageDisplayedListener

```kotlin
abstract fun registerNotificationMessageDisplayedListener(
    listener: NotificationMessageDisplayedListener
)
```

Adds a display listener to receive notification display events.

**Parameters:**

- `listener: NotificationMessageDisplayedListener` - The listener to register

---

### unregisterNotificationMessageDisplayedListener

```kotlin
abstract fun unregisterNotificationMessageDisplayedListener(
    listener: NotificationMessageDisplayedListener
)
```

Removes a display listener.

**Parameters:**

- `listener: NotificationMessageDisplayedListener` - The listener to unregister

---

### setShouldShowNotificationListener

```kotlin
abstract fun setShouldShowNotificationListener(
    listener: ShouldShowNotificationListener?
)
```

Sets a listener to control notification display decisions.

**Parameters:**

- `listener: ShouldShowNotificationListener?` - The listener to set, or null to remove

## Nested Interfaces

### NotificationBuilder

Customizes notification creation via NotificationCustomizationOptions.

#### setupNotificationBuilder

```kotlin
@NonNull
abstract fun setupNotificationBuilder(
    @NonNull context: Context,
    @NonNull notificationMessage: NotificationMessage
): NotificationCompat.Builder
```

Provides the notification builder to use when displaying a notification message.

**Parameters:**

- `context` (`Context`) - Android context
- `notificationMessage` (`NotificationMessage`) - The notification message being displayed

**Returns:** `NotificationCompat.Builder`

### NotificationChannelIdProvider

Supplies channel IDs via NotificationCustomizationOptions.

#### getNotificationChannelId

```kotlin
@NonNull
abstract fun getNotificationChannelId(
    @NonNull context: Context,
    @NonNull notificationMessage: NotificationMessage
): String
```

Provides the notification channel ID to use for the `notificationMessage`.

**Parameters:**

- `context` (`Context`) - Android context
- `notificationMessage` (`NotificationMessage`) - The notification message being displayed

**Returns:** `String` - The notification channel ID

### NotificationLaunchIntentProvider

Provides launch intents via NotificationCustomizationOptions.

#### getNotificationPendingIntent

```kotlin
@Nullable
abstract fun getNotificationPendingIntent(
    @NonNull context: Context,
    @NonNull notificationMessage: NotificationMessage
): PendingIntent
```

Provides a `PendingIntent` for the destination to open when the user opens a notification.

**Parameters:**

- `context` (`Context`) - Android context
- `notificationMessage` (`NotificationMessage`) - The notification message being opened

**Returns:** `PendingIntent`

### NotificationMessageDisplayedListener

Receives notification display events.

#### onNotificationMessageDisplayed

```kotlin
abstract fun onNotificationMessageDisplayed(@NonNull message: NotificationMessage)
```

Called when an `android.app.Notification` is displayed from a `NotificationMessage`.

**Parameters:**

- `message` (`NotificationMessage`) - The message that was displayed

### ShouldShowNotificationListener

Controls notification display logic.

#### shouldShowNotification

```kotlin
abstract fun shouldShowNotification(@NonNull message: NotificationMessage): Boolean
```

Before the SDK presents a notification, it checks for an implementation of this interface and uses the return value to decide whether to display the message.

**Parameters:**

- `message` (`NotificationMessage`) - The message that would be displayed

**Returns:** `Boolean` - `true` to display the message; `false` otherwise
