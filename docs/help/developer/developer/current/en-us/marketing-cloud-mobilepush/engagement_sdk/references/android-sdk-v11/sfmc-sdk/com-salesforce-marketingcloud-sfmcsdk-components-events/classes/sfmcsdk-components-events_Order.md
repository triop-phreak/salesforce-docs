---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 029943c6fcf6a3b64a7b21aa554a5655ffd88dd9f5bee8e79f16fe9ff27b0e2e
title: Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_Order.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_Order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26c8f6b7a0cc79471755bc2710793b8682d41c6f39ba3a94ee62671ea5ac804b
products:
  - Marketing Cloud Engagement
---
# Order

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**Platform:** androidJvm

**SDK Version:** 11.0.0

## Overview

A data class representing an order in the Salesforce Marketing Cloud SDK. This class encapsulates order information including line items, total value, currency, and custom attributes.

## Class Declaration

```kotlin
data class Order @JvmOverloads constructor(
    val id: String,
    val lineItems: List<LineItem> = listOf(),
    val totalValue: Double? = null,
    val currency: String? = null,
    val attributes: Map<String, Any> = mapOf()
)
```

## Constructor

### Order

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

Creates an Order instance with the specified parameters. All parameters except `id` have default values.

## Properties

### id

```kotlin
val id: String
```

A unique identifier representing the order. This is a required field.

### lineItems

```kotlin
val lineItems: List<LineItem>
```

An list of Line Item Data values. Defaults to an empty list if not provided.

### totalValue

```kotlin
val totalValue: Double?
```

The total value of the order. This is an optional nullable property.

### currency

```kotlin
val currency: String?
```

The currency of the total value for the order. This is an optional nullable property.

### attributes

```kotlin
val attributes: Map<String, Any>
```

A map of user-supplied values. Defaults to an empty map if not provided. This allows for custom key-value pairs to be associated with the order.

## Related Classes

- `LineItem` - Represents individual items within the order
