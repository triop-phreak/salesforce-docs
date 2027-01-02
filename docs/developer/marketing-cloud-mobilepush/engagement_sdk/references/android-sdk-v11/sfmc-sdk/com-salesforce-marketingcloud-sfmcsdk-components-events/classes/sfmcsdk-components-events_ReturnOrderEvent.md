---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b12a274f1029c7f722d52f20eca2fe86f2d9eb7739f583828687256bea838cf3
title: ReturnOrderEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_ReturnOrderEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_ReturnOrderEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ac2030544feb9c99db5225014a12e70bcc3ead28d936f2a218c3fd50abc5aa8
products:
  - Marketing Cloud Engagement
---
# ReturnOrderEvent

## Package

`com.salesforce.marketingcloud.sfmcsdk.components.events`

## Overview

An E-commerce event to manage details of returning an order.

## Declaration

```kotlin
class ReturnOrderEvent : OrderEvent
```

## Platform

- **Target:** androidJvm
- **SDK Version:** SFMC SDK v3.1.0
- **API Documentation Version:** 11.0.0

## Inheritance Hierarchy

```
Event
  └── EngagementEvent
        └── OrderEvent (sealed class)
              └── ReturnOrderEvent
```

## Class Information

`ReturnOrderEvent` is a concrete implementation of the sealed class `OrderEvent`. It inherits all properties and methods from its parent classes without adding additional members.

### Related Order Event Types

The `OrderEvent` sealed class has the following inheritors:

- `PurchaseOrderEvent`
- `PreorderEvent`
- `CancelOrderEvent`
- `ShipOrderEvent`
- `DeliverOrderEvent`
- `ReturnOrderEvent`
- `ExchangeOrderEvent`

## Inherited Properties

### From OrderEvent

#### order

```kotlin
val order: Order
```

The order data containing details about the order being returned.

### From EngagementEvent

#### category

```kotlin
open override var category: Event.Category
```

The Event category name. Category contains list of allowed values.

#### priority

```kotlin
open override val priority: Priority
```

The priority level of the event.

## Inherited Methods

### From EngagementEvent

#### attributes()

```kotlin
open override fun attributes(): Map<String, Any>
```

Returns the Event attributes for this event.

**Returns:** A map containing event attributes.

#### name()

```kotlin
open override fun name(): String
```

Returns the name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for any action to result from tracking this event.

**Returns:** The event name as a String.

## Order Data Class

The `order` property uses the `Order` data class, which has the following structure:

### Declaration

```kotlin
data class Order @JvmOverloads constructor(
    val id: String,
    val lineItems: List<LineItem> = listOf(),
    val totalValue: Double? = null,
    val currency: String? = null,
    val attributes: Map<String, Any> = mapOf()
)
```

### Constructor Parameters

| Parameter    | Type               | Default    | Description                                    |
| ------------ | ------------------ | ---------- | ---------------------------------------------- |
| `id`         | `String`           | required   | A unique identifier representing the order.    |
| `lineItems`  | `List<LineItem>`   | `listOf()` | A list of Line Item Data values.               |
| `totalValue` | `Double?`          | `null`     | The total value of the order.                  |
| `currency`   | `String?`          | `null`     | The currency of the total value for the order. |
| `attributes` | `Map<String, Any>` | `mapOf()`  | A map of user-supplied values.                 |

### Properties

#### id

```kotlin
val id: String
```

A unique identifier representing the order.

#### lineItems

```kotlin
val lineItems: List<LineItem>
```

An list of Line Item Data values.

#### totalValue

```kotlin
val totalValue: Double?
```

The total value of the order.

#### currency

```kotlin
val currency: String?
```

The currency of the total value for the order.

#### attributes

```kotlin
val attributes: Map<String, Any>
```

A map of user-supplied values.

## Usage Example

```kotlin
// Create an order with return details
val returnOrder = Order(
    id = "ORDER-12345",
    lineItems = listOf(
        LineItem(
            catalogObjectType = "product",
            catalogObjectId = "PROD-789",
            quantity = 1,
            price = 49.99
        )
    ),
    totalValue = 49.99,
    currency = "USD",
    attributes = mapOf(
        "returnReason" to "Defective",
        "refundMethod" to "Original payment method"
    )
)

// Create a ReturnOrderEvent
val returnEvent = ReturnOrderEvent()
// Note: The actual constructor/initialization method would be
// implementation-specific based on the parent OrderEvent class
```

## Notes

- `ReturnOrderEvent` is used specifically for tracking when customers return orders.
- This event should be tracked when an order return is processed in your e-commerce system.
- The event name configured in this event must match the Event Name defined in the Marketing Cloud UI to trigger any associated actions or automations.
- The `@JvmOverloads` annotation on the Order constructor provides multiple constructor variants for Java interoperability.

## See Also

- `OrderEvent` - The parent sealed class
- `EngagementEvent` - The grandparent sealed class
- `Event` - The root event interface
- `LineItem` - Used to represent individual items in the order
- `Order` - The data class containing order information
