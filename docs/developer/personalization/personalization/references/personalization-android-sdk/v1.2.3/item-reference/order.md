---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ae6ecc1365856b9c362bd969ef19ba22436dd6d9631f0e10ac3e6ee1fa77c9b
title: Class Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.2.3/item-reference/order.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e55ff2bdb18d978193d4d7337f7d6db8e92de2981158099f7bde9b294449568c
products:
  - Salesforce Personalization
---
# Class Order

An order sent upon user checkout. The order contains a total purchase value and line items representing each product and quantity.

```java
public class Order
extends java.lang.Object
```

## Fields

| Field                                       | Description                                                                                      | Modifier and Type          |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------ | -------------------------- |
| [`lineItems`](#lineitems)                   | Optional list of `LineItem` ordered by the user.                                                 | `java.util.List<LineItem>` |
| [`orderId`](#orderid)                       | Optional order ID uniquely identifies an order to avoid duplication if the same order is resent. | `java.lang.String`         |
| [`totalValue`](#totalvalue)                 | The total value of the order.                                                                    | `java.lang.Double`         |
| [`totalValueCurrency`](#totalvaluecurrency) | ISO code for the pricing currency of this order's total value such as `USD`, `EUR`, `GBP`.       |

### lineItems

```java
@Nullable
public java.util.List<LineItem> lineItems
```

Optional list of `LineItem` ordered by the user.

### orderId

```java
@Nullable
public java.lang.String orderId
```

Optional order ID uniquely identifies an order to avoid duplication if the same order is resent.

### totalValue

```java
@Nullable
public java.lang.Double totalValue
```

The total value of the order. If present and non-zero, this value overrides the normal order value calculation which is quantity multiplied by price for all the line items.

### totalValueCurrency

```java
@Nullable
public java.lang.String totalValueCurrency
```

ISO code for the pricing currency of this order's total value such as `USD`, `EUR`, `GBP`.

## Constructors

### Order

Builds an order, which can then be further modified. This method only builds a data object. To use it, pass it to one of the tracking methods like [`Context.purchase(com.evergage.android.promote.Order)`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#purchase).

```java
public Order(@Nullable
             java.lang.String orderId,
             @Nullable
             java.util.List<LineItem> lineItems,
             @Nullable
             java.lang.Double totalValue)
```

#### Parameters

| Parameter    | Description                                                                                                                                        |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `orderId`    | The optional unique ID of this order.                                                                                                              |
| `lineItems`  | The optional items being ordered along with their quantities. All entries must be of type `LineItem`.                                              |
| `totalValue` | The optional total value of the order. If null or 0, the total will be generated as the sum of the revenue from each line item (price x quantity). |

## Methods

### fromJSONObject

```java
@Nullable
public static Order fromJSONObject(@NonNull
                                             org.json.JSONObject json)
```
