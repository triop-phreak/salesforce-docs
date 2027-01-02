---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee7f7ea698f9233ff2c68bb6e1a54da58be4f96a421e193dbb4e20141e9f7c6b
title: Message
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-messages/classes/messages_Message.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/messages_Message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5c11bb9fb707035b6972672d29e6e3c75c2f14e902481fa04fec61f1ca4c443
products:
  - Marketing Cloud Engagement
---
# Message

**Package:** `com.salesforce.marketingcloud.messages`  
**SDK Version:** 11.0.0  
**Platform:** androidJvm

```kotlin
data class Message : Parcelable
```

A data class representing a message in the Salesforce Marketing Cloud SDK.

---

## Nested Types

### Companion

```kotlin
object Companion
```

The companion object defines the integer constants that the `contentType`, `messageType`, and `periodType` properties use.

| Constant                   | Value | Used by                       |
| -------------------------- | ----- | ----------------------------- |
| `CONTENT_TYPE_ALERT`       | `1`   | [`contentType`](#contenttype) |
| `MESSAGE_TYPE_NONE`        | `0`   | [`messageType`](#messagetype) |
| `MESSAGE_TYPE_FENCE_ENTRY` | `3`   | [`messageType`](#messagetype) |
| `MESSAGE_TYPE_FENCE_EXIT`  | `4`   | [`messageType`](#messagetype) |
| `MESSAGE_TYPE_PROXIMITY`   | `5`   | [`messageType`](#messagetype) |
| `PERIOD_TYPE_UNIT_NONE`    | `0`   | [`periodType`](#periodtype)   |
| `PERIOD_TYPE_UNIT_YEAR`    | `1`   | [`periodType`](#periodtype)   |
| `PERIOD_TYPE_UNIT_MONTH`   | `2`   | [`periodType`](#periodtype)   |
| `PERIOD_TYPE_UNIT_WEEK`    | `3`   | [`periodType`](#periodtype)   |
| `PERIOD_TYPE_UNIT_DAY`     | `4`   | [`periodType`](#periodtype)   |
| `PERIOD_TYPE_UNIT_HOUR`    | `5`   | [`periodType`](#periodtype)   |

### Media

```kotlin
class Media : Parcelable
```

The `Media` class has one property, `altText`, which holds the alternative text for the media.

```kotlin
@JvmField
val altText: String?
```

---

## Properties

### alert

```kotlin
@JvmField
val alert: String
```

### contentType

```kotlin
@JvmField
val contentType: Int
```

### custom

```kotlin
@JvmField
val custom: String?
```

### customKeys

```kotlin
@JvmField
val customKeys: Map<String, String>?
```

### endDateUtc

```kotlin
@JvmField
val endDateUtc: Date?
```

### id

```kotlin
@JvmField
val id: String
```

### isRollingPeriod

```kotlin
@JvmField
val isRollingPeriod: Boolean
```

### media

```kotlin
@JvmField
val media: Message.Media?
```

### messageLimit

```kotlin
@JvmField
val messageLimit: Int
```

### messagesPerPeriod

```kotlin
@JvmField
val messagesPerPeriod: Int
```

### messageType

```kotlin
@JvmField
val messageType: Int
```

### numberOfPeriods

```kotlin
@JvmField
val numberOfPeriods: Int
```

### openDirect

```kotlin
@JvmField
val openDirect: String?
```

### periodType

```kotlin
@JvmField
val periodType: Int
```

### proximity

```kotlin
@JvmField
val proximity: Int
```

### sound

```kotlin
@JvmField
val sound: String?
```

### startDateUtc

```kotlin
@JvmField
val startDateUtc: Date?
```

### title

```kotlin
@JvmField
val title: String?
```

### url

```kotlin
@JvmField
val url: String?
```

---

**Source:** https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sdk/com.salesforce.marketingcloud.messages/-message/index.html

**Available Versions:** 11.0.0, 10.0.0
