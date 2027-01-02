---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec4184bcf7e9903db3f065f0f3ac876b6bf82b2676b9083b7021a6e0e2b37356
title: EVGProduct Class Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/item-references/EVGProduct.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGProduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c5e8d3843709ff49141220afef5c93382d789b405722f26ad5372bace8b9789
products:
  - Salesforce Personalization
---
# EVGProduct Class Reference

| Inherits from                                                                        | Declared in  |
| ------------------------------------------------------------------------------------ | ------------ |
| [`EVGCategorizedItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGCategorizedItem.md) : [`EVGItem`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGItem.md) : `NSObject` | `EVGItems.h` |

## Overview

A product is an item that can be sold to users. Products can be added to `EVGLineItem` objects when they have been ordered by the user.

For more information, see [`productWithId:name:price:url:imageUrl:evgDescription:`](#productwithidnamepriceurlimageurlevgdescription)

## Initialization

Here is an example of `EVGProduct` initialization:

```c
EVGProduct *product = [EVGproduct productWithId:@"B25787"
                                           name:@"Road Runners"
                                          price:@110.00
                                            url:@"http://www.shoes4u.com/us/road-runners/B25787.html"
                                       imageUrl:@"http://www.shoes4u.com/us/road-runners/B25787.png"
                                 evgDescription:@"Road Runners shoes are great for running!"];
```

## price

The unit price of the product. Price is required when the product is in an `EVGLineItem` passed to `addToCart:`, `removeFromCart:`, `viewCart:`, or `purchase:`. If the product has no price, the SDK drops the line item and logs an error. Price is optional for events that don't involve ordering, such as [`[EVGContext viewItem:]`](../api-reference/EVGContext.md#viewitem:). For instance, if the product has variable pricing, there may be no correct price for `viewItem:` events.

```c
@property (nullable, nonatomic, strong) NSNumber *price
```

## priceDescription

Optional field for descriptive text for the price, e.g. ‘Sale Price’.

```c
@property (nullable, nonatomic, copy) NSString *priceDescription
```

## listPrice

Optional field for capturing e.g. MSRP in order to illustrate discount.

```c
@property (nullable, nonatomic, strong) NSNumber *listPrice
```

## currency

An ISO 4217 currency code for the currency of this item’s price such as `USD`, `EUR`, `GBP`. If absent, the currency is assumed to be the dataset default currency.

```c
@property (nullable, nonatomic, copy) NSString *currency
```

## inventoryCount

A count of available units. Alternatively, this may be simply 1 or 0 to indicate available or unavailable, respectively.

```c
@property (nullable, nonatomic, strong) NSNumber *inventoryCount
```

## alternateId

An identifier for a product other than the one stored in evgId.

```c
@property (nullable, nonatomic, copy) NSString *alternateId
```

## productWithId:

Builds an `EVGProduct` with the required id only.

```c
+ (nonnull instancetype)productWithId:(nonnull NSString *)evgId
```

**Parameters**

| Parameter | Description                                                                 |
| --------- | --------------------------------------------------------------------------- |
| `evgId`   | See [`[EVGItem evgId]`](EVGItem.md#evgid). This is the only required field. |

**Return Value**

A product which can be further modified.

## productWithId:name:price:url:imageUrl:evgDescription:

Builds an `EVGProduct`, including many of the commonly used fields. This method only builds a data object. To use it, pass it to one of the tracking methods like [`[EVGContext viewItem:]`](../api-reference/EVGContext.md#viewitem:).

```c
+ (nonnull instancetype)productWithId:(nonnull NSString *)evgId name:(nullable NSString *)name price:(nullable NSNumber *)price url:(nullable NSString *)url imageUrl:(nullable NSString *)imageUrl evgDescription:(nullable NSString *)evgDescription
```

**Parameters**

| Parameter        | Description                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `evgId`          | See [`[EVGItem evgId]`](EVGItem.md#evgid). This is the only required field.                                                                                                                                                                                                                                                                                                                                                            |
| `name`           | The name of the product. It should be provided whenever possible.                                                                                                                                                                                                                                                                                                                                                                      |
| `price`          | The unit price of the product. Price is required when the product is in an `EVGLineItem` passed to `addToCart:`, `removeFromCart:`, `viewCart:`, or `purchase:`. If the product has no price, the SDK drops the line item and logs an error. Price is optional for events that don't involve ordering, such as `-viewItem:`. For instance, if the product has variable pricing, there may be no correct price for `-viewItem:` events. |
| `url`            | A URL where the user can view information about the product.                                                                                                                                                                                                                                                                                                                                                                           |
| `imageUrl`       | A URL containing an image of the product.                                                                                                                                                                                                                                                                                                                                                                                              |
| `evgDescription` | A text description of the product.                                                                                                                                                                                                                                                                                                                                                                                                     |

**Return Value**

A product which can be further modified.

## productFromJSONDictionary:

Creates an `EVGProduct` from the provided JSON.

```c
+ (nullable instancetype)productFromJSONDictionary:(nonnull NSDictionary<NSString*,id> *)json
```

**Parameters**

| Parameter | Description            |
| --------- | ---------------------- |
| `json`    | A product in JSON form |

**Return Value**

A product which can be further modified, or nil if JSON is invalid
