---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 012b819783a9b2386654760746e7b258463a759b5605de6f1ecef8ad6a99ffb1
title: ProximityNotificationCustomizationOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-proximity/classes/proximity_ProximityNotificationCustomizationOptions.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/proximity_ProximityNotificationCustomizationOptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96c716604cffb4758a426a5de48ea32899d8dbbdebb6295e52bf209275145507
products:
  - Marketing Cloud Engagement
---
# ProximityNotificationCustomizationOptions

## Overview

`ProximityNotificationCustomizationOptions` is a class in the Salesforce Marketing Cloud Unified SDK that provides customization options for proximity-based notifications.

**Package:** `com.salesforce.marketingcloud.proximity`

**Platform:** androidJvm

**SDK Version:** 11.0.0

## Class Declaration

```kotlin
class ProximityNotificationCustomizationOptions
```

## Properties

### channelIdProvider

```kotlin
val channelIdProvider: NotificationManager.NotificationChannelIdProvider?
```

Provider for notification channel IDs used in proximity notifications.

**Type:** `NotificationManager.NotificationChannelIdProvider?` (nullable)

### smallIconResId

```kotlin
val smallIconResId: Int
```

Resource ID for the small icon displayed in proximity notifications.

**Type:** `Int`

## Nested Types

### Companion

```kotlin
object Companion
```

Companion object for the `ProximityNotificationCustomizationOptions` class. It has one function, `create`, with two overloads.

```kotlin
@JvmStatic
fun create(smallIconResId: Int): ProximityNotificationCustomizationOptions
```

```kotlin
@JvmStatic
fun create(
    smallIconResId: Int,
    channelIdProvider: NotificationManager.NotificationChannelIdProvider
): ProximityNotificationCustomizationOptions
```

Creates a `ProximityNotificationCustomizationOptions` instance. The second overload also accepts a `NotificationManager.NotificationChannelIdProvider`.

**Parameters:**

- `smallIconResId` (`Int`) - Resource ID for the small icon displayed in proximity notifications
- `channelIdProvider` (`NotificationManager.NotificationChannelIdProvider`) - Provider for notification channel IDs (second overload only)

**Returns:** `ProximityNotificationCustomizationOptions`
