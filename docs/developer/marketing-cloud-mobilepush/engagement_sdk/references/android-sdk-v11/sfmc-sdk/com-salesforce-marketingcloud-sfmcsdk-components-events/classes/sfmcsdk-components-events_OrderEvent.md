---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f0d747bec01f0f6ab417e1899b33d41917a9eeabb932cc79fd01a70eae0a52f
title: OrderEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_OrderEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_OrderEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbe4ca1fef11513ff278885a8eba96d8a10f84d5f05812eef6d6663689bbffab
products:
  - Marketing Cloud Engagement
---
# OrderEvent

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**SDK Version:** 11.0.0

## Overview

`OrderEvent` is a sealed class that extends `EngagementEvent`. It represents order-related events in the Salesforce Marketing Cloud SDK.

## Class Declaration

```kotlin
sealed class OrderEvent : EngagementEvent
```

## Inheritance

- **Superclass:** `EngagementEvent`

## Properties

| Property | Type    | Description                                 |
| -------- | ------- | ------------------------------------------- |
| `order`  | `Order` | The order object associated with this event |

## Inheritors

The following classes inherit from `OrderEvent`:

- `PurchaseOrderEvent` - Represents a purchase order event
- `PreorderEvent` - Represents a preorder event
- `CancelOrderEvent` - Represents an order cancellation event
- `ShipOrderEvent` - Represents an order shipping event
- `DeliverOrderEvent` - Represents an order delivery event
- `ReturnOrderEvent` - Represents an order return event
- `ExchangeOrderEvent` - Represents an order exchange event

## Nested Types

### Companion

```kotlin
object Companion
```

A companion object for the `OrderEvent` class.

#### cancel

```kotlin
@JvmStatic
fun cancel(order: Order): CancelOrderEvent?
```

Creates a `CancelOrderEvent` for the specified order.

**Returns:** `CancelOrderEvent?`

#### deliver

```kotlin
@JvmStatic
fun deliver(order: Order): DeliverOrderEvent?
```

Creates a `DeliverOrderEvent` for the specified order.

**Returns:** `DeliverOrderEvent?`

#### exchange

```kotlin
@JvmStatic
fun exchange(order: Order): ExchangeOrderEvent?
```

Creates an `ExchangeOrderEvent` for the specified order.

**Returns:** `ExchangeOrderEvent?`

#### preorder

```kotlin
@JvmStatic
fun preorder(order: Order): PreorderEvent?
```

Creates a `PreorderEvent` for the specified order.

**Returns:** `PreorderEvent?`

#### purchase

```kotlin
@JvmStatic
fun purchase(order: Order): PurchaseOrderEvent?
```

Creates a `PurchaseOrderEvent` for the specified order.

**Returns:** `PurchaseOrderEvent?`

#### returnOrder

```kotlin
@JvmStatic
fun returnOrder(order: Order): ReturnOrderEvent?
```

Creates a `ReturnOrderEvent` for the specified order.

**Returns:** `ReturnOrderEvent?`

#### ship

```kotlin
@JvmStatic
fun ship(order: Order): ShipOrderEvent?
```

Creates a `ShipOrderEvent` for the specified order.

**Returns:** `ShipOrderEvent?`

## Related Types

- `Order` - The order data type used by the `order` property
- `EngagementEvent` - The parent class for all engagement events
