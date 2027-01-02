---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d0f9602e175bab5f52a51c4547d4b916de3128fc7e12a2d5a64653871204dcd
title: ProximityNotificationCustomizer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-notifications/classes/notifications_ProximityNotificationCustomizer.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/notifications_ProximityNotificationCustomizer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1763863c895b8b79db4e70116a0451779439b58103ff6fd3fb56edc721c52a33
products:
  - Marketing Cloud Engagement
---
# ProximityNotificationCustomizer

**Package:** `com.salesforce.marketingcloud.notifications`

**Available since:** SDK version 11.0.0 (also available in 10.0.0)

## Overview

An open class that extends `NotificationCustomizer` for handling proximity-based notifications in the Salesforce Marketing Cloud SDK.

## Class Declaration

```kotlin
open class ProximityNotificationCustomizer : NotificationCustomizer
```

## Constructors

### ProximityNotificationCustomizer

```kotlin
constructor(
    @NonNull smallIconResId: Int,
    @Nullable channelIdProvider: NotificationManager.NotificationChannelIdProvider
)
```

Creates a new instance of ProximityNotificationCustomizer.

**Parameters:**

- `smallIconResId` - `Int` (@NonNull) - Resource ID for the notification's small icon
- `channelIdProvider` - `NotificationManager.NotificationChannelIdProvider` (@Nullable) - Provider for notification channel ID

## Methods

### setupNotificationBuilder

```kotlin
@NonNull
open fun setupNotificationBuilder(
    @NonNull context: Context,
    @NonNull message: NotificationMessage
): NotificationCompat.Builder
```

Provides the Notification Builder to be used when displaying a notification message. Creates and configures the notification builder for displaying messages.

**Parameters:**

- `context` - `Context` (@NonNull) - Android context
- `message` - `NotificationMessage` (@NonNull) - The notification message to display

**Returns:**

- `NotificationCompat.Builder` (@NonNull) - Configured notification builder

## Inheritance Hierarchy

```
NotificationCustomizer
  └── ProximityNotificationCustomizer
```

## Usage

This customizer is specifically designed for proximity-based notifications (geofence/beacon messages) in the Marketing Cloud Mobile Push SDK. Extend this class to customize how proximity notifications are displayed to users.

**Source:** [Salesforce Marketing Cloud Android SDK JavaDocs](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.notifications/-proximity-notification-customizer/index.html)
