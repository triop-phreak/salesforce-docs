---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 147987c1b30c048dc6525336c2170f70a29d2167a23e3ec3278c18ce79e47796
title: EngagementEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_EngagementEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_EngagementEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 590641a2de573330766f660718d8be4e50265d7c2e76095dbf8e54f6cf62529b
products:
  - Marketing Cloud Engagement
---
# EngagementEvent

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**SDK Version:** 11.0.0 (also available in 10.0.0)

**Target Platform:** androidJvm

## Overview

`EngagementEvent` is a sealed class representing engagement events in the Salesforce Marketing Cloud Unified SDK for Android. It extends the `Event` class and serves as a base class for specific engagement event types.

## Declaration

```kotlin
sealed class EngagementEvent : Event
```

## Inheritance Hierarchy

```
Event
  └── EngagementEvent
       ├── CartEvent
       ├── CatalogEvent
       └── OrderEvent
```

## Description

This is a base class for engagement-related events in the SDK. As a sealed class, it can only be extended within the same module, and all direct subclasses are known at compile time. This provides type safety and exhaustive when expressions when handling different engagement event types.

## Inheritors

### CartEvent

A sealed class representing cart-related events.

- **Subclasses:** `AddToCartEvent`, `RemoveFromCartEvent`, `ReplaceCartEvent`
- **Property:** `lineItems: List<LineItem>` - A list of line items associated with the cart event

### CatalogEvent

A sealed class representing catalog-related events.

- **Subclasses:** `ViewCatalogEvent`, `ViewCatalogDetailEvent`, `QuickViewCatalogEvent`, `ShareCatalogEvent`, `ReviewCatalogEvent`, `CommentCatalogEvent`, `FavoriteCatalogEvent`
- **Property:** `catalogObject: CatalogObject` - The catalog object associated with this event

### OrderEvent

A sealed class representing order-related events.

- **Subclasses:** `PurchaseOrderEvent`, `PreorderEvent`, `CancelOrderEvent`, `ShipOrderEvent`, `DeliverOrderEvent`, `ReturnOrderEvent`, `ExchangeOrderEvent`
- **Property:** `order: Order` - The order associated with this event

## Properties

### category

```kotlin
open override var category: Event.Category
```

The Event category name. Category contains a list of allowed values from the `Event.Category` enum.

**Related:** See [Event.Category Enum](#eventcategory-enum) for available values.

### priority

```kotlin
open override val priority: Priority
```

The priority level for this event.

## Functions

### attributes

```kotlin
open override fun attributes(): Map<String, Any>
```

**Returns:** A map containing the Event attributes for this event.

**Description:** This method returns a key-value map of all attributes associated with the event. These attributes are used when the event is tracked and sent to the Marketing Cloud.

### name

```kotlin
open override fun name(): String
```

**Returns:** The name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for any action to result from tracking this event.

**Description:** The event name is a critical identifier that links the SDK event to the corresponding event configuration in Marketing Cloud.

## Inherited Functions

The following methods are inherited from the `Event` class:

### toJson

```kotlin
fun toJson(): JSONObject
```

Converts the event to a JSON object representation.

### track

```kotlin
fun track()
```

Tracks this Event via `EventManager` to subscriber `EventSubscriber`.

**Usage Example:**

```kotlin
val event = /* create your engagement event */
event.track()
```

## Related Classes

### Event Class

`EngagementEvent` extends the abstract `Event` class.

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

#### Event Properties

##### id

```kotlin
@JvmField
val id: String
```

The event identifier.

##### producer

```kotlin
open val producer: Event.Producer
```

Returns the Event Producer Name from the allowed `Producer` enum values.

#### Event Methods

##### attributes()

```kotlin
abstract fun attributes(): Map<String, Any>
```

Returns the Event attributes for this event.

##### name()

```kotlin
abstract fun name(): String
```

Returns the event name, which must match the Event Name used when creating the event in the Marketing Cloud UI.

### Event.Category Enum

An enumeration defining possible category values for sending Events.

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**Declaration:**

```kotlin
enum Category : Enum<Event.Category>
```

#### Enum Values

| Value         | Description                |
| ------------- | -------------------------- |
| `APPLICATION` | Application-related events |
| `ENGAGEMENT`  | User engagement events     |
| `IDENTITY`    | Identity-related events    |
| `SYSTEM`      | System events              |
| `BILLING`     | Billing-related events     |
| `CUSTOM`      | Custom event categories    |

#### Properties

##### entries

```kotlin
val entries: EnumEntries<Event.Category>
```

Returns a representation of an immutable list of all enum entries, in the order they're declared.

#### Methods

##### valueOf

```kotlin
fun valueOf(value: String): Event.Category
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant. Extraneous whitespace is not permitted.

##### values

```kotlin
fun values(): Array<Event.Category>
```

Returns an array containing the constants of this enum type, in the order they're declared.

### Event.Producer Enum

An enumeration representing possible Producer values for sending Events.

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**Declaration:**

```kotlin
enum Producer : Enum<Event.Producer>
```

## Usage Guidelines

1. **Event Name Matching:** Ensure the event name returned by `name()` exactly matches the Event Name configured in the Marketing Cloud UI. This is critical for triggering the correct actions and automations.

2. **Event Tracking:** Use the `track()` method to send the event to Marketing Cloud. The event will be processed by the `EventManager` and delivered to registered `EventSubscriber` instances.

3. **Event Attributes:** Implement the `attributes()` method to provide all relevant data for your engagement event. This data will be available in Marketing Cloud for segmentation and personalization.

4. **Event Category:** Set the appropriate `category` value from the `Event.Category` enum to properly classify your engagement event.

## Example Usage

```kotlin
// Example of creating and tracking a custom engagement event
class MyCustomEngagementEvent : EngagementEvent() {
    override val category = Event.Category.ENGAGEMENT
    override val priority = Priority.HIGH

    override fun name(): String {
        return "CustomEngagementEvent"
    }

    override fun attributes(): Map<String, Any> {
        return mapOf(
            "userId" to "12345",
            "action" to "custom_interaction",
            "timestamp" to System.currentTimeMillis()
        )
    }
}

// Track the event
val event = MyCustomEngagementEvent()
event.track()
```

## See Also

- [Event Class Documentation](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk.components.events/-event/index.html)
- [CartEvent Documentation](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk.components.events/-cart-event/index.html)
- [CatalogEvent Documentation](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk.components.events/-catalog-event/index.html)
- [OrderEvent Documentation](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk.components.events/-order-event/index.html)
