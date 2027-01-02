---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28c154d35a851d7f00cb6e074d714e9a2faae5a724b338bad1a70be4385d271d
title: PushNotificationActionHandler
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-notifications/classes/notifications_PushNotificationActionHandler.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/notifications_PushNotificationActionHandler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6aa202f353edbafef9fcc64730d7abcbd85585206a5ceefc8c297740085febf1
products:
  - Marketing Cloud Engagement
---
# PushNotificationActionHandler

## Package

`com.salesforce.marketingcloud.notifications`

## Overview

A `BroadcastReceiver` class that processes action payloads from Marketing Cloud Push Notifications.

## Inheritance

```kotlin
class PushNotificationActionHandler : BroadcastReceiver
```

Extends: `android.content.BroadcastReceiver`

## Constructors

### PushNotificationActionHandler

```kotlin
constructor()
```

Default constructor with no parameters.

## Methods

### onReceive

```kotlin
open override fun onReceive(
    context: Context,
    intent: Intent
)
```

Overrides the `BroadcastReceiver.onReceive()` method to handle incoming broadcast intents.

**Parameters:**

- `context`: The `Context` in which the receiver is running
- `intent`: The `Intent` being received

**Returns:** Unit (void)

---

_SDK Version: 11.0.0.0_  
_Platform: androidJvm_
