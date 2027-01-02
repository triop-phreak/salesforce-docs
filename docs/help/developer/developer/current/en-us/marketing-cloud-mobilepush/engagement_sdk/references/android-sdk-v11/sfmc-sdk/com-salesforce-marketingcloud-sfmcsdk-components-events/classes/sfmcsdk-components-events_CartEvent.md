---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d17d6a7feda0955346e0f155b6ebf1533d842245e11d92c0e280919c5cf9342d
title: CartEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_CartEvent.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_CartEvent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4544778441b947811890b4ccc141255732a9c9ad71c1ca6e934913128fe5f8bb
products:
  - Marketing Cloud Engagement
---
# CartEvent

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**SDK Version:** 11.0.0

**Platform:** androidJvm

## Overview

`CartEvent` is a sealed class representing cart-related events in the Salesforce Marketing Cloud SDK. It inherits from `EngagementEvent` and serves as the base class for various cart operations.

## Declaration

```kotlin
sealed class CartEvent : EngagementEvent
```

## Inheritance Hierarchy

```
EngagementEvent
    ↳ CartEvent
```

## Inheritors

The following classes inherit from `CartEvent`:

- [AddToCartEvent](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_AddToCartEvent.md) - Represents an event when items are added to the cart
- [RemoveFromCartEvent](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_RemoveFromCartEvent.md) - Represents an event when items are removed from the cart
- [ReplaceCartEvent](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_ReplaceCartEvent.md) - Represents an event when the cart contents are replaced

## Properties

### lineItems

```kotlin
val lineItems: List<LineItem>
```

A list of line items associated with the cart event.

**Type:** `List<LineItem>`

**Access:** Read-only (val)

## Nested Types

### Companion

```kotlin
object Companion
```

A companion object for the `CartEvent` class.

#### add

```kotlin
@JvmStatic
fun add(lineItem: LineItem): AddToCartEvent?
```

Creates an `AddToCartEvent` for the specified line item.

**Returns:** `AddToCartEvent?`

#### remove

```kotlin
@JvmStatic
fun remove(lineItem: LineItem): RemoveFromCartEvent?
```

Creates a `RemoveFromCartEvent` for the specified line item.

**Returns:** `RemoveFromCartEvent?`

#### replace

```kotlin
@JvmStatic
fun replace(lineItems: List<LineItem>): ReplaceCartEvent?
```

Creates a `ReplaceCartEvent` for the specified line items.

**Returns:** `ReplaceCartEvent?`
