---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 539343eb3d6bb40be31bdb75c0951a0a55074b6995b088d6b95d64c6c17d896a
title: EVGLineItem Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/item-references/EVGLineItem.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGLineItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21c65549aa375c2f61982e9d1cdaf6e6b8ba7f840ec6bb14e8fb35294a400e38
products:
  - Salesforce Personalization
---
# EVGLineItem Class Reference

| Inherits from | Declared in  |
| ------------- | ------------ |
| `NSObject`    | `EVGItems.h` |

## Overview

A line item contains a single `EVGItem` subclass and the quantity that were ordered.

## Initialization

Here is an example of how to initialize a single `EVGLineItem`:

```c
EVGLineItem *lineItem = [EVGLineItem lineItemWithProductId:@"product001" productName:@"Road Runner" price:@100 quantity:@2];
```

## item

The item being ordered, subclass of `EVGItem`.

```c
@property (nonnull, nonatomic, strong) EVGItem *item
```

## quantity

The quantity of the item being ordered. Defaults to 1

```c
@property (nullable, nonatomic, strong) NSNumber *quantity
```

## lineItemWithItem:quantity:

Builds a line item which contains one or more units of a product in an order. This method only builds a data object. To use it, pass it to one of the tracking methods like [`[EVGContext addToCart:]`](../api-reference/EVGContext.md#addtocart:).

```c
+ (nonnull instancetype)lineItemWithItem:(nonnull EVGItem *)item quantity:(nullable NSNumber *)quantity
```

**Parameters**

| Parameter  | Description                                   |
| ---------- | --------------------------------------------- |
| `item`     | The required `EVGItem` subclass being ordered |
| `quantity` | The optional quantity, defaults to 1          |

**Return Value**

A line item which can be further modified.

## lineItemWithProductId:productName:price:quantity:

Builds a line item which contains one or more units of a product in an order. This method only builds a data object. To use it, pass it to one of the tracking methods like [`[EVGContext addToCart:]`](../api-reference/EVGContext.md#addtocart:).

```c
+ (nonnull instancetype)lineItemWithProductId:(nonnull NSString *)productId productName:(nullable NSString *)productName price:(nullable NSNumber *)price quantity:(nullable NSNumber *)quantity
```

**Parameters**

| Parameter     | Description                                                                                                                                                                                                      |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `productId`   | The ID of the product in this line item. This is the only required field.                                                                                                                                        |
| `productName` | The name of the product. It should be provided whenever possible.                                                                                                                                                |
| `price`       | The unit price of the product. The revenue for this line item will be price x quantity. Price is required. If the product has no price, the SDK drops the line item before it sends the event and logs an error. |
| `quantity`    | The number of units of the product this line item represents.                                                                                                                                                    |

**Return Value**

A line item which can be further modified.
