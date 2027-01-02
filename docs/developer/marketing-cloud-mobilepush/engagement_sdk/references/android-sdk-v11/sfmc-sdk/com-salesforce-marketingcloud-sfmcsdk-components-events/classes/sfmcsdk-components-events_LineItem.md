---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7802dd2c7702f5d4d9329b6c943e98436c3608c8caf0e8d1b79541e51fb9b345
title: LineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/sfmc-sdk/com-salesforce-marketingcloud-sfmcsdk-components-events/classes/sfmcsdk-components-events_LineItem.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/sfmcsdk-components-events_LineItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 124f2c40160d0aeb61360b90a2e8456e8abb3bc483e1f34b412009207f42de16
products:
  - Marketing Cloud Engagement
---
# LineItem

**Package:** `com.salesforce.marketingcloud.sfmcsdk.components.events`

**Version:** 11.0.0

## Description

A data class representing line items for Cart and Order events in the Salesforce Marketing Cloud Unified SDK. Line items describe purchasable catalog objects with quantity, pricing, and additional attributes.

## Class Declaration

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

## Constructor

### Primary Constructor

| Parameter           | Type               | Required | Default   | Description                              |
| ------------------- | ------------------ | -------- | --------- | ---------------------------------------- |
| `catalogObjectType` | `String`           | Yes      | -         | Type name for the catalog object         |
| `catalogObjectId`   | `String`           | Yes      | -         | Unique identifier for the catalog object |
| `quantity`          | `Int`              | Yes      | -         | Number of items in this line item        |
| `price`             | `Double?`          | No       | `null`    | Price of the catalog object              |
| `currency`          | `String?`          | No       | `null`    | Currency code for the price              |
| `attributes`        | `Map<String, Any>` | No       | `mapOf()` | User-supplied attribute values           |

## Properties

### catalogObjectType

```kotlin
val catalogObjectType: String
```

A type name representing the referenced catalog object.

### catalogObjectId

```kotlin
val catalogObjectId: String
```

A unique identifier for the catalog object.

### quantity

```kotlin
val quantity: Int
```

The count of catalog objects in this line item.

### price

```kotlin
var price: Double?
```

The price of the referenced catalog object (mutable, nullable).

### currency

```kotlin
var currency: String?
```

The currency code for the price field (mutable, nullable).

### attributes

```kotlin
var attributes: Map<String, Any>
```

A map of custom user-supplied values (mutable).
