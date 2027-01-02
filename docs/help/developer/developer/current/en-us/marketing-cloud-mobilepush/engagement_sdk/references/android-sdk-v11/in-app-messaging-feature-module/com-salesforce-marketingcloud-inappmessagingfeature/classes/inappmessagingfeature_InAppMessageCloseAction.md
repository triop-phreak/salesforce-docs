---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc2a543ef65d08ce44fb57af922c3820a7b0def0755d90cc02c78e7e62b41544
title: InAppMessageCloseAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/in-app-messaging-feature-module/com-salesforce-marketingcloud-inappmessagingfeature/classes/inappmessagingfeature_InAppMessageCloseAction.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagingfeature_InAppMessageCloseAction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a3a6c536ce88a38f891029fa251dd9739d7f062eadd33aa36a685a7df1889fe
products:
  - Marketing Cloud Engagement
---
# InAppMessageCloseAction

**Package:** `com.salesforce.marketingcloud.inappmessagingfeature`  
**Module:** In App Messaging Feature Module v1.0.0

## Overview

```kotlin
data class InAppMessageCloseAction(
    val actionType: InAppMessageCloseAction.InAppMessageDismissReason,
    val id: String?
)
```

A data class that represents how an in-app message was closed, including the dismiss reason and an optional identifier.

This class is used in the `didCloseMessage` callback to inform the host application about the manner in which a message was dismissed—whether through auto-dismiss, a close control, or a button tap.

### Parameters

| Parameter    | Type                        | Description                                                                     |
| ------------ | --------------------------- | ------------------------------------------------------------------------------- |
| `actionType` | `InAppMessageDismissReason` | The reason why the message was closed                                           |
| `id`         | `String?`                   | Optional identifier (e.g., button ID when dismissed via BUTTON); null otherwise |

---

## Constructors

### InAppMessageCloseAction

```kotlin
constructor(
    actionType: InAppMessageCloseAction.InAppMessageDismissReason,
    id: String?
)
```

Creates an instance of `InAppMessageCloseAction` with the specified dismiss reason and optional ID.

---

## Properties

### actionType

```kotlin
val actionType: InAppMessageCloseAction.InAppMessageDismissReason
```

The reason the in-app message was dismissed.

### id

```kotlin
val id: String?
```

Optional identifier associated with the close action. Contains a button ID when the message is closed via the BUTTON dismiss reason; null for other dismiss reasons.

---

## Nested Types

### Companion

```kotlin
object Companion
```

Companion object for `InAppMessageCloseAction`. It has one function, `fromCompletionEventType`.

```kotlin
@JvmStatic
fun fromCompletionEventType(completionType: String): InAppMessageCloseAction.InAppMessageDismissReason
```

Maps a `MessageCompletedEvent` type string to an `InAppMessageDismissReason`. Unrecognized values default to `InAppMessageDismissReason.UNKNOWN`.

**Parameters:**

| Name           | Type     | Description                             |
| -------------- | -------- | --------------------------------------- |
| completionType | `String` | The `MessageCompletedEvent` type to map |

**Returns:** `InAppMessageCloseAction.InAppMessageDismissReason`

### InAppMessageDismissReason

```kotlin
enum InAppMessageDismissReason : Enum<InAppMessageCloseAction.InAppMessageDismissReason>
```

An enumeration representing the possible reasons an in-app message was dismissed.

**Enum Values:**

- `AUTO` - The SDK dismissed the message automatically, for example, after a timeout
- `BUTTON` - The user tapped a message button
- `CLOSED` - The user closed the message, for example, with a close control
- `UNKNOWN` - The dismiss reason is unknown

---

## Usage

This class is typically received in the `InAppMessageManager.EventListener.didCloseMessage` callback:

```kotlin
override fun didCloseMessage(message: InAppMessage, action: InAppMessageCloseAction) {
    when (action.actionType) {
        InAppMessageCloseAction.InAppMessageDismissReason.BUTTON -> {
            // Handle button tap with action.id
        }
        // Handle other dismiss reasons
    }
}
```
