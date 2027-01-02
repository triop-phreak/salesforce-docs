---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae677822990831e556aa0ab7c792140cc3433814375360f226891c5c5f579c45
title: Class Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.4.1/item-reference/order.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f271c73202dfbfa3ac45eeb99e0c8577ad08823637e1097efde622e757fdf312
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
public List<LineItem> lineItems
```

Optional list of `LineItem` ordered by the user.

### orderId

```java
@Nullable
public String orderId
```

Optional order ID uniquely identifies an order to avoid duplication if the same order is resent.

### totalValue

```java
@Nullable
public Double totalValue
```

The total value of the order. If provided and non-zero, this value overrides the default calculation, which is the quantity multiplied by the price for all line items.

### totalValueCurrency

```java
@Nullable
public String totalValueCurrency
```

An ISO 4217 currency code for the currency of this order's total value, such as `USD`, `EUR`, `GBP`.

## Constructors

### Order

Builds an order, which can then be further modified. This method only builds a data object. To use it, pass it to one of the tracking methods like [`Context.purchase(com.evergage.android.promote.Order)`](https://developer.salesforce.com/docs/marketing/personalization/references/api-reference/context.md#purchase).

```java
public Order(@Nullable
       String orderId,
       @Nullable
       List<LineItem> lineItems,
       @Nullable
       Double totalValue)
```

#### Parameters

| Parameter    | Description                                                                                                                                               |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `orderId`    | The optional unique ID of this order.                                                                                                                     |
| `lineItems`  | The optional items being ordered along with their quantities. All entries must be of type `LineItem`.                                                     |
| `totalValue` | The optional total value of the order. If null or 0, the total is generated as the sum of the revenue from each line item (price multiplied by quantity). |

## Methods

### fromJSONObject

```java
@Nullable
public static Order fromJSONObject(@NonNull
                                   org.json.JSONObject json)
```
