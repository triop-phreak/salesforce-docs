---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92456818895a8239a8af7ca38d7292fa22c459e3809d776d6c6ebd99cd4e3faf
title: Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_Event.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_Event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e78c0d109d75551a6a9709ea771bd7cd185ac5faf768f4d3017cea96578247e
products:
  - Marketing Cloud Engagement
---
# Event

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**Platform:** androidJvm

**SDK Version:** 11.0.0

## Description

An abstract base class representing events in the Salesforce Marketing Cloud Unified SDK. This class provides the foundation for tracking and managing events within the SDK.

## Declaration

```kotlin
abstract class Event
```

## Inheritance

**Known Subclasses:**

- `EngagementEvent`

## Constructors

### Event

```kotlin
constructor()
```

Default constructor for creating an Event instance.

## Properties

### id

```kotlin
@JvmField
val id: String
```

Unique identifier for the event.

### category

```kotlin
open val category: Event.Category
```

The Event category name. See `Category` enum for allowed values.

### producer

```kotlin
open val producer: Event.Producer
```

The Event producer name. See `Producer` enum for allowed values.

## Methods

### name

```kotlin
abstract fun name(): String
```

**Returns:** The event name as a String

**Description:** The name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI.

### attributes

```kotlin
abstract fun attributes(): Map<String, Any>
```

**Returns:** A map of attribute key-value pairs

**Description:** The Event attributes for this event.

### toJson

```kotlin
fun toJson(): JSONObject
```

**Returns:** A JSONObject representation of the event

**Description:** Converts the event to JSON format.

### track

```kotlin
fun track()
```

**Description:** Method to track this Event via EventManager to subscriber EventSubscriber.

## Nested Types

### Category

```kotlin
enum Category : Enum<Event.Category>
```

List of possible Category values for sending Events.

#### Enum Values

| Constant      | Description                             |
| ------------- | --------------------------------------- |
| `APPLICATION` | Category for application-related events |
| `ENGAGEMENT`  | Category for engagement-related events  |
| `IDENTITY`    | Category for identity-related events    |
| `SYSTEM`      | Category for system-related events      |
| `BILLING`     | Category for billing-related events     |
| `CUSTOM`      | Category for custom events              |

#### Properties

- `entries: EnumEntries<Event.Category>` - Returns an immutable list representation of all enum entries in declaration order

#### Methods

- `valueOf(value: String): Event.Category` - Returns the enum constant matching the specified name
- `values(): Array<Event.Category>` - Returns an array containing all enum constants in declaration order

### Producer

```kotlin
enum Producer : Enum<Event.Producer>
```

List of possible Producer values for sending Events.

#### Enum Values

| Constant              | Description                  |
| --------------------- | ---------------------------- |
| `CUSTOMER_APP`        | Application-level producer   |
| `UNIFIED_SDK`         | Unified SDK producer         |
| `MCE_MODULE`          | MCE module producer          |
| `DC_MODULE`           | DC module producer           |
| `MAM_MODULE`          | MAM module producer          |
| `PUSH_FEATURE_MODULE` | Push feature module producer |
| `IAM_FEATURE_MODULE`  | IAM feature module producer  |

#### Properties

- `entries: EnumEntries<Event.Producer>` - Returns an immutable list representation of all enum entries in declaration order

#### Methods

- `valueOf(value: String): Event.Producer` - Returns the enum constant matching the specified name
- `values(): Array<Event.Producer>` - Returns an array containing all enum constants in declaration order
