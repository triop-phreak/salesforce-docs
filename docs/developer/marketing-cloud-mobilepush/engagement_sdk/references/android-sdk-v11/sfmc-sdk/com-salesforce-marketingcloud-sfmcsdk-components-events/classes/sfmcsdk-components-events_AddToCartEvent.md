---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d2c7bc4b12e98aad22ab3ecc3f3e137e49f800f7ce72223132a055d134d4767
title: AddToCartEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_AddToCartEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_AddToCartEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bcbb0f2d37299a81c542a9948e78e748f1fe25d62eeeb58aa1607e194eb17be
products:
  - Marketing Cloud Engagement
---
# AddToCartEvent

`Class`

## Package

```kotlin
com.salesforce.marketingcloud.sfmcsdk.components.events
```

## Description

An e-commerce event that represents when a user adds an item to their shopping cart. This class is part of the Salesforce Marketing Cloud Unified SDK and extends `CartEvent` to provide functionality for tracking add-to-cart actions in e-commerce applications.

## Declaration

```kotlin
class AddToCartEvent : CartEvent
```

**Platform:** androidJvm

**SDK Version:** 11.0.0

## Inheritance Hierarchy

```
Event
  └── EngagementEvent
      └── CartEvent
          └── AddToCartEvent
```

## Inherited Properties

### `lineItems`

A list of line items associated with the cart event.

```kotlin
val lineItems: List<LineItem>
```

**Type:** `List<LineItem>`

**Access:** Read-only

**Inherited from:** `CartEvent`

---

### `category`

The event category name. Category contains list of allowed values.

```kotlin
open override var category: Event.Category
```

**Type:** `Event.Category`

**Access:** Read/write

**Inherited from:** `EngagementEvent`

---

### `priority`

Priority level for this event.

```kotlin
open override val priority: Priority
```

**Type:** `Priority`

**Access:** Read-only

**Inherited from:** `EngagementEvent`

---

## Inherited Methods

### `attributes()`

Returns the event attributes for this event.

```kotlin
open override fun attributes(): Map<String, Any>
```

**Returns:** `Map<String, Any>` - A map containing the event's attributes as key-value pairs.

**Inherited from:** `EngagementEvent`

---

### `name()`

Returns the name for the event. This value must match the Event Name used when creating the event in the Marketing Cloud UI for any action to result from tracking this event.

```kotlin
open override fun name(): String
```

**Returns:** `String` - The event name.

**Inherited from:** `EngagementEvent`

---

## Related Types

### LineItem

Data class that describes purchasable items for Cart & Order events.

#### Constructor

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

#### Parameters

| Parameter           | Type               | Required | Description                                         |
| ------------------- | ------------------ | -------- | --------------------------------------------------- |
| `catalogObjectType` | `String`           | Yes      | Type name for the catalog object in the line item   |
| `catalogObjectId`   | `String`           | Yes      | Unique identifier for the catalog object            |
| `quantity`          | `Int`              | Yes      | Number of catalog objects in this line item         |
| `price`             | `Double?`          | No       | Price of the catalog object (defaults to null)      |
| `currency`          | `String?`          | No       | Currency for the price field (defaults to null)     |
| `attributes`        | `Map<String, Any>` | No       | Map of user-supplied values (defaults to empty map) |

#### Properties

| Property            | Type               | Mutability | Description                                         |
| ------------------- | ------------------ | ---------- | --------------------------------------------------- |
| `catalogObjectType` | `String`           | Read-only  | Type name for the referenced catalog object         |
| `catalogObjectId`   | `String`           | Read-only  | Unique identifier for the referenced catalog object |
| `quantity`          | `Int`              | Read-only  | Number of catalog objects in the line item          |
| `price`             | `Double?`          | Mutable    | Price of the referenced catalog object              |
| `currency`          | `String?`          | Mutable    | Currency for the price field                        |
| `attributes`        | `Map<String, Any>` | Mutable    | Map of user-supplied values                         |

---

## See Also

- **CartEvent** - Base sealed class for cart-related events
- **RemoveFromCartEvent** - Event for when a user removes an item from their shopping cart
- **ReplaceCartEvent** - Event for when a user replaces their shopping cart with a list of items
- **EngagementEvent** - Base sealed class for engagement-related events
- **EventManager** - Manages event tracking (initialized during `SFMCSdk.configure` call)
- **LineItem** - Data class describing purchasable items
