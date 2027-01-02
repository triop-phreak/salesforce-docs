---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e138ea2a28a71313802dccf3b92815e8687571fa116a5015486308185f187b6b
title: IntentProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-feature-module/com-salesforce-marketingcloud-pushfeature-push/classes/pushfeature-push_IntentProvider.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushfeature-push_IntentProvider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f857f45c568a86c8b46a99760bbe50aa09df75124a3ff4ed72b90e038851b20
products:
  - Marketing Cloud Engagement
---
# IntentProvider

**Package:** `com.salesforce.marketingcloud.pushfeature.push`  
**Module:** Push Feature Module v2.0.0  
**SDK:** Salesforce Marketing Cloud Unified SDK 11.0.0

## Overview

```kotlin
open class IntentProvider(
    context: Context,
    message: NotificationMessage
)
```

A class that provides intent handling functionality for push notifications in the Salesforce Marketing Cloud SDK.

## Constructor

### IntentProvider

```kotlin
constructor(
    context: Context,
    message: NotificationMessage
)
```

**Parameters:**

- `context`: Android Context object
- `message`: NotificationMessage containing push notification data

## Nested Types

### Companion

```kotlin
object Companion
```

Companion object for the IntentProvider class. It defines these constants.

#### INTENT_ACTION_BUTTON_CLICK

```kotlin
const val INTENT_ACTION_BUTTON_CLICK: String
```

#### INTENT_ACTION_CAROUSEL_IMAGE_CLICK

```kotlin
const val INTENT_ACTION_CAROUSEL_IMAGE_CLICK: String
```

#### INTENT_KEY_ANALYTIC_CLICKED_ID

```kotlin
const val INTENT_KEY_ANALYTIC_CLICKED_ID: String
```

#### INTENT_KEY_ANALYTIC_TITLE

```kotlin
const val INTENT_KEY_ANALYTIC_TITLE: String
```

#### INTENT_KEY_ANALYTIC_TYPE

```kotlin
const val INTENT_KEY_ANALYTIC_TYPE: String
```

#### INTENT_KEY_DATA_NOTIFICATION_MESSAGE

```kotlin
const val INTENT_KEY_DATA_NOTIFICATION_MESSAGE: String
```

## Methods

### getActionPendingIntent

```kotlin
fun getActionPendingIntent(
    actions: Array<Action>?,
    analyticsType: String,
    clickedId: String,
    title: String?
): PendingIntent?
```

Creates a PendingIntent for notification actions.

**Parameters:**

- `actions`: Array of Action objects defining notification actions (nullable)
- `analyticsType`: String identifying the analytics type
- `clickedId`: String identifier for the clicked element
- `title`: String title for the action (nullable)

**Returns:**

- `PendingIntent?`: A PendingIntent object or null

**Description:** Generates a PendingIntent for the passed actions

## Platform

- **Target:** androidJvm
