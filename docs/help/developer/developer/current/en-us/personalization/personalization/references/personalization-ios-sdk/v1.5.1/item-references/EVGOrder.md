---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92d3afad9a8c6782a48e769678290ba99d49b93e6c4fe4c626e736ea89b7091d
title: EVGOrder Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/item-references/EVGOrder.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGOrder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14cea69ad3952e861eaa8a75fab72547071fb5073f9ac68c9ce9fae1f43e31c8
products:
  - Salesforce Personalization
---
# EVGOrder Class Reference

| Inherits from | Declared in  |
| ------------- | ------------ |
| `NSObject`    | `EVGItems.h` |

## Overview

An order sent upon user checkout. The order contains a total purchase value and line items representing each product and quantity.

## Initialization

Here is a convenient way to initialize an `EVGOrder`

```c
EVGOrder *order = [EVGOrder orderWithId:@"order123" lineItems:@[lineItem] totalValue:@100];
```

## lineItems

Optional array of `EVGLineItems` ordered by the user.

```c
@property (nullable, nonatomic, strong) NSArray<EVGLineItem*> *lineItems
```

## orderId

Optional order ID uniquely identifies an order to avoid duplication if the same order is resent.

```c
@property (nullable, nonatomic, copy) NSString *orderId
```

## totalValue

The total value of the order. If present and nonzero this value overrides the normal order value calculation which is quantity x price for all the line items.

```c
@property (nullable, nonatomic, strong) NSNumber *totalValue
```

## totalValueCurrency

ISO code for the pricing currency of this order’s total value such as `USD`, `EUR`, `GBP`.

```c
@property (nullable, nonatomic, copy) NSString *totalValueCurrency
```

## orderWithId:lineItems:totalValue:

Builds an order. This method only builds a data object. To use it, pass it to one of the tracking methods like [`[EVGContext purchase:]`](../api-reference/EVGContext.md#purchase:).

```c
+ (nonnull instancetype)orderWithId:(nullable NSString *)orderId lineItems:(nullable NSArray<EVGLineItem*> *)lineItems totalValue:(nullable NSNumber *)totalValue
```

**Parameters**

| Parameter    | Description                                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `orderId`    | The optional unique ID of this order.                                                                                                   |
| `lineItems`  | The optional items being ordered along with their quantities. All entries must be of type `EVGLineItem`.                                |
| `totalValue` | The optional total value of the order. If nil or 0 it will be treated as the sum of the revenue from each line item (price x quantity). |

**Return Value**

An order which can be further modified.
