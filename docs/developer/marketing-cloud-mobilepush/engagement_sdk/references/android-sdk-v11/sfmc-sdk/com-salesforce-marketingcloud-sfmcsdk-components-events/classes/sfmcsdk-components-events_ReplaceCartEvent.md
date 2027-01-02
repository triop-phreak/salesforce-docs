---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd5d67e5caec23972e6e2ba481552bf5562ce82706d8b4d56d62d5dce44c8849
title: ReplaceCartEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_ReplaceCartEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_ReplaceCartEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 961f76ad0e9c731a5f74e048cfbcab1ece1a2e8d0cd20cce544b2d5bd615795a
products:
  - Marketing Cloud Engagement
---
# ReplaceCartEvent

## Package

`com.salesforce.marketingcloud.sfmcsdk.components.events`

## Overview

```kotlin
class ReplaceCartEvent : CartEvent
```

An E-commerce event for when a user replaces their shopping cart with a list of items.

## Platform

- **Target Platform:** androidJvm
- **SDK Version:** 11.0.0
- **Available Since:** 10.0.0

## Description

The `ReplaceCartEvent` class represents a complete replacement of a user's shopping cart contents. This event is triggered when the entire cart is replaced with a new set of items, as opposed to incrementally adding or removing individual items (which would use `AddToCartEvent` or `RemoveFromCartEvent` respectively).

## Inheritance Hierarchy

```
Event (abstract)
  └── EngagementEvent (sealed)
        └── CartEvent (sealed)
              └── ReplaceCartEvent
```

## Related Classes

### Parent: CartEvent

`ReplaceCartEvent` extends the sealed class `CartEvent`, which provides cart-specific functionality for engagement events.

### Sibling Classes

- **AddToCartEvent** - Event for adding items to the cart
- **RemoveFromCartEvent** - Event for removing items from the cart

## Inherited Properties

### From CartEvent

#### lineItems

```kotlin
val lineItems: List<LineItem>
```

A list of line items associated with the cart event. Each `LineItem` represents a product or catalog object being replaced in the cart.

### From EngagementEvent

#### category

```kotlin
open override var category: Event.Category
```

The Event category Name. Category contains list of allowed values.

#### priority

```kotlin
open override val priority: Priority
```

Defines the priority level for this engagement event.

## Inherited Methods

### From EngagementEvent

#### attributes()

```kotlin
open override fun attributes(): Map<String, Any>
```

**Returns:** A map containing key-value pairs of event attributes.

**Description:** The Event attributes for this event.

#### name()

```kotlin
open override fun name(): String
```

**Returns:** The event name as a String.

**Description:** The name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for any action to result from tracking this event.

## Associated Types

### LineItem

The `lineItems` property uses the `LineItem` data class to represent individual products in the cart.

```kotlin
data class LineItem @JvmOverloads constructor(
    catalogObjectType: String,
    catalogObjectId: String,
    quantity: Int,
    price: Double? = null,
    currency: String? = null,
    attributes: Map<String, Any> = mapOf()
)
```

#### LineItem Properties

| Property            | Type               | Description                                                                     | Mutable |
| ------------------- | ------------------ | ------------------------------------------------------------------------------- | ------- |
| `catalogObjectType` | `String`           | A type name representing the catalog object referenced in the line item         | No      |
| `catalogObjectId`   | `String`           | A unique identifier representing the catalog object referenced in the line item | No      |
| `quantity`          | `Int`              | The number of catalog objects in this line item                                 | No      |
| `price`             | `Double?`          | The price of the catalog object referenced in the line item (nullable)          | Yes     |
| `currency`          | `String?`          | The currency for the price field (nullable)                                     | Yes     |
| `attributes`        | `Map<String, Any>` | A map of user-supplied values                                                   | Yes     |

## Usage Notes

- As `ReplaceCartEvent` extends the sealed class `CartEvent`, it can only be instantiated directly using its constructor
- The event name returned by the `name()` method must correspond to event configurations in the Marketing Cloud UI to trigger associated actions
- `ReplaceCartEvent` is part of the engagement tracking system and integrates with Salesforce Marketing Cloud for e-commerce analytics
- When creating a `ReplaceCartEvent`, you must provide a list of `LineItem` objects representing the complete new contents of the cart
