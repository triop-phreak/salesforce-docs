---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11d29e3db8eaaa0d154ba6b19b1de4d555984541583766ad3f074465b04e0b8b
title: NotificationCustomizationOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-notifications/classes/notifications_NotificationCustomizationOptions.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/notifications_NotificationCustomizationOptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 275f24ee013286379ada42507fa88b9580c15437b3458c7eaf96515052940abe
products:
  - Marketing Cloud Engagement
---
# NotificationCustomizationOptions

**Package:** `com.salesforce.marketingcloud.notifications`  
**SDK Version:** 11.0.0

## Overview

```kotlin
open class NotificationCustomizationOptions
```

This class manages notification customization options for the Salesforce Marketing Cloud SDK. It provides two approaches for customizing notifications:

**Option 1 (Guided Approach):**

- Minimum requirement: resource ID for notification's small icon
- Optional: `NotificationLaunchIntentProvider` for custom click destinations
- Optional: `NotificationChannelIdProvider` for per-message channel assignment

**Option 2 (Full Control):**

- Provide a `NotificationBuilder` implementation
- Full responsibility for notification setup including:
  - Creating the `NotificationCompat.Builder`
  - Assigning notification channels
  - Redirecting launch intents via `redirectIntentForAnalytics()` for analytics

The SDK handles notification display in both options.

## Properties

### notificationBuilder

```kotlin
@get:Nullable
val notificationBuilder: NotificationManager.NotificationBuilder
```

Gets the custom notification builder if one was provided.

## Methods

### create

#### Variant 1: Builder Only

```kotlin
@NonNull
open fun create(
    @NonNull notificationBuilder: NotificationManager.NotificationBuilder
): NotificationCustomizationOptions
```

Creates options with only a `NotificationBuilder`.

**Parameters:**

- `notificationBuilder` - Custom builder for complete notification control

**Returns:** `NotificationCustomizationOptions` instance

---

#### Variant 2: Small Icon Only

```kotlin
@NonNull
open fun create(
    @DrawableRes smallIconResId: Int
): NotificationCustomizationOptions
```

Creates options with just the small icon resource ID.

**Parameters:**

- `smallIconResId` - Drawable resource ID for the notification's small icon

**Returns:** `NotificationCustomizationOptions` instance

---

#### Variant 3: Full Guided Approach

```kotlin
@NonNull
open fun create(
    @DrawableRes smallIconResId: Int,
    @Nullable launchIntentProvider: NotificationManager.NotificationLaunchIntentProvider,
    @Nullable channelIdProvider: NotificationManager.NotificationChannelIdProvider
): NotificationCustomizationOptions
```

Creates options with icon and optional providers.

**Parameters:**

- `smallIconResId` - Drawable resource ID for the notification's small icon
- `launchIntentProvider` - Optional provider for custom launch intents
- `channelIdProvider` - Optional provider for notification channel IDs

**Returns:** `NotificationCustomizationOptions` instance

---

### toString

```kotlin
@NonNull
open fun toString(): String
```

Returns string representation of the options.

## See Also

- `NotificationManager.createDefaultNotificationChannel()`

---

_Target: androidJvm_
