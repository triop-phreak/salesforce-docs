---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5900ed1f6688cd7dd8a444f9b8b55324510ec1c6ca690b296a3dd4862f91299d
title: InAppMessageDismissReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/in-app-messaging-feature-module/com-salesforce-marketingcloud-inappmessagingfeature/enums/inappmessagingfeature_InAppMessageCloseAction.InAppMessageDismissReason.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/inappmessagingfeature_InAppMessageCloseAction.InAppMessageDismissReason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b74b36be8e0bf488da5081f4f95604f778f8d91f95a0e3972d1ed2d46ab432a1
products:
  - Marketing Cloud Engagement
---
# InAppMessageDismissReason

**Package:** `com.salesforce.marketingcloud.inappmessagingfeature`

**Module:** In App Messaging Feature Module v1.0.0

## Overview

An enumeration representing the reason an In-App Message was dismissed.

```kotlin
enum InAppMessageDismissReason : Enum<InAppMessageCloseAction.InAppMessageDismissReason>
```

## Enum Values

### AUTO

```kotlin
AUTO
```

The message was automatically dismissed, such as after a timeout period.

### BUTTON

```kotlin
BUTTON
```

The user dismissed the message by tapping a button within the message.

### CLOSED

```kotlin
CLOSED
```

The user explicitly closed the message using a close control.

### UNKNOWN

```kotlin
UNKNOWN
```

The dismiss reason could not be determined.

## Properties

### entries

```kotlin
val entries: EnumEntries<InAppMessageCloseAction.InAppMessageDismissReason>
```

An immutable list representation of all enum entries in declaration order.

### value

```kotlin
val value: Int
```

Integer value used for analytics tracking or serialization purposes.

## Methods

### valueOf

```kotlin
fun valueOf(value: String): InAppMessageCloseAction.InAppMessageDismissReason
```

Returns the enum constant matching the specified name string. The string must exactly match an enum constant identifier (no extra whitespace allowed).

**Parameters:**

- `value` - The name of the enum constant to retrieve

**Returns:** The matching enum constant

### values

```kotlin
fun values(): Array<InAppMessageCloseAction.InAppMessageDismissReason>
```

Returns an array of all enum constants in declaration order.

**Returns:** Array containing all enum constants
