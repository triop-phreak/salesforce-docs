---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed12863e28b3f0c7ae13e91652d7b350d37084306c33a7bba4a0afe614ceb4a2
title: ExchangeOrderEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_ExchangeOrderEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_ExchangeOrderEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c25ce36db944563ba538efaf41d6f38ab0d1159277c3670d520366cc85b963c
products:
  - Marketing Cloud Engagement
---
# ExchangeOrderEvent

## Package

```
com.salesforce.marketingcloud.sfmcsdk.components.events
```

## Description

An E-commerce event to manage details of exchanging an order. This class is part of the Salesforce Marketing Cloud Unified SDK and is used to track order exchange activities in your Android application.

## Platform

- **Target**: androidJvm
- **SDK Version**: 11.0.0 (also available in 10.0.0)
- **SFMC SDK**: v3.1.0

## Class Declaration

```kotlin
class ExchangeOrderEvent : OrderEvent
```

## Inheritance Hierarchy

```
Event (abstract)
  └── EngagementEvent (sealed)
      └── OrderEvent (sealed)
          └── ExchangeOrderEvent
```

## Constructor

Based on the OrderEvent pattern, the constructor accepts:

```kotlin
ExchangeOrderEvent(order: Order)
```

### Parameters

- **order**: `Order` - An Order object containing the details of the order being exchanged

## Properties

### Inherited from OrderEvent

#### order

```kotlin
val order: Order
```

Contains order information associated with the event.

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

Priority level for the event.

### Inherited from Event

#### id

```kotlin
@JvmField
val id: String
```

Event identifier.

#### producer

```kotlin
val producer: Event.Producer
```

The Event Producer Name. Producer contains list of allowed values.

## Methods

### Inherited from EngagementEvent

#### name()

```kotlin
open override fun name(): String
```

Returns the name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for tracking functionality.

**Returns**: Event name as a String

#### attributes()

```kotlin
open override fun attributes(): Map<String, Any>
```

The Event attributes for this event.

**Returns**: A map of attribute names to values

### Inherited from Event

#### track()

```kotlin
fun track(): void
```

Method to track this Event via EventManager to subscriber EventSubscriber.

#### toJson()

```kotlin
fun toJson(): JSONObject
```

Converts the event to JSON format.

**Returns**: JSONObject representation of the event

## Related Classes

### Order Data Class

```kotlin
@JvmOverloads
constructor(
    id: String,
    lineItems: List<LineItem> = listOf(),
    totalValue: Double? = null,
    currency: String? = null,
    attributes: Map<String, Any> = mapOf()
)
```

#### Properties

- **id**: `String` (required) - A unique identifier representing the order
- **lineItems**: `List<LineItem>` (default: empty list) - A list of Line Item Data values
- **totalValue**: `Double?` (default: null) - The total value of the order
- **currency**: `String?` (default: null) - The currency of the total value for the order
- **attributes**: `Map<String, Any>` (default: empty map) - A map of user-supplied values

### LineItem Data Class

```kotlin
@JvmOverloads
constructor(
    catalogObjectType: String,
    catalogObjectId: String,
    quantity: Int,
    price: Double? = null,
    currency: String? = null,
    attributes: Map<String, Any> = mapOf()
)
```

#### Properties

- **catalogObjectType**: `String` (required) - A type name representing the catalog object referenced in the line item
- **catalogObjectId**: `String` (required) - A unique identifier representing the catalog object referenced in the line item
- **quantity**: `Int` (required) - The number of catalog objects in this line item
- **price**: `Double?` (optional) - The price of the catalog object referenced in the line item
- **currency**: `String?` (optional) - The currency for the price field
- **attributes**: `Map<String, Any>` (default: empty map) - A map of user-supplied values

## Enum Values

### Event.Category

List of possible Category values for sending Events:

- **APPLICATION**
- **ENGAGEMENT**
- **IDENTITY**
- **SYSTEM**
- **BILLING**
- **CUSTOM**

### Event.Producer

List of possible Producer values for sending Events:

- **CUSTOMER_APP** - Represents events from the customer's application
- **UNIFIED_SDK** - Represents events from the unified SDK
- **MCE_MODULE** - Represents events from the MCE module
- **DC_MODULE** - Represents events from the DC module
- **MAM_MODULE** - Represents events from the MAM module
- **PUSH_FEATURE_MODULE** - Represents events from the push feature module
- **IAM_FEATURE_MODULE** - Represents events from the in-app messaging feature module

## Sibling Classes

Other OrderEvent subclasses for tracking different order lifecycle events:

- **PurchaseOrderEvent** - An E-commerce event for when a user makes a purchase
- **PreorderEvent** - An E-commerce event for when a user places a preorder
- **CancelOrderEvent** - An E-commerce event for when a user cancels an order
- **ShipOrderEvent** - An E-commerce event to manage details of an order shipment
- **DeliverOrderEvent** - An E-commerce event to manage details of an order delivery
- **ReturnOrderEvent** - An E-commerce event to manage details of returning an order

## Usage Example

```kotlin
// Create line items for the exchange
val lineItem = LineItem(
    catalogObjectType = "product",
    catalogObjectId = "PROD-12345",
    quantity = 2,
    price = 49.99,
    currency = "USD",
    attributes = mapOf("color" to "blue", "size" to "M")
)

// Create an order object
val order = Order(
    id = "ORDER-98765",
    lineItems = listOf(lineItem),
    totalValue = 99.98,
    currency = "USD",
    attributes = mapOf("reason" to "size_exchange")
)

// Create and track the exchange event
val exchangeEvent = ExchangeOrderEvent(order)
exchangeEvent.track()
```

## Notes

- This is a concrete implementation of the sealed class `OrderEvent`
- The `@JvmOverloads` annotation on Order and LineItem constructors provides Java interoperability with multiple constructor overloads
- The event name must match the Event Name configured in the Marketing Cloud UI for proper tracking
- Use the `track()` method to send the event to the Marketing Cloud SDK for processing
