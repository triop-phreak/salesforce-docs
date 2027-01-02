---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78a076a97d109f54ed236d3e87d77aa8e41c7eac965cd8fec0d39511c5c7214b
title: Class Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.0/item-reference/order.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1744ef61be96513593adfc8baab232c0fb77c4683fdeb50208e9693282cf887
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
public java.util.List<LineItem> lineItems
```

Optional list of `LineItem` ordered by the user.

### orderId

```java
public java.lang.String orderId
```

Optional order ID uniquely identifies an order to avoid duplication if the same order is resent.

### totalValue

```java
public java.lang.Double totalValue
```

The total value of the order. If present and non-zero, this value overrides the normal order value calculation which is quantity multiplied by price for all the line items.

### totalValueCurrency

```java
public java.lang.String totalValueCurrency
```

ISO code for the pricing currency of this order's total value such as `USD`, `EUR`, `GBP`.

## Constructors

### Order

Builds an order, which can then be further modified. This method only builds a data object. To use it, pass it to one of the tracking methods like [`Context.purchase(com.evergage.android.promote.Order)`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#purchase).

```java
public Order(java.lang.String orderId,
             java.util.List<LineItem> lineItems,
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
public static Order fromJSONObject(org.json.JSONObject json)
```
