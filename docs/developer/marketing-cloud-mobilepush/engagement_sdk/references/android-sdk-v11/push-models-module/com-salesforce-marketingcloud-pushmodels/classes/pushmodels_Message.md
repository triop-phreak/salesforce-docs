---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f020e549ae959b5b22dfd87c5aa27bfecd89f6d80ae2ab2111fced6bd38f82f
title: Message Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/push-models-module/com-salesforce-marketingcloud-pushmodels/classes/pushmodels_Message.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/pushmodels_Message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b633471bfb18076b0c37366a9ca19a727f57b2a46004aaf8e3e68afca9175043
products:
  - Marketing Cloud Engagement
---
# Message Class

## Package Information

**Package:** `com.salesforce.marketingcloud.pushmodels`  
**Module:** Push Models Module v1.0.2  
**Platform:** androidJvm

## Class Description

```kotlin
data class Message : Parcelable
```

The `Message` class is a data class representing a push notification message in the Salesforce Marketing Cloud Unified SDK. It implements `Parcelable` for efficient data passing between Android components.

## Nested Types

### Companion Object

```kotlin
object Companion
```

A companion object for the Message class.

#### Constants

The `CONTENT_TYPE_*` constants are values for `contentType`, the `MESSAGE_TYPE_*` constants are values for `messageType`, and the `PERIOD_TYPE_UNIT_*` constants are values for `periodType`.

```kotlin
const val CONTENT_TYPE_ALERT: Int = 1
const val MESSAGE_TYPE_NONE: Int = 0
const val MESSAGE_TYPE_FENCE_ENTRY: Int = 3
const val MESSAGE_TYPE_FENCE_EXIT: Int = 4
const val MESSAGE_TYPE_PROXIMITY: Int = 5
const val PERIOD_TYPE_UNIT_NONE: Int = 0
const val PERIOD_TYPE_UNIT_YEAR: Int = 1
const val PERIOD_TYPE_UNIT_MONTH: Int = 2
const val PERIOD_TYPE_UNIT_WEEK: Int = 3
const val PERIOD_TYPE_UNIT_DAY: Int = 4
const val PERIOD_TYPE_UNIT_HOUR: Int = 5
```

#### Functions

##### fromJson

```kotlin
@JvmStatic
fun fromJson(jsonObject: JSONObject?): Message?
```

Creates a `Message` object from a `JSONObject`.

**Parameters:**

- `jsonObject` - The JSON object to create the `Message` from

**Returns:** `Message?`

### Media Class

```kotlin
class Media : Parcelable
```

Represents media content associated with the message. Implements `Parcelable`.

**Properties:**

- **`altText: String?`** - Optional alternative text for the media (`@JvmField`)
- **`url: String?`** - Optional URL of the media (`@JvmField`)

## Properties

All properties are annotated with `@JvmField` for Java interoperability.

### Message Content Properties

- **`alert: String`** - The alert text of the push notification
- **`title: String?`** - Optional title for the notification
- **`sound: String?`** - Optional sound identifier for the notification

### Message Identification

- **`id: String`** - Unique identifier for the message

### Message Configuration

- **`contentType: Int`** - Type of content in the message
- **`messageType: Int`** - Type classification of the message
- **`messageLimit: Int`** - Limit on message delivery
- **`proximity: Int`** - Proximity setting for the message

### Custom Data

- **`custom: String?`** - Optional custom data string
- **`customKeys: Map<String, String>?`** - Optional map of custom key-value pairs

### Action Properties

- **`openDirect: String?`** - Optional direct open action
- **`url: String?`** - Optional URL associated with the message

### Date and Time Properties

- **`startDateUtc: Date?`** - Optional start date in UTC
- **`endDateUtc: Date?`** - Optional end date in UTC

### Period Configuration

- **`isRollingPeriod: Boolean`** - Indicates if the period is rolling
- **`periodType: Int`** - Type of period
- **`numberOfPeriods: Int`** - Number of periods
- **`messagesPerPeriod: Int`** - Number of messages allowed per period

### Media Content

- **`media: Message.Media?`** - Optional media content associated with the message

## Inheritance

- Implements: `android.os.Parcelable`
