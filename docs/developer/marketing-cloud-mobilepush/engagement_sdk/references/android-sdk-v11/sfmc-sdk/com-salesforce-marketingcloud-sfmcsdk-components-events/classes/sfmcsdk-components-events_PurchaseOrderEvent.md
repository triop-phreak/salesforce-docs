---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2e5b59f8ce5099c1d0067b02f8f6f57e4c4a17f88ec2f0259664869736f06d5
title: PurchaseOrderEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_PurchaseOrderEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_PurchaseOrderEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f993c6967d0c52bf0599bdc6321491d2f668166deedb82ed83990ad68b350923
products:
  - Marketing Cloud Engagement
---
# PurchaseOrderEvent

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**SDK Version:** SFMC SDK v3.1.0 (Salesforce Marketing Cloud Unified SDK 11.0.0)

**Platform:** androidJvm

## Description

An E-commerce event for when a user makes a purchase.

## Declaration

```kotlin
class PurchaseOrderEvent : OrderEvent
```

## Inheritance Hierarchy

```
Event (interface)
  └── EngagementEvent (sealed class)
        └── OrderEvent (sealed class)
              └── PurchaseOrderEvent (class)
```

## Inherited Properties

### From OrderEvent

#### order

```kotlin
val order: Order
```

Contains the order information associated with this event.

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

Defines the priority level for the engagement event.

## Inherited Methods

### From EngagementEvent

#### attributes()

```kotlin
open override fun attributes(): Map<String, Any>
```

The Event attributes for this event.

**Returns:** A map containing string keys and any-type values representing event attributes.

#### name()

```kotlin
open override fun name(): String
```

The name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for any action to result from tracking this event.

**Returns:** The event name as a string.

## Related Classes

### Order

The `order` property contains an `Order` data class with the following structure:

```kotlin
data class Order @JvmOverloads constructor(
    val id: String,
    val lineItems: List<LineItem> = listOf(),
    val totalValue: Double? = null,
    val currency: String? = null,
    val attributes: Map<String, Any> = mapOf()
)
```

**Order Properties:**

| Property     | Type               | Default    | Description                                   |
| ------------ | ------------------ | ---------- | --------------------------------------------- |
| `id`         | `String`           | required   | A unique identifier for the order             |
| `lineItems`  | `List<LineItem>`   | `listOf()` | A list of line item data values               |
| `totalValue` | `Double?`          | `null`     | The total monetary value of the order         |
| `currency`   | `String?`          | `null`     | The currency code for the order's total value |
| `attributes` | `Map<String, Any>` | `mapOf()`  | User-supplied custom attribute map            |

## Related Events

Other `OrderEvent` subclasses in the same package:

- `PreorderEvent` - Represents a preorder event
- `CancelOrderEvent` - Represents an order cancellation event
- `ShipOrderEvent` - Represents an order shipment event
- `DeliverOrderEvent` - Represents an order delivery event
- `ReturnOrderEvent` - Represents an order return event
- `ExchangeOrderEvent` - Represents an order exchange event

## Usage Notes

- `PurchaseOrderEvent` is part of the sealed `OrderEvent` class hierarchy, providing type-safe handling of order-related events
- This event should be tracked when a user completes a purchase transaction
- The event name must match the Event Name configured in the Marketing Cloud UI for proper tracking and triggering of actions
- Uses the `Order` data class to encapsulate order details including line items, total value, and currency
