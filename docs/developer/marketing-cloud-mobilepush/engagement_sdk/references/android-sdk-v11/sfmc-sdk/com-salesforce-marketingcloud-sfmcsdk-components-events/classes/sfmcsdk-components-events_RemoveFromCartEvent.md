---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4179ade2298da2eb38063599aca377b6bf97f3176d48ddf47e7fe4ae6c592fef
title: RemoveFromCartEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_RemoveFromCartEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_RemoveFromCartEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b7aaf337e2696a159737f6da4a2849ca781e2e62366660f02109249b79a0f4c
products:
  - Marketing Cloud Engagement
---
# RemoveFromCartEvent

`Class`

## Package

`com.salesforce.marketingcloud.sfmcsdk.components.events`

## Description

An E-commerce event for when a user removes an item from their shopping cart.

## Platform

- **Target:** androidJvm (Android/JVM)
- **SDK Version:** 11.0.0
- **Module:** SFMC SDK v3.1.0

## Declaration

```kotlin
class RemoveFromCartEvent : CartEvent
```

## Inheritance Hierarchy

```
Event (interface)
  └── EngagementEvent (sealed class)
      └── CartEvent (sealed class)
          └── RemoveFromCartEvent (class)
```

## Overview

`RemoveFromCartEvent` is part of the Salesforce Marketing Cloud Unified SDK's event tracking system for e-commerce applications. This event should be tracked when a user removes one or more items from their shopping cart. The event extends `CartEvent` and inherits all cart-related event functionality.

## Properties

### Inherited from CartEvent

#### lineItems

```kotlin
val lineItems: List<LineItem>
```

A list of line items representing the items being removed from the cart. Each line item describes a purchasable catalog object with quantity and optional pricing information.

### Inherited from EngagementEvent

#### category

```kotlin
open override var category: Event.Category
```

The Event category name. Contains a list of allowed values that classify the event type.

#### priority

```kotlin
open override val priority: Priority
```

Defines the priority level of the event for processing and handling by the SDK.

## Methods

### Inherited from EngagementEvent

#### attributes()

```kotlin
open override fun attributes(): Map<String, Any>
```

Returns the event attributes as a map of key-value pairs associated with this event.

**Returns:** `Map<String, Any>` - A map containing the event attributes

---

#### name()

```kotlin
open override fun name(): String
```

Returns the name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for any action to result from tracking this event.

**Returns:** `String` - The event name

## Related Classes

### LineItem

Line items describe purchasable items for Cart and Order events.

```kotlin
data class LineItem @JvmOverloads constructor(
    val catalogObjectType: String,
    val catalogObjectId: String,
    val quantity: Int,
    var price: Double? = null,
    var currency: String? = null,
    var attributes: Map<String, Any> = mapOf()
)
```

#### LineItem Parameters

| Parameter           | Type             | Required | Default | Description                                         |
| ------------------- | ---------------- | -------- | ------- | --------------------------------------------------- |
| `catalogObjectType` | String           | Yes      | -       | Type name for the referenced catalog object         |
| `catalogObjectId`   | String           | Yes      | -       | Unique identifier for the referenced catalog object |
| `quantity`          | Int              | Yes      | -       | Number of catalog objects in the line item          |
| `price`             | Double?          | No       | null    | Price of the referenced catalog object              |
| `currency`          | String?          | No       | null    | Currency code for the price field                   |
| `attributes`        | Map<String, Any> | No       | mapOf() | User-supplied key-value pairs                       |

## Usage

To track when items are removed from a cart, create a `RemoveFromCartEvent` with the appropriate line items and track it using the SDK's event tracking system.

### Example

```kotlin
// Create line items for products being removed
val lineItem1 = LineItem(
    catalogObjectType = "Product",
    catalogObjectId = "product_123",
    quantity = 1,
    price = 29.99,
    currency = "USD"
)

val lineItem2 = LineItem(
    catalogObjectType = "Product",
    catalogObjectId = "product_456",
    quantity = 2,
    price = 15.50,
    currency = "USD"
)

// Create the remove from cart event
val removeEvent = RemoveFromCartEvent(listOf(lineItem1, lineItem2))

// Track the event through the SDK
SFMCSdk.track(removeEvent)
```

## Related Events

- **`AddToCartEvent`** - E-commerce event for when a user adds an item to their shopping cart
- **`ReplaceCartEvent`** - E-commerce event for when a user replaces their shopping cart with a list of items

## See Also

- [CartEvent](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk.components.events/-cart-event/index.html) - Parent sealed class for cart-related events
- [EngagementEvent](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk.components.events/-engagement-event/index.html) - Base sealed class for engagement events
- [Events Package](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-Android/javadocs/SFMCSdk/11.0/sfmcsdk/com.salesforce.marketingcloud.sfmcsdk.components.events/index.html) - Complete events package documentation

## Notes

- The event name must match the configuration in the Marketing Cloud UI to trigger associated actions
- Line items support custom attributes for additional metadata
- All cart events inherit from the sealed `CartEvent` class, ensuring type safety at compile time
- Events are processed according to their priority level
