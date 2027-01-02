---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da893daf9585ee923c64e281bc6109321ebf371caf1cd630a38ee213358c0d80
title: ShipOrderEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_ShipOrderEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_ShipOrderEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08efa53f49c4a9ebd7083b0d11b03b5bcd3d538d3cd9d6470511e0d4ea2ef217
products:
  - Marketing Cloud Engagement
---
# ShipOrderEvent

## Package

`com.salesforce.marketingcloud.sfmcsdk.components.events`

## Overview

An E-commerce event to manage details of an order shipment.

## Platform

- **Target**: androidJvm
- **SDK Version**: SFMC SDK v3.1.0 (Salesforce Marketing Cloud Unified SDK 11.0.0)
- **Available Versions**: 11.0.0, 10.0.0

## Class Declaration

```kotlin
class ShipOrderEvent : OrderEvent
```

## Inheritance Hierarchy

```
Event (interface)
  └── EngagementEvent (sealed class)
        └── OrderEvent (sealed class)
              └── ShipOrderEvent (class)
```

## Description

`ShipOrderEvent` is a concrete implementation of `OrderEvent` used to track when an order has been shipped in an e-commerce flow. It extends the sealed `OrderEvent` class, which is part of the engagement event system in the Salesforce Marketing Cloud SDK.

## Properties

### Inherited from OrderEvent

#### order

```kotlin
val order: Order
```

A property that holds an Order object containing details about the shipment.

### Inherited from EngagementEvent

#### category

```kotlin
open override var category: Event.Category
```

The Event category Name. Category contains list of allowed values.

#### priority

```kotlin
open override val priority: Priority
```

Defines the priority level for the event.

## Methods

### Inherited from EngagementEvent

#### attributes()

```kotlin
open override fun attributes(): Map<String, Any>
```

The Event attributes for this event.

**Returns:** `Map<String, Any>` - A map of event attributes.

#### name()

```kotlin
open override fun name(): String
```

The name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for any action to result from tracking this event.

**Returns:** `String` - The event name.

## Related Types

### Order

The `Order` data class contains the following properties:

```kotlin
data class Order @JvmOverloads constructor(
    val id: String,
    val lineItems: List<LineItem> = listOf(),
    val totalValue: Double? = null,
    val currency: String? = null,
    val attributes: Map<String, Any> = mapOf()
)
```

**Constructor Parameters:**

- **id** (`String`, required) - A unique identifier representing the order
- **lineItems** (`List<LineItem>`, optional, default: `listOf()`) - A list of Line Item Data values
- **totalValue** (`Double?`, optional, default: `null`) - The total value of the order
- **currency** (`String?`, optional, default: `null`) - The currency of the total value for the order
- **attributes** (`Map<String, Any>`, optional, default: `mapOf()`) - A map of user-supplied values

## Companion Object

The `OrderEvent` class (parent of `ShipOrderEvent`) includes a companion object for factory methods or constants.

## Related Events

Other `OrderEvent` subclasses available in the SDK:

- `PurchaseOrderEvent` - For when a user makes a purchase
- `PreorderEvent` - For preorder transactions
- `CancelOrderEvent` - For order cancellations
- `DeliverOrderEvent` - For order deliveries
- `ReturnOrderEvent` - For order returns
- `ExchangeOrderEvent` - For order exchanges

## Usage Notes

1. The event name set via `name()` must match the Event Name configured in the Marketing Cloud UI for tracking to trigger any associated actions.
2. Use this event to track the shipment stage of an order in your e-commerce flow.
3. The `Order` object should contain the complete order details including line items and total value.
