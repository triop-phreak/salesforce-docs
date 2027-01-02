---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6517da486097590d8a4e2a4cca673fe5c83fbdb3710b6f15233c1241a79867f6
title: PiCartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-analytics/classes/analytics_PiCartItem.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/analytics_PiCartItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a54b7f851471850cc431f3cc988ca969313df95f334f5c2ac44d92dea8cbc4f6
products:
  - Marketing Cloud Engagement
---
# PiCartItem

**Package:** `com.salesforce.marketingcloud.analytics`

**SDK Version:** 11.0.0

## Overview

```kotlin
data class PiCartItem(
    val item: String,
    val quantity: Int,
    val price: Double,
    val uniqueId: String?
) : Parcelable
```

A data class representing a cart content item, designed to be used as part of `PiCart.cartItems`.

## Constructors

### Primary Constructor

```kotlin
constructor(
    item: String,
    quantity: Int,
    price: Double,
    uniqueId: String?
)
```

Creates a `PiCartItem` with all parameters including an optional unique identifier.

**Parameters:**

- `item` - The item name or identifier
- `quantity` - The quantity of this item
- `price` - The price of the item
- `uniqueId` - Optional unique identifier for the item

### Secondary Constructor

```kotlin
constructor(
    item: String,
    quantity: Int,
    price: Double
)
```

Creates a `PiCartItem` without a unique identifier (uniqueId will be null).

**Parameters:**

- `item` - The item name or identifier
- `quantity` - The quantity of this item
- `price` - The price of the item

## Properties

### item

```kotlin
@JvmField
val item: String
```

The item name or identifier.

### quantity

```kotlin
@JvmField
val quantity: Int
```

The quantity of this item in the cart.

### price

```kotlin
@JvmField
val price: Double
```

The price of the item.

### uniqueId

```kotlin
@JvmField
val uniqueId: String?
```

Optional unique identifier for the cart item.

## Inheritance

Implements `android.os.Parcelable` for Android parcelization support.
