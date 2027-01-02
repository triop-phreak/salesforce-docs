---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96154d57100d7f37732f4b05b5f620a99ec3f37d039b00f062af1cd7f1eb0617
title: PiCart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-analytics/classes/analytics_PiCart.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/analytics_PiCart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a477e70772e04b22af031d4c7f00df7a5097eb760cb940f6a8d564d28aa66d2
products:
  - Marketing Cloud Engagement
---
# PiCart

**Package:** `com.salesforce.marketingcloud.analytics`

**Platform:** androidJvm

## Description

A data class representing a shopping cart for analytics tracking. This class implements `Parcelable` and is used with `AnalyticsManager.trackCartContents` or as the cart value for `PiOrder.cart`.

## Class Declaration

```kotlin
data class PiCart(
    val cartItems: List<PiCartItem>
) : Parcelable
```

## Constructors

### PiCart

```kotlin
constructor(cartItems: List<PiCartItem>)
```

Creates a new PiCart instance.

**Parameters:**

- `cartItems`: List of `PiCartItem` objects representing items in the cart

## Properties

### cartItems

```kotlin
@JvmField
val cartItems: List<PiCartItem>
```

The list of items contained in this shopping cart. Each item is represented as a `PiCartItem` object.
