---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2e9bdf3949b1ab46472c5ad1215298a77e76cd4f29ba4f66e19a47dbc80ca45
title: PiOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-analytics/classes/analytics_PiOrder.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/analytics_PiOrder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06f5067c9858384d89d6a828ca3648cbf79eedbc9206ad168f8af8bc507960d8
products:
  - Marketing Cloud Engagement
---
# PiOrder

**Package:** `com.salesforce.marketingcloud.analytics`

**SDK Version:** 11.0.0

## Overview

`PiOrder` is a data class representing an order object used with the Salesforce Marketing Cloud SDK's analytics tracking functionality. It implements `Parcelable` for Android serialization and is specifically designed for tracking cart conversions through the `AnalyticsManager.trackCartConversion` method.

All fields in this class are required and cannot be null.

## Class Declaration

```kotlin
data class PiOrder(
    val cart: PiCart,
    val orderNumber: String,
    val shipping: Double,
    val discount: Double
) : Parcelable
```

## Inheritance

- Implements: `android.os.Parcelable`

## Constructor

```kotlin
constructor(
    cart: PiCart,
    orderNumber: String,
    shipping: Double,
    discount: Double
)
```

### Parameters

| Parameter     | Type     | Description                                  |
| ------------- | -------- | -------------------------------------------- |
| `cart`        | `PiCart` | The shopping cart associated with this order |
| `orderNumber` | `String` | The unique identifier for this order         |
| `shipping`    | `Double` | The shipping cost for this order             |
| `discount`    | `Double` | The discount amount applied to this order    |

## Properties

### cart

```kotlin
@JvmField
val cart: PiCart
```

The shopping cart object containing the items in this order.

### orderNumber

```kotlin
@JvmField
val orderNumber: String
```

The unique order number identifying this transaction.

### shipping

```kotlin
@JvmField
val shipping: Double
```

The shipping cost amount for this order.

### discount

```kotlin
@JvmField
val discount: Double
```

The discount amount applied to this order.

## Usage

This class is used in conjunction with `AnalyticsManager.trackCartConversion()` to track e-commerce order conversions in the Salesforce Marketing Cloud platform.
